-- Universal function-based importer for 1C CatalogObject XML blocks.
-- Usage:
--   1) run this file once
--   2) execute generated *-import-via-function.sql files

CREATE OR REPLACE FUNCTION public.fn_parse_1c_boolean(
  p_value text,
  p_default boolean DEFAULT false
)
RETURNS boolean
LANGUAGE sql
IMMUTABLE
AS $func$
  SELECT CASE
    WHEN p_value IS NULL OR btrim(p_value) = '' THEN p_default
    WHEN lower(btrim(p_value)) IN ('true', '1', 't', 'yes', 'y', 'ha') THEN true
    WHEN lower(btrim(p_value)) IN ('false', '0', 'f', 'no', 'n', 'yoq', 'yo''q') THEN false
    ELSE p_default
  END;
$func$;

CREATE OR REPLACE FUNCTION public.fn_1c_catalog_object_table_name(
  p_object_name text
)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
AS $func$
BEGIN
  CASE p_object_name
    WHEN 'Товар' THEN RETURN 'stg_1c_tovar';
    WHEN 'Тури' THEN RETURN 'stg_1c_turi';
    WHEN 'Бренд' THEN RETURN 'stg_1c_brend';
    WHEN 'Модел' THEN RETURN 'stg_1c_model';
    WHEN 'ТипТовара' THEN RETURN 'stg_1c_tip_tovara';
    WHEN 'Нашр' THEN RETURN 'stg_1c_nashr';
    WHEN 'Бет' THEN RETURN 'stg_1c_bet';
    WHEN 'Полка' THEN RETURN 'stg_1c_polka';
    WHEN 'Склад' THEN RETURN 'stg_1c_sklad';
    WHEN 'Тиллар' THEN RETURN 'stg_1c_tillar';
    WHEN 'ВЕСЫ' THEN RETURN 'stg_1c_vesy';
    WHEN 'Фирма' THEN RETURN 'stg_1c_firma';
    ELSE RETURN 'stg_1c_obj_' || substr(md5(COALESCE(p_object_name, 'unknown')), 1, 12);
  END CASE;
END;
$func$;

CREATE OR REPLACE FUNCTION public.fn_upsert_1c_catalog_object(
  p_object_name text,
  p_xml_text text,
  p_actor text DEFAULT 'manual-import'
)
RETURNS TABLE (
  object_name text,
  target_table text,
  imported_ref text,
  imported_code text,
  imported_description text,
  action text
)
LANGUAGE plpgsql
AS $func$
DECLARE
  v_xml_clean text;
  v_doc xml;
  v_obj xml;
  v_xpath text;
  v_table_name text;
  v_obj_text text;
  v_ref text;
  v_code text;
  v_description text;
  v_parent_ref text;
  v_predefined_data_name text;
  v_deletion_mark boolean;
  v_is_folder boolean;
  v_payload jsonb := '{}'::jsonb;
  v_match text[];
  v_key text;
  v_value text;
  v_exists boolean;
