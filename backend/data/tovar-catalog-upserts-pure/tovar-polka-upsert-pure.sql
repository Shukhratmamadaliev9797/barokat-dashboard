-- Auto-generated pure SQL (no XML blocks embedded).
-- Source: /Users/admin/Desktop/товар
-- CatalogObject: Полка
-- Target table: stg_1c_polka
-- Blocks: 179

BEGIN;

CREATE TABLE IF NOT EXISTS public.stg_1c_polka (
  id bigserial PRIMARY KEY,
  ref text NOT NULL,
  code text,
  description text,
  deletion_mark boolean NOT NULL DEFAULT false,
  is_folder boolean,
  parent_ref text,
  predefined_data_name text,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  source_xml text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by text,
  updated_by text
);
CREATE UNIQUE INDEX IF NOT EXISTS stg_1c_polka_ref_uq ON public.stg_1c_polka (ref);
CREATE INDEX IF NOT EXISTS stg_1c_polka_code_idx ON public.stg_1c_polka (code);

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'd5a1f605-a73c-11ef-aa93-f8633fc0c19a',
  '000000083',
  '14 blok 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d5a1f605-a73c-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000083","Description":"14 blok 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'e5ae2161-501b-11f0-ab6a-10e7c6e34316',
  '000000225',
  '4 blok A tom 3-qat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e5ae2161-501b-11f0-ab6a-10e7c6e34316","DeletionMark":"false","Code":"000000225","Description":"4 blok A tom 3-qat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '372bfb9d-abd8-11ef-aa9d-f8633fc0c19a',
  '000000156',
  '8 blok A tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"372bfb9d-abd8-11ef-aa9d-f8633fc0c19a","DeletionMark":"false","Code":"000000156","Description":"8 blok A tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'fbbbd6a8-a951-11ef-aa97-f8633fc0c19a',
  '000000115',
  '6 blok B tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fbbbd6a8-a951-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000115","Description":"6 blok B tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '291122e2-aae8-11ef-aa9b-f8633fc0c19a',
  '000000149',
  '8 blok A tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"291122e2-aae8-11ef-aa9b-f8633fc0c19a","DeletionMark":"false","Code":"000000149","Description":"8 blok A tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'db3396ab-a8c8-11ef-aa95-f8633fc0c19a',
  '000000113',
  '18 blok 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"db3396ab-a8c8-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000113","Description":"18 blok 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '5cead0ee-a4a5-11ef-aa8c-f8633fc0c19a',
  '000000021',
  '11 blok B tom.3 qat.4 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5cead0ee-a4a5-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000021","Description":"11 blok B tom.3 qat.4 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '83cb3ca1-46bb-11f0-ab5e-f8633fc0c19a',
  '000000208',
  '11 blok B tom. 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"83cb3ca1-46bb-11f0-ab5e-f8633fc0c19a","DeletionMark":"false","Code":"000000208","Description":"11 blok B tom. 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '14b2b416-a62c-11ef-aa8f-f8633fc0c19a',
  '000000055',
  '11 blok A tom 3qat 4ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"14b2b416-a62c-11ef-aa8f-f8633fc0c19a","DeletionMark":"false","Code":"000000055","Description":"11 blok A tom 3qat 4ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '7fdc7b26-3ded-11f0-ab51-f8633fc0c197',
  '000000197',
  '13 blok 2-qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7fdc7b26-3ded-11f0-ab51-f8633fc0c197","DeletionMark":"false","Code":"000000197","Description":"13 blok 2-qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '408fda13-5024-11f0-ab6a-10e7c6e34316',
  '000000226',
  '4 blok A tom 4-qat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"408fda13-5024-11f0-ab6a-10e7c6e34316","DeletionMark":"false","Code":"000000226","Description":"4 blok A tom 4-qat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '4171a09e-aae8-11ef-aa9b-f8633fc0c19a',
  '000000151',
  '8 blok A tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4171a09e-aae8-11ef-aa9b-f8633fc0c19a","DeletionMark":"false","Code":"000000151","Description":"8 blok A tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'b5aa8863-5043-11f0-ab6b-10e7c6e34316',
  '000000230',
  '5 blok A tom 1-qat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b5aa8863-5043-11f0-ab6b-10e7c6e34316","DeletionMark":"false","Code":"000000230","Description":"5 blok A tom 1-qat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'a43751b1-5039-11f0-ab6b-10e7c6e34316',
  '000000228',
  '4 blok B tom 2-qat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a43751b1-5039-11f0-ab6b-10e7c6e34316","DeletionMark":"false","Code":"000000228","Description":"4 blok B tom 2-qat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '00a10a01-a892-11ef-aa95-f8633fc0c19a',
  '000000097',
  '6 blok B tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"00a10a01-a892-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000097","Description":"6 blok B tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '95e1a40c-5037-11f0-ab6b-10e7c6e34316',
  '000000227',
  '4 blok B tom 1-qat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"95e1a40c-5037-11f0-ab6b-10e7c6e34316","DeletionMark":"false","Code":"000000227","Description":"4 blok B tom 1-qat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '5bad8d25-a72b-11ef-aa93-f8633fc0c19a',
  '000000074',
  '10 blok B tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5bad8d25-a72b-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000074","Description":"10 blok B tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '1081b3f9-503b-11f0-ab6b-10e7c6e34316',
  '000000229',
  '4 blok B tom 3-qat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1081b3f9-503b-11f0-ab6b-10e7c6e34316","DeletionMark":"false","Code":"000000229","Description":"4 blok B tom 3-qat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'dbfcab00-aae8-11ef-aa9b-f8633fc0c19a',
  '000000153',
  '8 blok A tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dbfcab00-aae8-11ef-aa9b-f8633fc0c19a","DeletionMark":"false","Code":"000000153","Description":"8 blok A tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c0955cdf-abde-11ef-aa9e-f8633fc0c19a',
  '000000158',
  '8 blok B tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c0955cdf-abde-11ef-aa9e-f8633fc0c19a","DeletionMark":"false","Code":"000000158","Description":"8 blok B tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '5b6de785-a4dc-11ef-aa8c-f8633fc0c19a',
  '000000051',
  '7 blok B tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5b6de785-a4dc-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000051","Description":"7 blok B tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '295bb4ba-444a-11f0-ab5b-f8633fc0c19a',
  '000000205',
  '11-blok B tom. 2-qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"295bb4ba-444a-11f0-ab5b-f8633fc0c19a","DeletionMark":"false","Code":"000000205","Description":"11-blok B tom. 2-qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '1bdf6147-a961-11ef-aa97-f8633fc0c19a',
  '000000138',
  '9 blok A tom 1 qat 7 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1bdf6147-a961-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000138","Description":"9 blok A tom 1 qat 7 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c543ce33-4f5c-11f0-ab69-10e7c6e34316',
  '000000222',
  '5 blok B tom 3-qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c543ce33-4f5c-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000222","Description":"5 blok B tom 3-qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '0cc7804a-4f75-11f0-ab69-10e7c6e34316',
  '000000224',
  '4 blok A tom 2-qat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0cc7804a-4f75-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000224","Description":"4 blok A tom 2-qat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '4999f7d4-a7c8-11ef-aa94-f8633fc0c19a',
  '000000091',
  '17 blok 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4999f7d4-a7c8-11ef-aa94-f8633fc0c19a","DeletionMark":"false","Code":"000000091","Description":"17 blok 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'e2ee343d-4f56-11f0-ab69-10e7c6e34316',
  '000000216',
  '3 blok B tom 3-qat 5-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e2ee343d-4f56-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000216","Description":"3 blok B tom 3-qat 5-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'e2196fa0-6603-11f0-ab8c-10e7c6e34316',
  '000000233',
  '3 blok A tomon 3-qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e2196fa0-6603-11f0-ab8c-10e7c6e34316","DeletionMark":"false","Code":"000000233","Description":"3 blok A tomon 3-qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '8fb27940-b548-11ef-aaa7-f8633fc0c19a',
  '000000191',
  '8 blok B tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8fb27940-b548-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000191","Description":"8 blok B tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'b9f94237-a4d2-11ef-aa8c-f8633fc0c19a',
  '000000038',
  '11 blok B tom.4 qat.7 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b9f94237-a4d2-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000038","Description":"11 blok B tom.4 qat.7 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '1f29b33a-a95d-11ef-aa97-f8633fc0c19a',
  '000000129',
  '9 blok B tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1f29b33a-a95d-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000129","Description":"9 blok B tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '403bf24a-abd8-11ef-aa9d-f8633fc0c19a',
  '000000157',
  '8 blok B tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"403bf24a-abd8-11ef-aa9d-f8633fc0c19a","DeletionMark":"false","Code":"000000157","Description":"8 blok B tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '4171a09f-aae8-11ef-aa9b-f8633fc0c19a',
  '000000152',
  '8 blok B tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4171a09f-aae8-11ef-aa9b-f8633fc0c19a","DeletionMark":"false","Code":"000000152","Description":"8 blok B tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '9f83bd68-a72a-11ef-aa93-f8633fc0c19a',
  '000000073',
  '16 blok Hilol nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9f83bd68-a72a-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000073","Description":"16 blok Hilol nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '3cad58b0-535d-11f0-ab70-10e7c6e34316',
  '000000231',
  '5 blok A tom 2-qat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3cad58b0-535d-11f0-ab70-10e7c6e34316","DeletionMark":"false","Code":"000000231","Description":"5 blok A tom 2-qat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '00a10a02-a892-11ef-aa95-f8633fc0c19a',
  '000000098',
  '17 blok 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"00a10a02-a892-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000098","Description":"17 blok 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'cc4136c0-a8b9-11ef-aa95-f8633fc0c19a',
  '000000103',
  '7 blok A tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cc4136c0-a8b9-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000103","Description":"7 blok A tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'a37ceb4f-4f5e-11f0-ab69-10e7c6e34316',
  '000000223',
  '4 blok A tom 1-qat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a37ceb4f-4f5e-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000223","Description":"4 blok A tom 1-qat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '06712e0d-a952-11ef-aa97-f8633fc0c19a',
  '000000117',
  '5 blok B tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"06712e0d-a952-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000117","Description":"5 blok B tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'efc40050-a891-11ef-aa95-f8633fc0c19a',
  '000000095',
  '7 blok A tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"efc40050-a891-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000095","Description":"7 blok A tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c8ad303d-a986-11ef-aa98-f8633fc0c19a',
  '000000148',
  '7 blok B tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c8ad303d-a986-11ef-aa98-f8633fc0c19a","DeletionMark":"false","Code":"000000148","Description":"7 blok B tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'd09c6f32-a8c8-11ef-aa95-f8633fc0c19a',
  '000000112',
  '6 blok A tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d09c6f32-a8c8-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000112","Description":"6 blok A tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '36ee2893-a4c9-11ef-aa8c-f8633fc0c19a',
  '000000031',
  '11 blok B tom.4 qat.6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"36ee2893-a4c9-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000031","Description":"11 blok B tom.4 qat.6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '2bb44cc9-abd8-11ef-aa9d-f8633fc0c19a',
  '000000154',
  '7 blok B tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2bb44cc9-abd8-11ef-aa9d-f8633fc0c19a","DeletionMark":"false","Code":"000000154","Description":"7 blok B tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '3106217f-a4db-11ef-aa8c-f8633fc0c19a',
  '000000046',
  '10 blok A tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3106217f-a4db-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000046","Description":"10 blok A tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '40793c14-541e-11f0-ab71-10e7c6e34316',
  '000000232',
  '5 blok A tom 3-qat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"40793c14-541e-11f0-ab71-10e7c6e34316","DeletionMark":"false","Code":"000000232","Description":"5 blok A tom 3-qat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '6c469ec9-a956-11ef-aa97-f8633fc0c19a',
  '000000124',
  '9 blok B tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6c469ec9-a956-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000124","Description":"9 blok B tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c13d3496-a8c6-11ef-aa95-f8633fc0c19a',
  '000000107',
  '10 blok A tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c13d3496-a8c6-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000107","Description":"10 blok A tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '399e7cc3-a4db-11ef-aa8c-f8633fc0c19a',
  '000000048',
  '7 blok B tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"399e7cc3-a4db-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000048","Description":"7 blok B tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '2afff2ce-a4db-11ef-aa8c-f8633fc0c19a',
  '000000045',
  '10 blok A tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2afff2ce-a4db-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000045","Description":"10 blok A tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'afdb755f-a894-11ef-aa95-f8633fc0c19a',
  '000000099',
  '7 blok A tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"afdb755f-a894-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000099","Description":"7 blok A tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c78a1eeb-3e04-11f0-ab51-f8633fc0c197',
  '000000202',
  '3 blok B tom 3-qat 2-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c78a1eeb-3e04-11f0-ab51-f8633fc0c197","DeletionMark":"false","Code":"000000202","Description":"3 blok B tom 3-qat 2-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'd09c6f31-a8c8-11ef-aa95-f8633fc0c19a',
  '000000111',
  '7 blok A tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d09c6f31-a8c8-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000111","Description":"7 blok A tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '3b5bf660-4445-11f0-ab5b-f8633fc0c19a',
  '000000204',
  '11-blok B tom. 1-qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3b5bf660-4445-11f0-ab5b-f8633fc0c19a","DeletionMark":"false","Code":"000000204","Description":"11-blok B tom. 1-qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '33e98c4f-4f47-11f0-ab69-10e7c6e34316',
  '000000210',
  '3 blok B tom 3-qat 3-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"33e98c4f-4f47-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000210","Description":"3 blok B tom 3-qat 3-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '62fe6eb3-a956-11ef-aa97-f8633fc0c19a',
  '000000122',
  '9 blok B tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"62fe6eb3-a956-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000122","Description":"9 blok B tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'b6875668-a894-11ef-aa95-f8633fc0c19a',
  '000000100',
  '6 blok B tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b6875668-a894-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000100","Description":"6 blok B tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'fd59b31d-a956-11ef-aa97-f8633fc0c19a',
  '000000125',
  '9 blok A tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fd59b31d-a956-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000125","Description":"9 blok A tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'd3cc14fb-a8b9-11ef-aa95-f8633fc0c19a',
  '000000104',
  '6 blok B tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d3cc14fb-a8b9-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000104","Description":"6 blok B tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '5b54b7b2-a638-11ef-aa8f-f8633fc0c19a',
  '000000061',
  '11 blok A tom 3qat 6ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5b54b7b2-a638-11ef-aa8f-f8633fc0c19a","DeletionMark":"false","Code":"000000061","Description":"11 blok A tom 3qat 6ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c13d3497-a8c6-11ef-aa95-f8633fc0c19a',
  '000000108',
  '6 blok A tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c13d3497-a8c6-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000108","Description":"6 blok A tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'ded78c87-4f4c-11f0-ab69-10e7c6e34316',
  '000000213',
  '3 blok B tom 3-qat 4-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ded78c87-4f4c-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000213","Description":"3 blok B tom 3-qat 4-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '6a6c3eef-3c75-11f0-ab50-f8633fc0c19a',
  '000000196',
  '11 blok A tom.1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6a6c3eef-3c75-11f0-ab50-f8633fc0c19a","DeletionMark":"false","Code":"000000196","Description":"11 blok A tom.1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '7c925c1c-a954-11ef-aa97-f8633fc0c19a',
  '000000119',
  '9 blok A tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7c925c1c-a954-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000119","Description":"9 blok A tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'fbbbd6a9-a951-11ef-aa97-f8633fc0c19a',
  '000000116',
  '5 blok B tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fbbbd6a9-a951-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000116","Description":"5 blok B tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '3fa4b135-3e01-11f0-ab51-f8633fc0c197',
  '000000200',
  '14 blok 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3fa4b135-3e01-11f0-ab51-f8633fc0c197","DeletionMark":"false","Code":"000000200","Description":"14 blok 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'b2067967-a316-11ef-aa8c-f8633fc0c19a',
  '000000005',
  '18 blok 2-qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b2067967-a316-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000005","Description":"18 blok 2-qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'cad6e42e-a95f-11ef-aa97-f8633fc0c19a',
  '000000135',
  '6 blok A tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cad6e42e-a95f-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000135","Description":"6 blok A tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '62fe6eb4-a956-11ef-aa97-f8633fc0c19a',
  '000000123',
  '9 blok B tom 3 qat 1ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"62fe6eb4-a956-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000123","Description":"9 blok B tom 3 qat 1ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'cce16b30-a8c6-11ef-aa95-f8633fc0c19a',
  '000000109',
  '6 blok A tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cce16b30-a8c6-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000109","Description":"6 blok A tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c3485bce-a894-11ef-aa95-f8633fc0c19a',
  '000000102',
  '10 blok A tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c3485bce-a894-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000102","Description":"10 blok A tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'ec268c42-a735-11ef-aa93-f8633fc0c19a',
  '000000078',
  '10 blok B tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ec268c42-a735-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000078","Description":"10 blok B tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'bd402eac-a894-11ef-aa95-f8633fc0c19a',
  '000000101',
  '18 blok 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bd402eac-a894-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000101","Description":"18 blok 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '260a334b-a95d-11ef-aa97-f8633fc0c19a',
  '000000130',
  '5 blok B tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"260a334b-a95d-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000130","Description":"5 blok B tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '3aad030b-a955-11ef-aa97-f8633fc0c19a',
  '000000120',
  '18 blok 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3aad030b-a955-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000120","Description":"18 blok 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'd3cc14fc-a8b9-11ef-aa95-f8633fc0c19a',
  '000000105',
  '17 blok 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d3cc14fc-a8b9-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000105","Description":"17 blok 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '31062180-a4db-11ef-aa8c-f8633fc0c19a',
  '000000047',
  '17 blok 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"31062180-a4db-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000047","Description":"17 blok 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '6093864c-abed-11ef-aa9e-f8633fc0c19a',
  '000000162',
  '8 blok A tom 1 qat 4 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6093864c-abed-11ef-aa9e-f8633fc0c19a","DeletionMark":"false","Code":"000000162","Description":"8 blok A tom 1 qat 4 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '35a69c8a-a95f-11ef-aa97-f8633fc0c19a',
  '000000133',
  '9 blok',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"35a69c8a-a95f-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000133","Description":"9 blok"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '4baa66f1-a7ca-11ef-aa94-f8633fc0c19a',
  '000000093',
  '10 blok B tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4baa66f1-a7ca-11ef-aa94-f8633fc0c19a","DeletionMark":"false","Code":"000000093","Description":"10 blok B tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'ea3dd1e7-a8b9-11ef-aa95-f8633fc0c19a',
  '000000106',
  '13 blok 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ea3dd1e7-a8b9-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000106","Description":"13 blok 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '28ef4866-4911-11f0-ab61-f8633fc0c19a',
  '000000209',
  '11 blok B tom. 4-qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"28ef4866-4911-11f0-ab61-f8633fc0c19a","DeletionMark":"false","Code":"000000209","Description":"11 blok B tom. 4-qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '1095e33d-aca6-11ef-aaa0-f8633fc0c19a',
  '000000171',
  '9 blok B tom 2qat 1 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1095e33d-aca6-11ef-aaa0-f8633fc0c19a","DeletionMark":"false","Code":"000000171","Description":"9 blok B tom 2qat 1 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '1e28c84e-a4cf-11ef-aa8c-f8633fc0c19a',
  '000000032',
  '11 blok A tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1e28c84e-a4cf-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000032","Description":"11 blok A tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '6f1e8b3d-4459-11f0-ab5b-f8633fc0c19a',
  '000000206',
  '14 blok 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6f1e8b3d-4459-11f0-ab5b-f8633fc0c19a","DeletionMark":"false","Code":"000000206","Description":"14 blok 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '5f828ea0-4f48-11f0-ab69-10e7c6e34316',
  '000000211',
  '14 blok 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5f828ea0-4f48-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000211","Description":"14 blok 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'ccb6de4f-a316-11ef-aa8c-f8633fc0c19a',
  '000000006',
  '3 blok A tomon 2-qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ccb6de4f-a316-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000006","Description":"3 blok A tomon 2-qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '70c48ca5-6604-11f0-ab8c-10e7c6e34316',
  '000000234',
  '3 blok A tomon 1-qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"70c48ca5-6604-11f0-ab8c-10e7c6e34316","DeletionMark":"false","Code":"000000234","Description":"3 blok A tomon 1-qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '3e8625f9-a402-11ef-aa8c-f8633fc0c19a',
  '000000009',
  '11 blok B tom.2 qat.1 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3e8625f9-a402-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000009","Description":"11 blok B tom.2 qat.1 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '75a030e7-a4d4-11ef-aa8c-f8633fc0c19a',
  '000000039',
  '11 blok A tom 1qat 2ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"75a030e7-a4d4-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000039","Description":"11 blok A tom 1qat 2ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '28f74d63-a4c9-11ef-aa8c-f8633fc0c19a',
  '000000028',
  '11 blok B tom.1 qat.6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"28f74d63-a4c9-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000028","Description":"11 blok B tom.1 qat.6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'e14eac57-a985-11ef-aa98-f8633fc0c19a',
  '000000147',
  '9 blok B tom 3 qat 6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e14eac57-a985-11ef-aa98-f8633fc0c19a","DeletionMark":"false","Code":"000000147","Description":"9 blok B tom 3 qat 6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '67e739b3-a73b-11ef-aa93-f8633fc0c19a',
  '000000082',
  '10 blok B tom 3 qat 4 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"67e739b3-a73b-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000082","Description":"10 blok B tom 3 qat 4 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '82c5ed4d-b52a-11ef-aaa7-f8633fc0c19a',
  '000000182',
  '9 blok A tom 2 qat 5ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"82c5ed4d-b52a-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000182","Description":"9 blok A tom 2 qat 5ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '439852ed-445a-11f0-ab5b-f8633fc0c19a',
  '000000207',
  '3 blok B tom 2-qat 3-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"439852ed-445a-11f0-ab5b-f8633fc0c19a","DeletionMark":"false","Code":"000000207","Description":"3 blok B tom 2-qat 3-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'fa7873a7-a891-11ef-aa95-f8633fc0c19a',
  '000000096',
  '10 blok B tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fa7873a7-a891-11ef-aa95-f8633fc0c19a","DeletionMark":"false","Code":"000000096","Description":"10 blok B tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '6e9e0b02-a95b-11ef-aa97-f8633fc0c19a',
  '000000128',
  '9 blok A tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6e9e0b02-a95b-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000128","Description":"9 blok A tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c9826498-abde-11ef-aa9e-f8633fc0c19a',
  '000000161',
  '8 blok A tom 4 qat 3 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c9826498-abde-11ef-aa9e-f8633fc0c19a","DeletionMark":"false","Code":"000000161","Description":"8 blok A tom 4 qat 3 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'b85c4e3e-3f9c-11f0-ab54-f8633fc0c19a',
  '000000203',
  '11 blok A tom.4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b85c4e3e-3f9c-11f0-ab54-f8633fc0c19a","DeletionMark":"false","Code":"000000203","Description":"11 blok A tom.4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '680d6a63-abed-11ef-aa9e-f8633fc0c19a',
  '000000164',
  '8 blok A tom 3 qat 4 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"680d6a63-abed-11ef-aa9e-f8633fc0c19a","DeletionMark":"false","Code":"000000164","Description":"8 blok A tom 3 qat 4 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '680d6a62-abed-11ef-aa9e-f8633fc0c19a',
  '000000163',
  '8 blok A tom 2 qat 4 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"680d6a62-abed-11ef-aa9e-f8633fc0c19a","DeletionMark":"false","Code":"000000163","Description":"8 blok A tom 2 qat 4 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '72eee1dd-abed-11ef-aa9e-f8633fc0c19a',
  '000000165',
  '8 blok A tom 4 qat 4 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"72eee1dd-abed-11ef-aa9e-f8633fc0c19a","DeletionMark":"false","Code":"000000165","Description":"8 blok A tom 4 qat 4 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '6761fad2-4f5b-11f0-ab69-10e7c6e34316',
  '000000220',
  '3 blok B tom 1-qat 7-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6761fad2-4f5b-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000220","Description":"3 blok B tom 1-qat 7-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '2b823f13-a726-11ef-aa93-f8633fc0c19a',
  '000000069',
  '10 blok B tom 2 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2b823f13-a726-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000069","Description":"10 blok B tom 2 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '68b1cf00-a407-11ef-aa8c-f8633fc0c19a',
  '000000012',
  '11 blok B tom.2 qat.2 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"68b1cf00-a407-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000012","Description":"11 blok B tom.2 qat.2 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'f89957ba-3dff-11f0-ab51-f8633fc0c197',
  '000000199',
  '3 blok B tom 3-qat 1-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f89957ba-3dff-11f0-ab51-f8633fc0c197","DeletionMark":"false","Code":"000000199","Description":"3 blok B tom 3-qat 1-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '7198c5cf-a980-11ef-aa98-f8633fc0c19a',
  '000000144',
  '9 blok B tom 2 qat 6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7198c5cf-a980-11ef-aa98-f8633fc0c19a","DeletionMark":"false","Code":"000000144","Description":"9 blok B tom 2 qat 6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'e2160702-4f5b-11f0-ab69-10e7c6e34316',
  '000000221',
  '3 blok B tom 2-qat 7-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e2160702-4f5b-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000221","Description":"3 blok B tom 2-qat 7-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '61a00823-a980-11ef-aa98-f8633fc0c19a',
  '000000142',
  '9 blok B tom 2 qat 4 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"61a00823-a980-11ef-aa98-f8633fc0c19a","DeletionMark":"false","Code":"000000142","Description":"9 blok B tom 2 qat 4 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '49a71ef5-a725-11ef-aa93-f8633fc0c19a',
  '000000068',
  '10 blok B tom 3 qat 1 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"49a71ef5-a725-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000068","Description":"10 blok B tom 3 qat 1 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '687b4964-a980-11ef-aa98-f8633fc0c19a',
  '000000143',
  '9 blok B tom 2 qat 5 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"687b4964-a980-11ef-aa98-f8633fc0c19a","DeletionMark":"false","Code":"000000143","Description":"9 blok B tom 2 qat 5 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c0955ce0-abde-11ef-aa9e-f8633fc0c19a',
  '000000159',
  '8 blok A tom 2 qat 3 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c0955ce0-abde-11ef-aa9e-f8633fc0c19a","DeletionMark":"false","Code":"000000159","Description":"8 blok A tom 2 qat 3 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '2bb44cca-abd8-11ef-aa9d-f8633fc0c19a',
  '000000155',
  '8 blok A tom 2 qat 2 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2bb44cca-abd8-11ef-aa9d-f8633fc0c19a","DeletionMark":"false","Code":"000000155","Description":"8 blok A tom 2 qat 2 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '3800369f-a4d7-11ef-aa8c-f8633fc0c19a',
  '000000041',
  '11 blok A tom 3qat 2ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3800369f-a4d7-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000041","Description":"11 blok A tom 3qat 2ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '2c81f3b3-4f4c-11f0-ab69-10e7c6e34316',
  '000000212',
  '3 blok B tom 2-qat 4-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2c81f3b3-4f4c-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000212","Description":"3 blok B tom 2-qat 4-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'b28b86dd-a4d0-11ef-aa8c-f8633fc0c19a',
  '000000033',
  '11 blok A tom 3 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b28b86dd-a4d0-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000033","Description":"11 blok A tom 3 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '8ad063bd-3dff-11f0-ab51-f8633fc0c197',
  '000000198',
  '3 blok B tom 2-qat 1-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8ad063bd-3dff-11f0-ab51-f8633fc0c197","DeletionMark":"false","Code":"000000198","Description":"3 blok B tom 2-qat 1-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '79246828-4f5a-11f0-ab69-10e7c6e34316',
  '000000219',
  '3 blok B tom 3-qat 6-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"79246828-4f5a-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000219","Description":"3 blok B tom 3-qat 6-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '75bb40a6-4f59-11f0-ab69-10e7c6e34316',
  '000000218',
  '3 blok B tom 2-qat 6-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"75bb40a6-4f59-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000218","Description":"3 blok B tom 2-qat 6-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '6562931e-4f54-11f0-ab69-10e7c6e34316',
  '000000214',
  '3 blok B tom 1-qat 5-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6562931e-4f54-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000214","Description":"3 blok B tom 1-qat 5-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '58e83ef1-a337-11ef-aa8c-f8633fc0c19a',
  '000000007',
  '12 blok',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"58e83ef1-a337-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000007","Description":"12 blok"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'd4ba93b1-4f57-11f0-ab69-10e7c6e34316',
  '000000217',
  '3 blok B tom 1-qat 6-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d4ba93b1-4f57-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000217","Description":"3 blok B tom 1-qat 6-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'b9f94236-a4d2-11ef-aa8c-f8633fc0c19a',
  '000000037',
  '11 blok B tom.3 qat.7 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b9f94236-a4d2-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000037","Description":"11 blok B tom.3 qat.7 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '28f74d64-a4c9-11ef-aa8c-f8633fc0c19a',
  '000000029',
  '11 blok B tom.2 qat.6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"28f74d64-a4c9-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000029","Description":"11 blok B tom.2 qat.6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '96f90c0c-a95f-11ef-aa97-f8633fc0c19a',
  '000000134',
  '9 blok A tom 4 qat 2ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"96f90c0c-a95f-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000134","Description":"9 blok A tom 4 qat 2ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '581aad44-4f55-11f0-ab69-10e7c6e34316',
  '000000215',
  '3 blok B tom 2-qat 5-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"581aad44-4f55-11f0-ab69-10e7c6e34316","DeletionMark":"false","Code":"000000215","Description":"3 blok B tom 2-qat 5-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '19bdade2-a95b-11ef-aa97-f8633fc0c19a',
  '000000127',
  '9 blok A tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"19bdade2-a95b-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000127","Description":"9 blok A tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '5bb137b0-b54c-11ef-aaa7-f8633fc0c19a',
  '000000195',
  '8 blok A tom 1 qat 6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5bb137b0-b54c-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000195","Description":"8 blok A tom 1 qat 6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'd497888b-3e02-11f0-ab51-f8633fc0c197',
  '000000201',
  '3 blok B tom 2-qat 2-ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d497888b-3e02-11f0-ab51-f8633fc0c197","DeletionMark":"false","Code":"000000201","Description":"3 blok B tom 2-qat 2-ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '123031b0-b526-11ef-aaa7-f8633fc0c19a',
  '000000178',
  '9 blok A tom 1 qat 3ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"123031b0-b526-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000178","Description":"9 blok A tom 1 qat 3ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '48ad2328-b54a-11ef-aaa7-f8633fc0c19a',
  '000000193',
  '8 blok A tom 3 qat 6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"48ad2328-b54a-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000193","Description":"8 blok A tom 3 qat 6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'eb7c4ab7-b524-11ef-aaa7-f8633fc0c19a',
  '000000175',
  '9 blok A tom 4 qat 6ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"eb7c4ab7-b524-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000175","Description":"9 blok A tom 4 qat 6ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '154a603c-a628-11ef-aa8f-f8633fc0c19a',
  '000000052',
  '11 blok A tom 1qat 4ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"154a603c-a628-11ef-aa8f-f8633fc0c19a","DeletionMark":"false","Code":"000000052","Description":"11 blok A tom 1qat 4ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'f7cba6be-a7c8-11ef-aa94-f8633fc0c19a',
  '000000092',
  '10 blok B tom 2 qat 7 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f7cba6be-a7c8-11ef-aa94-f8633fc0c19a","DeletionMark":"false","Code":"000000092","Description":"10 blok B tom 2 qat 7 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '6e169e5e-a63b-11ef-aa8f-f8633fc0c19a',
  '000000064',
  '11 blok A tom 1qat 7ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6e169e5e-a63b-11ef-aa8f-f8633fc0c19a","DeletionMark":"false","Code":"000000064","Description":"11 blok A tom 1qat 7ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'ab337860-ac83-11ef-aaa0-f8633fc0c19a',
  '000000166',
  '8 blok A tom 1 qat 5 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ab337860-ac83-11ef-aaa0-f8633fc0c19a","DeletionMark":"false","Code":"000000166","Description":"8 blok A tom 1 qat 5 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'ab337861-ac83-11ef-aaa0-f8633fc0c19a',
  '000000167',
  '8 blok A tom 2 qat 5 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ab337861-ac83-11ef-aaa0-f8633fc0c19a","DeletionMark":"false","Code":"000000167","Description":"8 blok A tom 2 qat 5 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '51be2e23-a4a5-11ef-aa8c-f8633fc0c19a',
  '000000019',
  '11 blok B tom.1 qat.4 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"51be2e23-a4a5-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000019","Description":"11 blok B tom.1 qat.4 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '92092344-a727-11ef-aa93-f8633fc0c19a',
  '000000070',
  '10 blok B tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"92092344-a727-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000070","Description":"10 blok B tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '095af6e3-a959-11ef-aa97-f8633fc0c19a',
  '000000126',
  '9 blok A tom 2 qat 2ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"095af6e3-a959-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000126","Description":"9 blok A tom 2 qat 2ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '6d645123-b530-11ef-aaa7-f8633fc0c19a',
  '000000187',
  '9 blok A tom 2 qat 7ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6d645123-b530-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000187","Description":"9 blok A tom 2 qat 7ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '5765c3a9-b546-11ef-aaa7-f8633fc0c19a',
  '000000188',
  '8 blok A tom 1 qat 7 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5765c3a9-b546-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000188","Description":"8 blok A tom 1 qat 7 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '240f7c40-b527-11ef-aaa7-f8633fc0c19a',
  '000000179',
  '9 blok A tom 1 qat 4ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"240f7c40-b527-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000179","Description":"9 blok A tom 1 qat 4ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'b80b6c57-a4d1-11ef-aa8c-f8633fc0c19a',
  '000000034',
  '11 blok A tom 4qat 1ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b80b6c57-a4d1-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000034","Description":"11 blok A tom 4qat 1ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '91ffeaa5-b52e-11ef-aaa7-f8633fc0c19a',
  '000000186',
  '9 blok A tom 3 qat 6ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"91ffeaa5-b52e-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000186","Description":"9 blok A tom 3 qat 6ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '7198c5d0-a980-11ef-aa98-f8633fc0c19a',
  '000000145',
  '9 blok B tom 2 qat 7 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7198c5d0-a980-11ef-aa98-f8633fc0c19a","DeletionMark":"false","Code":"000000145","Description":"9 blok B tom 2 qat 7 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'd72f9d0d-a7c5-11ef-aa94-f8633fc0c19a',
  '000000090',
  '10 blok B tom 1 qat 6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d72f9d0d-a7c5-11ef-aa94-f8633fc0c19a","DeletionMark":"false","Code":"000000090","Description":"10 blok B tom 1 qat 6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'a4a05a04-a4ad-11ef-aa8c-f8633fc0c19a',
  '000000023',
  '11 blok A tom 1qat. 1ustu',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a4a05a04-a4ad-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000023","Description":"11 blok A tom 1qat. 1ustu"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'd502bc55-a636-11ef-aa8f-f8633fc0c19a',
  '000000059',
  '11 blok A tom 1qat 6ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d502bc55-a636-11ef-aa8f-f8633fc0c19a","DeletionMark":"false","Code":"000000059","Description":"11 blok A tom 1qat 6ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '5b75bb69-a956-11ef-aa97-f8633fc0c19a',
  '000000121',
  '9 blok B tom 1 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5b75bb69-a956-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000121","Description":"9 blok B tom 1 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '69035cc5-a6fe-11ef-aa93-f8633fc0c19a',
  '000000066',
  '11 blok A tom 4qat 7ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"69035cc5-a6fe-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000066","Description":"11 blok A tom 4qat 7ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '6a5512ea-b529-11ef-aaa7-f8633fc0c19a',
  '000000181',
  '9 blok A tom 2 qat 4ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6a5512ea-b529-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000181","Description":"9 blok A tom 2 qat 4ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'ac5f7570-b52c-11ef-aaa7-f8633fc0c19a',
  '000000185',
  '9 blok A tom 3 qat 5ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ac5f7570-b52c-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000185","Description":"9 blok A tom 3 qat 5ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'eb7c4ab8-b524-11ef-aaa7-f8633fc0c19a',
  '000000176',
  '9 blok A tom 3 qat 3ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"eb7c4ab8-b524-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000176","Description":"9 blok A tom 3 qat 3ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '8c51f005-b525-11ef-aaa7-f8633fc0c19a',
  '000000177',
  '9 blok A tom 2 qat 3ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8c51f005-b525-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000177","Description":"9 blok A tom 2 qat 3ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '9d9cad06-a736-11ef-aa93-f8633fc0c19a',
  '000000079',
  '7 blok B tom 4 qator',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9d9cad06-a736-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000079","Description":"7 blok B tom 4 qator"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '44e5fde7-a402-11ef-aa8c-f8633fc0c19a',
  '000000010',
  '11 blok B tom.3 qat.1 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"44e5fde7-a402-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000010","Description":"11 blok B tom.3 qat.1 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'dfea5fe8-a729-11ef-aa93-f8633fc0c19a',
  '000000071',
  '10 blok B tom 4 qat 2 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dfea5fe8-a729-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"000000071","Description":"10 blok B tom 4 qat 2 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '1bdf6146-a961-11ef-aa97-f8633fc0c19a',
  '000000137',
  '9 blok A tom 1 qat 6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1bdf6146-a961-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000137","Description":"9 blok A tom 1 qat 6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'b0217374-a4d2-11ef-aa8c-f8633fc0c19a',
  '000000035',
  '11 blok B tom.1 qat.7 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b0217374-a4d2-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000035","Description":"11 blok B tom.1 qat.7 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'aab98e79-a985-11ef-aa98-f8633fc0c19a',
  '000000146',
  '9 blok B tom 3 qat 5 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"aab98e79-a985-11ef-aa98-f8633fc0c19a","DeletionMark":"false","Code":"000000146","Description":"9 blok B tom 3 qat 5 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c9826497-abde-11ef-aa9e-f8633fc0c19a',
  '000000160',
  '8 blok A tom 3 qat 3 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c9826497-abde-11ef-aa9e-f8633fc0c19a","DeletionMark":"false","Code":"000000160","Description":"8 blok A tom 3 qat 3 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '91f5da8b-b549-11ef-aaa7-f8633fc0c19a',
  '000000192',
  '8 blok A tom 4 qat 6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"91f5da8b-b549-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000192","Description":"8 blok A tom 4 qat 6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '9bedebe9-a634-11ef-aa8f-f8633fc0c19a',
  '000000057',
  '11 blok A tom 2qat 5ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9bedebe9-a634-11ef-aa8f-f8633fc0c19a","DeletionMark":"false","Code":"000000057","Description":"11 blok A tom 2qat 5ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'bf9cdd43-a4a1-11ef-aa8c-f8633fc0c19a',
  '000000016',
  '11 blok B tom.2 qat.3 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bf9cdd43-a4a1-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000016","Description":"11 blok B tom.2 qat.3 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '0f1394be-a637-11ef-aa8f-f8633fc0c19a',
  '000000060',
  '11 blok A tom 2qat 6ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0f1394be-a637-11ef-aa8f-f8633fc0c19a","DeletionMark":"false","Code":"000000060","Description":"11 blok A tom 2qat 6ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c641fa96-a635-11ef-aa8f-f8633fc0c19a',
  '000000058',
  '11 blok A tom 3qat 5ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c641fa96-a635-11ef-aa8f-f8633fc0c19a","DeletionMark":"false","Code":"000000058","Description":"11 blok A tom 3qat 5ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '30f54888-a4c9-11ef-aa8c-f8633fc0c19a',
  '000000030',
  '11 blok B tom.3 qat.6 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"30f54888-a4c9-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000030","Description":"11 blok B tom.3 qat.6 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'e3383a9c-b524-11ef-aaa7-f8633fc0c19a',
  '000000173',
  '9 blok A tom 4 qat 4ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e3383a9c-b524-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000173","Description":"9 blok A tom 4 qat 4ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '71edb67b-a407-11ef-aa8c-f8633fc0c19a',
  '000000013',
  '11 blok B tom.3 qat.2 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"71edb67b-a407-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000013","Description":"11 blok B tom.3 qat.2 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '8c9cdc69-a961-11ef-aa97-f8633fc0c19a',
  '000000140',
  '9 blok B tom 1 qat 7 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8c9cdc69-a961-11ef-aa97-f8633fc0c19a","DeletionMark":"false","Code":"000000140","Description":"9 blok B tom 1 qat 7 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'c80d0ec7-a4a1-11ef-aa8c-f8633fc0c19a',
  '000000017',
  '11 blok B tom.3 qat.3 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c80d0ec7-a4a1-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000017","Description":"11 blok B tom.3 qat.3 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '80a0c963-a407-11ef-aa8c-f8633fc0c19a',
  '000000014',
  '11 blok B tom.4 qat.2 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"80a0c963-a407-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000014","Description":"11 blok B tom.4 qat.2 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '01ed1928-a4c7-11ef-aa8c-f8633fc0c19a',
  '000000026',
  '11 blok B tom.3 qat.5 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"01ed1928-a4c7-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000026","Description":"11 blok B tom.3 qat.5 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '542e0b15-a97f-11ef-aa98-f8633fc0c19a',
  '000000141',
  '9 blok B tom 2 qat 3 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"542e0b15-a97f-11ef-aa98-f8633fc0c19a","DeletionMark":"false","Code":"000000141","Description":"9 blok B tom 2 qat 3 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '2dccddf2-b547-11ef-aaa7-f8633fc0c19a',
  '000000189',
  '8 blok A tom 2 qat 7 ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2dccddf2-b547-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000189","Description":"8 blok A tom 2 qat 7 ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '29559db7-b52b-11ef-aaa7-f8633fc0c19a',
  '000000183',
  '9 blok A tom 2 qat 6ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"29559db7-b52b-11ef-aaa7-f8633fc0c19a","DeletionMark":"false","Code":"000000183","Description":"9 blok A tom 2 qat 6ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  '948d49e3-a4d6-11ef-aa8c-f8633fc0c19a',
  '000000040',
  '11 blok A tom 2qat 2ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"948d49e3-a4d6-11ef-aa8c-f8633fc0c19a","DeletionMark":"false","Code":"000000040","Description":"11 blok A tom 2qat 2ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_polka (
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
VALUES (
  'f3b929ad-a638-11ef-aa8f-f8633fc0c19a',
  '000000062',
  '11 blok A tom 4qat 6ust',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f3b929ad-a638-11ef-aa8f-f8633fc0c19a","DeletionMark":"false","Code":"000000062","Description":"11 blok A tom 4qat 6ust"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

COMMIT;
