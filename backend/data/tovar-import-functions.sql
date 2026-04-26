CREATE OR REPLACE FUNCTION public.fn_upsert_book_from_1c_turi_xml(
  p_xml_text text,
  p_actor text DEFAULT '1c-sync',
  p_item_type public.book_item_type_enum DEFAULT 'book'
)
RETURNS TABLE (
  book_id integer,
  book_code bigint,
  book_title text,
  is_active boolean,
  action text
)
LANGUAGE plpgsql
AS $func$
DECLARE
  v_xml_clean text;
  v_doc xml;
  v_obj xml;
  v_code_text text;
  v_code bigint;
  v_title text;
  v_slug text;
  v_norm_title text;
  v_deletion_mark boolean;
  v_book_id integer;
BEGIN
  IF p_xml_text IS NULL OR btrim(p_xml_text) = '' THEN
    RAISE EXCEPTION 'XML text is empty';
  END IF;

  -- Namespace prefikslarini olib tashlash (v8:, xsi:) - e'lon qilinmagan bo'lsa ham parse ishlaydi
  v_xml_clean := p_xml_text;
  v_xml_clean := regexp_replace(v_xml_clean, '<(/?)[A-Za-z_][A-Za-z0-9_.-]*:', E'<\\1', 'g');
  v_xml_clean := regexp_replace(v_xml_clean, '([[:space:]])[A-Za-z_][A-Za-z0-9_.-]*:([A-Za-z_][A-Za-z0-9_.-]*)=', E'\\1\\2=', 'g');

  v_doc := xmlparse(document v_xml_clean);
  v_obj := (xpath('//*[local-name()=''CatalogObject.Тури''][1]', v_doc))[1];

  IF v_obj IS NULL THEN
    RAISE EXCEPTION 'CatalogObject.Тури node not found in XML';
  END IF;

  v_code_text := NULLIF(
    btrim((xpath('string((//*[local-name()=''Code''])[1])', v_obj))[1]::text),
    ''
  );

  IF v_code_text ~ '^[0-9]+$' THEN
    v_code := v_code_text::bigint;
  ELSE
    v_code := nextval('book_code_seq');
  END IF;

  v_title := NULLIF(
    btrim((xpath('string((//*[local-name()=''Description''])[1])', v_obj))[1]::text),
    ''
  );

  IF v_title IS NULL THEN
    RAISE EXCEPTION 'Description (book title) is required in XML';
  END IF;

  v_deletion_mark := COALESCE(
    NULLIF(
      lower(btrim((xpath('string((//*[local-name()=''DeletionMark''])[1])', v_obj))[1]::text)),
      ''
    )::boolean,
    false
  );

  v_norm_title := lower(regexp_replace(btrim(v_title), '\\s+', ' ', 'g'));
  v_slug := 'book-' || v_code::text;
  IF EXISTS (
    SELECT 1
    FROM public.book b
    WHERE b.slug = v_slug
      AND b."isActive" = true
      AND (
        b.item_type <> p_item_type
        OR b.normalized_title <> v_norm_title
      )
  ) THEN
    v_slug := 'book-' || v_code::text || '-' || substr(md5(v_norm_title), 1, 8);
  END IF;

  BEGIN
    UPDATE public.book b
    SET
      title = v_title,
      normalized_title = v_norm_title,
      slug = v_slug,
      product_name = v_title,
      description = COALESCE(b.description, v_title),
      item_type = p_item_type,
      "isActive" = NOT v_deletion_mark,
      "updatedAt" = now(),
      "updatedBy" = p_actor,
      "deletedAt" = CASE WHEN v_deletion_mark THEN now() ELSE NULL END,
      "deletedBy" = CASE WHEN v_deletion_mark THEN p_actor ELSE NULL END
    WHERE b.code = v_code
    RETURNING b.id INTO v_book_id;
  EXCEPTION
    WHEN unique_violation THEN
      -- Shu code'dagi satrni normalized_title bo'yicha yangilashda konflikt chiqsa,
      -- keyingi INSERT ... ON CONFLICT yo'li bilan xavfsiz merge qilamiz.
      v_book_id := NULL;
  END;

  IF v_book_id IS NULL THEN
    INSERT INTO public.book (
      code,
      title,
      normalized_title,
      slug,
      item_type,
      product_name,
      description,
      "isActive",
      "createdBy",
      "updatedBy",
      "deletedAt",
      "deletedBy"
    )
    VALUES (
      v_code,
      v_title,
      v_norm_title,
      v_slug,
      p_item_type,
      v_title,
      v_title,
      NOT v_deletion_mark,
      p_actor,
      p_actor,
      CASE WHEN v_deletion_mark THEN now() ELSE NULL END,
      CASE WHEN v_deletion_mark THEN p_actor ELSE NULL END
    )
    ON CONFLICT (item_type, normalized_title) WHERE "isActive" = true
    DO UPDATE
    SET
      code = EXCLUDED.code,
      slug = EXCLUDED.slug,
      title = EXCLUDED.title,
      product_name = EXCLUDED.product_name,
      description = EXCLUDED.description,
      "isActive" = EXCLUDED."isActive",
      "updatedAt" = now(),
      "updatedBy" = p_actor,
      "deletedAt" = CASE WHEN EXCLUDED."isActive" = false THEN now() ELSE NULL END,
      "deletedBy" = CASE WHEN EXCLUDED."isActive" = false THEN p_actor ELSE NULL END
    RETURNING id INTO v_book_id;

    action := 'inserted_or_conflict_updated';
  ELSE
    action := 'updated_by_code';
  END IF;

  book_id := v_book_id;
  book_code := v_code;
  book_title := v_title;
  is_active := NOT v_deletion_mark;

  RETURN NEXT;
END;
$func$;


CREATE OR REPLACE FUNCTION public.fn_import_books_from_1c_turi_blocks(
  p_xml_text text,
  p_actor text DEFAULT '1c-sync',
  p_item_type public.book_item_type_enum DEFAULT 'book'
)
RETURNS TABLE (
  total_blocks integer,
  success_count integer,
  failed_count integer
)
LANGUAGE plpgsql
AS $func$
DECLARE
  v_block text;
  v_total integer := 0;
  v_success integer := 0;
  v_failed integer := 0;
BEGIN
  IF p_xml_text IS NULL OR btrim(p_xml_text) = '' THEN
    RAISE EXCEPTION 'XML text is empty';
  END IF;

  FOR v_block IN
    SELECT m[1]
    FROM regexp_matches(
      p_xml_text,
      '(?s)(<v8:CatalogObject\\.Тури>.*?</v8:CatalogObject\\.Тури>)',
      'g'
    ) AS m
  LOOP
    v_total := v_total + 1;
    BEGIN
      PERFORM 1
      FROM public.fn_upsert_book_from_1c_turi_xml(v_block, p_actor, p_item_type);

      v_success := v_success + 1;
    EXCEPTION
      WHEN OTHERS THEN
        v_failed := v_failed + 1;
    END;
  END LOOP;

  total_blocks := v_total;
  success_count := v_success;
  failed_count := v_failed;

  RETURN NEXT;
END;
$func$;