BEGIN
  IF p_object_name IS NULL OR btrim(p_object_name) = '' THEN
    RAISE EXCEPTION 'Object name is required';
  END IF;

  IF p_xml_text IS NULL OR btrim(p_xml_text) = '' THEN
    RAISE EXCEPTION 'XML text is empty';
  END IF;

  v_xml_clean := p_xml_text;
  v_xml_clean := regexp_replace(v_xml_clean, '<(/?)[A-Za-z_][A-Za-z0-9_.-]*:', E'<\\1', 'g');
  v_xml_clean := regexp_replace(
    v_xml_clean,
    '([[:space:]])[A-Za-z_][A-Za-z0-9_.-]*:([A-Za-z_][A-Za-z0-9_.-]*)=',
    E'\\1\\2=',
    'g'
  );

  v_doc := xmlparse(document v_xml_clean);
  v_xpath := format('//*[local-name()=%L][1]', 'CatalogObject.' || p_object_name);
  v_obj := (xpath(v_xpath, v_doc))[1];

  IF v_obj IS NULL THEN
    RAISE EXCEPTION 'CatalogObject.% node not found in XML', p_object_name;
  END IF;

  v_ref := NULLIF(btrim((xpath('string((//*[local-name()=''Ref''])[1])', v_obj))[1]::text), '');
  v_code := NULLIF(btrim((xpath('string((//*[local-name()=''Code''])[1])', v_obj))[1]::text), '');
  v_description := NULLIF(
    btrim((xpath('string((//*[local-name()=''Description''])[1])', v_obj))[1]::text),
    ''
  );
  v_parent_ref := NULLIF(btrim((xpath('string((//*[local-name()=''Parent''])[1])', v_obj))[1]::text), '');
  v_predefined_data_name := NULLIF(
    btrim((xpath('string((//*[local-name()=''PredefinedDataName''])[1])', v_obj))[1]::text),
    ''
  );

  v_deletion_mark := public.fn_parse_1c_boolean(
    (xpath('string((//*[local-name()=''DeletionMark''])[1])', v_obj))[1]::text,
    false
  );

  v_is_folder := public.fn_parse_1c_boolean(
    (xpath('string((//*[local-name()=''IsFolder''])[1])', v_obj))[1]::text,
    false
  );

  v_obj_text := COALESCE(v_obj::text, '');

  FOR v_match IN
    SELECT regexp_matches(
      v_obj_text,
      '<([[:alnum:]_А-Яа-яЁё.]+)(?:\\s[^>]*)?>(.*?)</\\1>',
      'gs'
    )
  LOOP
    v_key := v_match[1];

    IF v_key = ('CatalogObject.' || p_object_name) THEN
      CONTINUE;
    END IF;

    v_value := NULLIF(btrim(regexp_replace(v_match[2], '<[^>]+>', '', 'g')), '');
    v_payload := v_payload || jsonb_build_object(v_key, v_value);
  END LOOP;

  FOR v_match IN
    SELECT regexp_matches(
      v_obj_text,
      '<([[:alnum:]_А-Яа-яЁё.]+)(?:\\s[^>]*)?/>',
      'g'
    )
  LOOP
    v_key := v_match[1];

    IF v_key = ('CatalogObject.' || p_object_name) THEN
      CONTINUE;
    END IF;

    IF NOT (v_payload ? v_key) THEN
      v_payload := v_payload || jsonb_build_object(v_key, NULL);
    END IF;
  END LOOP;

  IF v_ref IS NULL THEN
    v_ref := md5(
      COALESCE(p_object_name, '') || '|' || COALESCE(v_code, '') || '|' || COALESCE(v_description, '')
    );
  END IF;

  v_table_name := public.fn_1c_catalog_object_table_name(p_object_name);

  EXECUTE format(
    'CREATE TABLE IF NOT EXISTS public.%I (
      id bigserial PRIMARY KEY,
      ref text NOT NULL,
      code text,
      description text,
      deletion_mark boolean NOT NULL DEFAULT false,
      is_folder boolean,
      parent_ref text,
      predefined_data_name text,
      payload jsonb NOT NULL DEFAULT ''{}''::jsonb,
      source_xml text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now(),
      created_by text,
      updated_by text
    )',
    v_table_name
  );

  EXECUTE format(
    'CREATE UNIQUE INDEX IF NOT EXISTS %I ON public.%I (ref)',
    v_table_name || '_ref_uq',
    v_table_name
  );

  EXECUTE format(
    'CREATE INDEX IF NOT EXISTS %I ON public.%I (code)',
    v_table_name || '_code_idx',
    v_table_name
  );

  EXECUTE format(
    'SELECT EXISTS(SELECT 1 FROM public.%I WHERE ref = $1)',
    v_table_name
  )
  INTO v_exists
  USING v_ref;

  EXECUTE format(
    'INSERT INTO public.%I (
      ref,
      code,
      description,
      deletion_mark,
      is_folder,
      parent_ref,
      predefined_data_name,
      payload,
      source_xml,
      created_by,
      updated_by
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$10)
    ON CONFLICT (ref)
    DO UPDATE SET
      code = EXCLUDED.code,
      description = EXCLUDED.description,
      deletion_mark = EXCLUDED.deletion_mark,
      is_folder = EXCLUDED.is_folder,
      parent_ref = EXCLUDED.parent_ref,
      predefined_data_name = EXCLUDED.predefined_data_name,
      payload = EXCLUDED.payload,
      source_xml = EXCLUDED.source_xml,
      updated_at = now(),
      updated_by = EXCLUDED.updated_by',
    v_table_name
  )
  USING
    v_ref,
    v_code,
    v_description,
    v_deletion_mark,
    v_is_folder,
    v_parent_ref,
    v_predefined_data_name,
    v_payload,
    p_xml_text,
    p_actor;

  object_name := p_object_name;
  target_table := v_table_name;
  imported_ref := v_ref;
  imported_code := v_code;
  imported_description := v_description;
  action := CASE WHEN v_exists THEN 'updated' ELSE 'inserted' END;

  RETURN NEXT;
END;
$func$;

CREATE OR REPLACE FUNCTION public.fn_import_1c_catalog_blocks(
  p_xml_text text,
  p_object_name text,
  p_actor text DEFAULT 'manual-import'
)
RETURNS TABLE (
  object_name text,
  target_table text,
  total_blocks integer,
  success_count integer,
  failed_count integer
)
LANGUAGE plpgsql
AS $func$
DECLARE
  v_block text;
  v_pattern text;
  v_total integer := 0;
  v_success integer := 0;
  v_failed integer := 0;
BEGIN
  IF p_xml_text IS NULL OR btrim(p_xml_text) = '' THEN
    RAISE EXCEPTION 'XML text is empty';
  END IF;

  IF p_object_name IS NULL OR btrim(p_object_name) = '' THEN
    RAISE EXCEPTION 'Object name is empty';
  END IF;

  v_pattern := '(?s)(<v8:CatalogObject\\.' || p_object_name || '>.*?</v8:CatalogObject\\.' || p_object_name || '>)';

  FOR v_block IN
    SELECT m[1]
    FROM regexp_matches(p_xml_text, v_pattern, 'g') AS m
  LOOP
    v_total := v_total + 1;
    BEGIN
      PERFORM 1
      FROM public.fn_upsert_1c_catalog_object(p_object_name, v_block, p_actor);

      v_success := v_success + 1;
    EXCEPTION
      WHEN OTHERS THEN
        v_failed := v_failed + 1;
    END;
  END LOOP;

  object_name := p_object_name;
  target_table := public.fn_1c_catalog_object_table_name(p_object_name);
  total_blocks := v_total;
  success_count := v_success;
  failed_count := v_failed;

  RETURN NEXT;
END;
$func$;
