CREATE OR REPLACE FUNCTION public.fn_build_book_upsert_sql_from_turi_xml(
  p_xml_text text,
  p_item_type public.book_item_type_enum DEFAULT 'book'
)
RETURNS text
LANGUAGE plpgsql
AS $func$
DECLARE
  v_xml_clean text;
  v_doc xml;
  v_obj xml;
  v_code_text text;
  v_code bigint;
  v_title text;
  v_norm_title text;
  v_slug text;
  v_deletion_mark boolean;
  v_stmt text;
BEGIN
  IF p_xml_text IS NULL OR btrim(p_xml_text) = '' THEN
    RETURN NULL;
  END IF;

  v_xml_clean := p_xml_text;
  v_xml_clean := regexp_replace(v_xml_clean, '<(/?)[A-Za-z_][A-Za-z0-9_.-]*:', E'<\\1', 'g');
  v_xml_clean := regexp_replace(v_xml_clean, '([[:space:]])[A-Za-z_][A-Za-z0-9_.-]*:([A-Za-z_][A-Za-z0-9_.-]*)=', E'\\1\\2=', 'g');

  v_doc := xmlparse(document v_xml_clean);
  v_obj := (xpath('//*[local-name()=''CatalogObject.Тури''][1]', v_doc))[1];

  IF v_obj IS NULL THEN
    RETURN NULL;
  END IF;

  v_code_text := NULLIF(
    btrim((xpath('string((//*[local-name()=''Code''])[1])', v_obj))[1]::text),
    ''
  );
  v_title := NULLIF(
    btrim((xpath('string((//*[local-name()=''Description''])[1])', v_obj))[1]::text),
    ''
  );

  IF v_code_text IS NULL OR v_code_text !~ '^[0-9]+$' OR v_title IS NULL THEN
    RETURN NULL;
  END IF;

  v_code := v_code_text::bigint;
  v_norm_title := lower(regexp_replace(btrim(v_title), '\\s+', ' ', 'g'));
  v_slug := 'book-' || v_code::text || '-' || substr(md5(v_norm_title), 1, 8);

  v_deletion_mark := COALESCE(
    NULLIF(
      lower(btrim((xpath('string((//*[local-name()=''DeletionMark''])[1])', v_obj))[1]::text)),
      ''
    )::boolean,
    false
  );

  v_stmt := format(
    'INSERT INTO public.book (code, title, normalized_title, slug, item_type, product_name, description, "isActive") VALUES (%s, %L, %L, %L, %L::public.book_item_type_enum, %L, %L, %s) ON CONFLICT (item_type, normalized_title) WHERE "isActive" = true DO UPDATE SET code = EXCLUDED.code, title = EXCLUDED.title, slug = EXCLUDED.slug, product_name = EXCLUDED.product_name, description = EXCLUDED.description, "isActive" = EXCLUDED."isActive";',
    v_code,
    v_title,
    v_norm_title,
    v_slug,
    p_item_type::text,
    v_title,
    v_title,
    CASE WHEN v_deletion_mark THEN 'FALSE' ELSE 'TRUE' END
  );

  RETURN v_stmt;
END;
$func$;

CREATE OR REPLACE FUNCTION public.fn_build_book_upsert_sql_from_tovar_xml(
  p_xml_text text,
  p_item_type public.book_item_type_enum DEFAULT 'book'
)
RETURNS text
LANGUAGE plpgsql
AS $func$
DECLARE
  v_xml_clean text;
  v_doc xml;
  v_obj xml;
  v_code_text text;
  v_code bigint;
  v_title text;
  v_norm_title text;
  v_slug text;
  v_deletion_mark boolean;
  v_stmt text;
BEGIN
  IF p_xml_text IS NULL OR btrim(p_xml_text) = '' THEN
    RETURN NULL;
  END IF;

  v_xml_clean := p_xml_text;
  v_xml_clean := regexp_replace(v_xml_clean, '<(/?)[A-Za-z_][A-Za-z0-9_.-]*:', E'<\\1', 'g');
  v_xml_clean := regexp_replace(v_xml_clean, '([[:space:]])[A-Za-z_][A-Za-z0-9_.-]*:([A-Za-z_][A-Za-z0-9_.-]*)=', E'\\1\\2=', 'g');

  v_doc := xmlparse(document v_xml_clean);
  v_obj := (xpath('//*[local-name()=''CatalogObject.Товар''][1]', v_doc))[1];

  IF v_obj IS NULL THEN
    RETURN NULL;
  END IF;

  v_code_text := NULLIF(
    btrim((xpath('string((//*[local-name()=''Code''])[1])', v_obj))[1]::text),
    ''
  );
  v_title := NULLIF(
    btrim((xpath('string((//*[local-name()=''Description''])[1])', v_obj))[1]::text),
    ''
  );

  IF v_code_text IS NULL OR v_code_text !~ '^[0-9]+$' OR v_title IS NULL THEN
    RETURN NULL;
  END IF;

  v_code := v_code_text::bigint;
  v_norm_title := lower(regexp_replace(btrim(v_title), '\\s+', ' ', 'g'));
  v_slug := 'book-' || v_code::text || '-' || substr(md5(v_norm_title), 1, 8);

  v_deletion_mark := COALESCE(
    NULLIF(
      lower(btrim((xpath('string((//*[local-name()=''DeletionMark''])[1])', v_obj))[1]::text)),
      ''
    )::boolean,
    false
  );

  v_stmt := format(
    'INSERT INTO public.book (code, title, normalized_title, slug, item_type, product_name, description, "isActive") VALUES (%s, %L, %L, %L, %L::public.book_item_type_enum, %L, %L, %s) ON CONFLICT (item_type, normalized_title) WHERE "isActive" = true DO UPDATE SET code = EXCLUDED.code, title = EXCLUDED.title, slug = EXCLUDED.slug, product_name = EXCLUDED.product_name, description = EXCLUDED.description, "isActive" = EXCLUDED."isActive";',
    v_code,
    v_title,
    v_norm_title,
    v_slug,
    p_item_type::text,
    v_title,
    v_title,
    CASE WHEN v_deletion_mark THEN 'FALSE' ELSE 'TRUE' END
  );

  RETURN v_stmt;
END;
$func$;
