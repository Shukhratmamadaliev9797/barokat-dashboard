-- Auto-generated pure SQL (no XML blocks embedded).
-- Source: /Users/admin/Desktop/товар
-- CatalogObject: Тиллар
-- Target table: stg_1c_tillar
-- Blocks: 47

BEGIN;

CREATE TABLE IF NOT EXISTS public.stg_1c_tillar (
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
CREATE UNIQUE INDEX IF NOT EXISTS stg_1c_tillar_ref_uq ON public.stg_1c_tillar (ref);
CREATE INDEX IF NOT EXISTS stg_1c_tillar_code_idx ON public.stg_1c_tillar (code);

INSERT INTO public.stg_1c_tillar (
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
  'fde7c85a-2765-11ec-b8ea-dcf50579cf96',
  '10',
  'Ўзбек,Араб',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fde7c85a-2765-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"10","Description":"Ўзбек,Араб"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '3fcd3f96-16f2-11ec-b8e4-dcf50579cf96',
  '1',
  'Ўзбек',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3fcd3f96-16f2-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"1","Description":"Ўзбек"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '3fcd3f97-16f2-11ec-b8e4-dcf50579cf96',
  '2',
  'Рус',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3fcd3f97-16f2-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"2","Description":"Рус"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '0c9b3057-6891-11ec-bf97-e4029bed7faa',
  '5545',
  'O''zbek',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0c9b3057-6891-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"5545","Description":"O''zbek"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '2d94194a-5c29-11ec-bfd9-f8633fc0c19a',
  '5544',
  'English',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2d94194a-5c29-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"5544","Description":"English"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'b2aa7b96-297d-11ec-b8ea-dcf50579cf96',
  '12',
  'Араб',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b2aa7b96-297d-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"12","Description":"Араб"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '635c4c65-1c24-11ec-9bc9-f8633fc0c19a',
  '4',
  'Ўзбек, Рус',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"635c4c65-1c24-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"4","Description":"Ўзбек, Рус"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'f5745c5c-332c-11ec-bfd5-f8633fc0c197',
  '18',
  'O''zbek-Nemis',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f5745c5c-332c-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"18","Description":"O''zbek-Nemis"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '3af6e9ed-33db-11ec-bfd5-f8633fc0c197',
  '20',
  'Ўзбек-Турк',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3af6e9ed-33db-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"20","Description":"Ўзбек-Турк"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '3fcd3f98-16f2-11ec-b8e4-dcf50579cf96',
  '3',
  'Инглиз',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3fcd3f98-16f2-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"3","Description":"Инглиз"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'b8abaced-1c48-11ec-9bc9-f8633fc0c19a',
  '6',
  'Ўзбек, Инглиз',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8abaced-1c48-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"6","Description":"Ўзбек, Инглиз"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'ec35ba55-ab54-11ec-bfe2-f8633fc0c19a',
  '5555',
  'O''zbek Ingliz',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ec35ba55-ab54-11ec-bfe2-f8633fc0c19a","DeletionMark":"false","Code":"5555","Description":"O''zbek Ingliz"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '67818406-ab57-11ec-bfe2-f8633fc0c19a',
  '5557',
  'O''zbek Рус',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"67818406-ab57-11ec-bfe2-f8633fc0c19a","DeletionMark":"false","Code":"5557","Description":"O''zbek Рус"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'a0279ccb-9d2c-11ec-bfdf-f8633fc0c19a',
  '5553',
  'o''zbek ingliz',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a0279ccb-9d2c-11ec-bfdf-f8633fc0c19a","DeletionMark":"false","Code":"5553","Description":"o''zbek ingliz"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'b8abace9-1c48-11ec-9bc9-f8633fc0c19a',
  '5',
  'Uzb,Ing,Rus',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8abace9-1c48-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"5","Description":"Uzb,Ing,Rus"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'e455ae43-2cb9-11ec-b8ea-dcf50579cf96',
  '15',
  'Ўзбек хитой',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e455ae43-2cb9-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"15","Description":"Ўзбек хитой"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '86e82aec-7850-11ec-bf9a-e4029bed7faa',
  '5548',
  'Ўзбек.Араб',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"86e82aec-7850-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"5548","Description":"Ўзбек.Араб"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'd3bbf1ce-f205-11ec-bfef-10e7c6e34316',
  '5559',
  'Arab',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d3bbf1ce-f205-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"5559","Description":"Arab"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '0144ebc7-7ed2-11ed-8024-f8633fc0c19a',
  '5563',
  'O''zbek arab',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0144ebc7-7ed2-11ed-8024-f8633fc0c19a","DeletionMark":"false","Code":"5563","Description":"O''zbek arab"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'b2aa7b90-297d-11ec-b8ea-dcf50579cf96',
  '11',
  'Arab Turk',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b2aa7b90-297d-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"11","Description":"Arab Turk"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '94e1d3f8-80df-11ec-bf9b-e4029bed7faa',
  '5550',
  '(эски ўзбек ёзуви)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"94e1d3f8-80df-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"5550","Description":"(эски ўзбек ёзуви)"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'ebb0197f-29a7-11ec-b8ea-dcf50579cf96',
  '13',
  'Arab turk',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ebb0197f-29a7-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"13","Description":"Arab turk"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'b8abacf1-1c48-11ec-9bc9-f8633fc0c19a',
  '7',
  'Рус,Инглиз',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8abacf1-1c48-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"7","Description":"Рус,Инглиз"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '518769e2-80ea-11ec-bf9b-e4029bed7faa',
  '5551',
  'Рус,Араб',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"518769e2-80ea-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"5551","Description":"Рус,Араб"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '1b4b1d9b-791e-11ec-bf9b-e4029bed7faa',
  '5549',
  'ingliz,arab',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1b4b1d9b-791e-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"5549","Description":"ingliz,arab"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '5c640241-6937-11ec-bf97-e4029bed7faa',
  '5546',
  'Ўзбек инглиз рус араб',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5c640241-6937-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"5546","Description":"Ўзбек инглиз рус араб"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '2d2bc355-5a64-11ec-bfd9-f8633fc0c19a',
  '26',
  'Ўзбек инглиз корейс рус',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2d2bc355-5a64-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"26","Description":"Ўзбек инглиз корейс рус"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '2decdddc-4066-11f0-ab55-f8633fc0c19a',
  '5569',
  'O''zbek-arab',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2decdddc-4066-11f0-ab55-f8633fc0c19a","DeletionMark":"false","Code":"5569","Description":"O''zbek-arab"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '0b88cba2-33dc-11ec-bfd5-f8633fc0c197',
  '21',
  'Ўзбек Корейс',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0b88cba2-33dc-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"21","Description":"Ўзбек Корейс"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '9a564da2-32ff-11ec-bfd5-f8633fc0c197',
  '17',
  'Turkcha',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9a564da2-32ff-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"17","Description":"Turkcha"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'bc885f94-1c4f-11ec-80af-fe2af18ed11b',
  '8',
  'uzb.rus,eng.korea.turk.arab',
  TRUE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bc885f94-1c4f-11ec-80af-fe2af18ed11b","DeletionMark":"true","Code":"8","Description":"uzb.rus,eng.korea.turk.arab"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '174c8eeb-2a52-11ec-b8ea-dcf50579cf96',
  '14',
  'Fransuz O''zbek',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"174c8eeb-2a52-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"14","Description":"Fransuz O''zbek"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'd6317335-33e7-11ec-bfd5-f8633fc0c197',
  '22',
  'Рус,Француз',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d6317335-33e7-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"22","Description":"Рус,Француз"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'e844f00b-34dc-11ed-8003-f8633fc0c19a',
  '5562',
  'Араб Ўзбек',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e844f00b-34dc-11ed-8003-f8633fc0c19a","DeletionMark":"false","Code":"5562","Description":"Араб Ўзбек"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '12e90af0-75c2-11ec-bf97-e4029bed7faa',
  '5547',
  '15 Language',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"12e90af0-75c2-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"5547","Description":"15 Language"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'f95cea6a-33d8-11ec-bfd5-f8633fc0c197',
  '19',
  'Nemis-Uzbek',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f95cea6a-33d8-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"19","Description":"Nemis-Uzbek"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '477ab92a-3486-11ec-bfd5-f8633fc0c197',
  '23',
  'Ingliz, Arab, Fransuz, Rus',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"477ab92a-3486-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"23","Description":"Ingliz, Arab, Fransuz, Rus"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '890fa0f2-a1c4-11ec-bfe1-f8633fc0c19a',
  '5554',
  'Arab-tili',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"890fa0f2-a1c4-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"5554","Description":"Arab-tili"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '6c88067b-ae8a-11ec-bfe2-f8633fc0c19a',
  '5558',
  'Туркий',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6c88067b-ae8a-11ec-bfe2-f8633fc0c19a","DeletionMark":"false","Code":"5558","Description":"Туркий"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'e54d17f3-12f6-11ed-bff7-f8633fc0c19a',
  '5561',
  'O''zbek Turk',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e54d17f3-12f6-11ed-bff7-f8633fc0c19a","DeletionMark":"false","Code":"5561","Description":"O''zbek Turk"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'a4a5d238-30ab-11f0-ab40-f8633fc0c19a',
  '5567',
  'Ingliz-rus',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a4a5d238-30ab-11f0-ab40-f8633fc0c19a","DeletionMark":"false","Code":"5567","Description":"Ingliz-rus"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'a13d4754-233e-11ec-9bcd-f8633fc0c197',
  '9',
  'Рус,немец',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a13d4754-233e-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"9","Description":"Рус,немец"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'd864c432-3e9c-11f0-ab52-f8633fc0c197',
  '5568',
  'Turkiy',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d864c432-3e9c-11f0-ab52-f8633fc0c197","DeletionMark":"false","Code":"5568","Description":"Turkiy"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '52aec107-80f2-11ec-bf9b-e4029bed7faa',
  '5552',
  'Араб,Татар',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"52aec107-80f2-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"5552","Description":"Араб,Татар"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'a21a3e0a-f84c-11ec-bff1-10e7c6e34316',
  '5560',
  'nemis',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a21a3e0a-f84c-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"5560","Description":"nemis"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  '80c2aeaa-5a61-11ec-bfd9-f8633fc0c19a',
  '25',
  'Ўзбек Рус Инглиз Турк Корейс Япон Хитой',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"80c2aeaa-5a61-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"25","Description":"Ўзбек Рус Инглиз Турк Корейс Япон Хитой"}'::jsonb,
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

INSERT INTO public.stg_1c_tillar (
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
  'bb88f720-5a53-11ec-bfd9-f8633fc0c19a',
  '24',
  'Ўзбек инглиз рус турк',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bb88f720-5a53-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"24","Description":"Ўзбек инглиз рус турк"}'::jsonb,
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
