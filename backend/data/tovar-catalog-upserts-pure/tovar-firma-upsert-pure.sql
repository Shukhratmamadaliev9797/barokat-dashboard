-- Auto-generated pure SQL (no XML blocks embedded).
-- Source: /Users/admin/Desktop/товар
-- CatalogObject: Фирма
-- Target table: stg_1c_firma
-- Blocks: 1

BEGIN;

CREATE TABLE IF NOT EXISTS public.stg_1c_firma (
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
CREATE UNIQUE INDEX IF NOT EXISTS stg_1c_firma_ref_uq ON public.stg_1c_firma (ref);
CREATE INDEX IF NOT EXISTS stg_1c_firma_code_idx ON public.stg_1c_firma (code);

INSERT INTO public.stg_1c_firma (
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
  'f8adb57c-ee7f-11e9-98d4-e89a8fa40239',
  '2',
  'Barakot Book',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f8adb57c-ee7f-11e9-98d4-e89a8fa40239","DeletionMark":"false","Code":"2","Description":"Barakot Book","Продавец":null,"Адрес":"Наманган шахар Тошкент кўчаси","РасчСчет":null,"НаимБанка":null,"ГородБанка":null,"МФО":null,"ИНН":null,"Мобил1":"+998692100038","ОКОНХ":null,"ВидыФирма":null,"Телефон":null,"Склад":"00000000-0000-0000-0000-000000000000"}'::jsonb,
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
