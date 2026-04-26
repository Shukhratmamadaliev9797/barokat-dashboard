-- Auto-generated pure SQL (no XML blocks embedded).
-- Source: /Users/admin/Desktop/товар
-- CatalogObject: ТипТовара
-- Target table: stg_1c_tip_tovara
-- Blocks: 10

BEGIN;

CREATE TABLE IF NOT EXISTS public.stg_1c_tip_tovara (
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
CREATE UNIQUE INDEX IF NOT EXISTS stg_1c_tip_tovara_ref_uq ON public.stg_1c_tip_tovara (ref);
CREATE INDEX IF NOT EXISTS stg_1c_tip_tovara_code_idx ON public.stg_1c_tip_tovara (code);

INSERT INTO public.stg_1c_tip_tovara (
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
  'd2f4b82b-11a1-11ea-b1b3-00e04c364508',
  '01',
  'Товар со штрих кодом',
  FALSE,
  NULL,
  NULL,
  'ТоварСоШтрихКодом',
  '{"Ref":"d2f4b82b-11a1-11ea-b1b3-00e04c364508","DeletionMark":"false","Code":"01","Description":"Товар со штрих кодом","PredefinedDataName":"ТоварСоШтрихКодом"}'::jsonb,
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

INSERT INTO public.stg_1c_tip_tovara (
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
  'd2f4b82d-11a1-11ea-b1b3-00e04c364508',
  '04',
  'Другой штрих код',
  FALSE,
  NULL,
  NULL,
  'ДругойШтрихКод',
  '{"Ref":"d2f4b82d-11a1-11ea-b1b3-00e04c364508","DeletionMark":"false","Code":"04","Description":"Другой штрих код","PredefinedDataName":"ДругойШтрихКод"}'::jsonb,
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

INSERT INTO public.stg_1c_tip_tovara (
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
  '441eaeba-8590-11f0-a6e8-d8f3bc78ffb2',
  '31',
  '9789910816406',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"441eaeba-8590-11f0-a6e8-d8f3bc78ffb2","DeletionMark":"false","Code":"31","Description":"9789910816406"}'::jsonb,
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

INSERT INTO public.stg_1c_tip_tovara (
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
  'b8579c70-481f-11ef-a4ff-d8f3bc78ffb2',
  '23',
  '9789943942561',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8579c70-481f-11ef-a4ff-d8f3bc78ffb2","DeletionMark":"false","Code":"23","Description":"9789943942561"}'::jsonb,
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

INSERT INTO public.stg_1c_tip_tovara (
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
  '0e2f529a-ad5f-11ee-8b20-d8f3bc78ffb2',
  '19',
  '9789943940840',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0e2f529a-ad5f-11ee-8b20-d8f3bc78ffb2","DeletionMark":"false","Code":"19","Description":"9789943940840"}'::jsonb,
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

INSERT INTO public.stg_1c_tip_tovara (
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
  '9718af62-67d3-11ec-bf97-e4029bed7faa',
  '16',
  '9789943312203',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9718af62-67d3-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"16","Description":"9789943312203"}'::jsonb,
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

INSERT INTO public.stg_1c_tip_tovara (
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
  '93dd33b4-54c0-11ef-a513-d8f3bc78ffb2',
  '25',
  '9789910731341',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"93dd33b4-54c0-11ef-a513-d8f3bc78ffb2","DeletionMark":"false","Code":"25","Description":"9789910731341"}'::jsonb,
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

INSERT INTO public.stg_1c_tip_tovara (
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
  '261a2d6d-54c2-11ef-a513-d8f3bc78ffb2',
  '26',
  '9789910719332',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"261a2d6d-54c2-11ef-a513-d8f3bc78ffb2","DeletionMark":"false","Code":"26","Description":"9789910719332"}'::jsonb,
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

INSERT INTO public.stg_1c_tip_tovara (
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
  'd2f4b82c-11a1-11ea-b1b3-00e04c364508',
  '02',
  'Товар весовой',
  FALSE,
  NULL,
  NULL,
  'ТоварВесовой',
  '{"Ref":"d2f4b82c-11a1-11ea-b1b3-00e04c364508","DeletionMark":"false","Code":"02","Description":"Товар весовой","PredefinedDataName":"ТоварВесовой"}'::jsonb,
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

INSERT INTO public.stg_1c_tip_tovara (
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
  'cd607e00-6100-11ef-a52a-d8f3bc78ffb2',
  '27',
  '9789910997662',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cd607e00-6100-11ef-a52a-d8f3bc78ffb2","DeletionMark":"false","Code":"27","Description":"9789910997662"}'::jsonb,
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
