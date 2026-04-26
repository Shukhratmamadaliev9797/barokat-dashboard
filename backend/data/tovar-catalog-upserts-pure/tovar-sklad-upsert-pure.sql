-- Auto-generated pure SQL (no XML blocks embedded).
-- Source: /Users/admin/Desktop/товар
-- CatalogObject: Склад
-- Target table: stg_1c_sklad
-- Blocks: 1

BEGIN;

CREATE TABLE IF NOT EXISTS public.stg_1c_sklad (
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
CREATE UNIQUE INDEX IF NOT EXISTS stg_1c_sklad_ref_uq ON public.stg_1c_sklad (ref);
CREATE INDEX IF NOT EXISTS stg_1c_sklad_code_idx ON public.stg_1c_sklad (code);

INSERT INTO public.stg_1c_sklad (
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
  '477b5fe3-11a2-11ea-b1b3-00e04c364508',
  '1',
  'Основной склад',
  FALSE,
  NULL,
  NULL,
  'ОсновнойСклад',
  '{"Ref":"477b5fe3-11a2-11ea-b1b3-00e04c364508","DeletionMark":"false","Code":"1","Description":"Основной склад","PredefinedDataName":"ОсновнойСклад","Фирма":"f8adb57c-ee7f-11e9-98d4-e89a8fa40239","ИНВЕНТАРИЗАЦИЯ":"Нет","Касса":null,"Пр":"false","ИнвентаризацияДата":"2023-01-06T18:18:49","БириктирилганСклад":"false","АсосийСклад":"477b5fe3-11a2-11ea-b1b3-00e04c364508","Актив":"false"}'::jsonb,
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
