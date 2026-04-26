-- Auto-generated pure SQL (no XML blocks embedded).
-- Source: /Users/admin/Desktop/товар
-- CatalogObject: Модел
-- Target table: stg_1c_model
-- Blocks: 398

BEGIN;

CREATE TABLE IF NOT EXISTS public.stg_1c_model (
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
CREATE UNIQUE INDEX IF NOT EXISTS stg_1c_model_ref_uq ON public.stg_1c_model (ref);
CREATE INDEX IF NOT EXISTS stg_1c_model_code_idx ON public.stg_1c_model (code);

INSERT INTO public.stg_1c_model (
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
  '25f30db3-1aba-11ec-b8e6-dcf50579cf96',
  '31',
  '(А4, юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"25f30db3-1aba-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"31","Description":"(А4, юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '02802be7-7cf3-11ec-bfdc-f8633fc0c19a',
  '7927',
  '(А5, юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"02802be7-7cf3-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7927","Description":"(А5, юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'accd06ea-76a3-11ec-bfdb-f8633fc0c19a',
  '7906',
  '(А4, қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"accd06ea-76a3-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"7906","Description":"(А4, қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'df23911d-2bdb-11ec-b8ea-dcf50579cf96',
  '94',
  '(А7, қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"df23911d-2bdb-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"94","Description":"(А7, қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd3ed7752-7cf2-11ec-bfdc-f8633fc0c19a',
  '7926',
  '(A5,қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d3ed7752-7cf2-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7926","Description":"(A5,қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'da6e2c26-76a4-11ec-bfdb-f8633fc0c19a',
  '7910',
  '(А5, қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"da6e2c26-76a4-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"7910","Description":"(А5, қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b60a32d4-6b41-11ed-801c-f8633fc0c19a',
  '8024',
  '(А5 мягкий)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b60a32d4-6b41-11ed-801c-f8633fc0c19a","DeletionMark":"false","Code":"8024","Description":"(А5 мягкий)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '2f86e1ff-151c-11ec-b8e4-dcf50579cf96',
  '13',
  '(А5, yupqa)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f86e1ff-151c-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"13","Description":"(А5, yupqa)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '77730213-76a3-11ec-bfdb-f8633fc0c19a',
  '7904',
  '(А5, юпқа)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"77730213-76a3-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"7904","Description":"(А5, юпқа)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'efb765e1-76a3-11ec-bfdb-f8633fc0c19a',
  '7909',
  '(А4, yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"efb765e1-76a3-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"7909","Description":"(А4, yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '88a83f0f-6981-11ec-bfdb-f8633fc0c19a',
  '152',
  '(A5,yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"88a83f0f-6981-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"152","Description":"(A5,yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '88d5fa8e-b8d4-11ed-803f-f8633fc0c19a',
  '8046',
  'grammli',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"88d5fa8e-b8d4-11ed-803f-f8633fc0c19a","DeletionMark":"false","Code":"8046","Description":"grammli"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b821cf76-76a3-11ec-bfdb-f8633fc0c19a',
  '7907',
  '(А5, yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b821cf76-76a3-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"7907","Description":"(А5, yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '5ba492bc-76a3-11ec-bfdb-f8633fc0c19a',
  '7902',
  '(А5.5,qattiq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5ba492bc-76a3-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"7902","Description":"(А5.5,qattiq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '07bee9d1-81d8-11ec-bfdc-f8633fc0c19a',
  '7942',
  '12 xil',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"07bee9d1-81d8-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7942","Description":"12 xil"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '65bacf96-1c26-11ec-b8e6-dcf50579cf96',
  '49',
  '(А4.5, қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"65bacf96-1c26-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"49","Description":"(А4.5, қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'dbe3286d-1838-11ec-9bc9-f8633fc0c19a',
  '20',
  'А5 yumshoq (lotin)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dbe3286d-1838-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"20","Description":"А5 yumshoq (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8cef06d5-8318-11ec-bfdc-f8633fc0c19a',
  '7951',
  '(А6, qattiq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8cef06d5-8318-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7951","Description":"(А6, qattiq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ad636025-6982-11ec-bfdb-f8633fc0c19a',
  '154',
  '(A4, юпқа)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ad636025-6982-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"154","Description":"(A4, юпқа)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '65c41581-72a6-11ec-bf97-e4029bed7faa',
  '6704',
  '100ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"65c41581-72a6-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6704","Description":"100ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ff89c9d8-2291-11ec-b8ea-dcf50579cf96',
  '64',
  '(А4.5, qattiq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ff89c9d8-2291-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"64","Description":"(А4.5, qattiq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b839687f-7cf2-11ec-bfdc-f8633fc0c19a',
  '7925',
  '(А5, qattiq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b839687f-7cf2-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7925","Description":"(А5, qattiq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '955114fe-3a4f-11ed-8005-f8633fc0c19a',
  '8013',
  '5kg',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"955114fe-3a4f-11ed-8005-f8633fc0c19a","DeletionMark":"false","Code":"8013","Description":"5kg"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e5257c14-6d0b-11ec-bfdb-f8633fc0c19a',
  '161',
  'А4 yumshoq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e5257c14-6d0b-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"161","Description":"А4 yumshoq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '87c615d6-1de0-11ec-b8e6-dcf50579cf96',
  '55',
  'А5 юмшоқ (кирилл+лотин)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"87c615d6-1de0-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"55","Description":"А5 юмшоқ (кирилл+лотин)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b8192690-8299-11ec-bfdc-f8633fc0c19a',
  '7948',
  '(А5, узкий)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8192690-8299-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7948","Description":"(А5, узкий)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '51456c3b-76a3-11ec-bfdb-f8633fc0c19a',
  '7901',
  '(А4.5 yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"51456c3b-76a3-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"7901","Description":"(А4.5 yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b341bd56-2c1c-11ed-8353-acd1b82ff068',
  '8012',
  '(A4.5қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b341bd56-2c1c-11ed-8353-acd1b82ff068","DeletionMark":"false","Code":"8012","Description":"(A4.5қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'eae3e9a9-72a6-11ec-bf97-e4029bed7faa',
  '6705',
  '6ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"eae3e9a9-72a6-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6705","Description":"6ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '7b4dde4b-6981-11ec-bfdb-f8633fc0c19a',
  '151',
  '(A4.5 қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7b4dde4b-6981-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"151","Description":"(A4.5 қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ef646e1e-5327-11ec-bfd8-f8633fc0c19a',
  '137',
  '17/24',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ef646e1e-5327-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"137","Description":"17/24"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6499e09e-0111-11ed-bff4-10e7c6e34316',
  '8003',
  '15/20',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6499e09e-0111-11ed-bff4-10e7c6e34316","DeletionMark":"false","Code":"8003","Description":"15/20"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '3cc7b421-44bc-11ed-800b-f8633fc0c19a',
  '8016',
  '310x240',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3cc7b421-44bc-11ed-800b-f8633fc0c19a","DeletionMark":"false","Code":"8016","Description":"310x240"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '7b4a8d16-6a1b-11ec-bfdb-f8633fc0c19a',
  '156',
  '(А6, yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7b4a8d16-6a1b-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"156","Description":"(А6, yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c63aa61c-7f70-11ec-8260-8056f2eb3d96',
  '7938',
  '(А6, юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c63aa61c-7f70-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"7938","Description":"(А6, юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8cd8e5d8-19c7-11ec-b8e6-dcf50579cf96',
  '23',
  '(A6 мягкий)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8cd8e5d8-19c7-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"23","Description":"(A6 мягкий)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '32c3335b-1a9d-11ec-b8e6-dcf50579cf96',
  '30',
  '(A5 hard cover)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"32c3335b-1a9d-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"30","Description":"(A5 hard cover)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd7e1c64b-13c0-11ec-8288-5c93a2ad9868',
  '6',
  '(A5 soft cover)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d7e1c64b-13c0-11ec-8288-5c93a2ad9868","DeletionMark":"false","Code":"6","Description":"(A5 soft cover)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '0d2ed9e0-8285-11ec-bfdc-f8633fc0c19a',
  '7947',
  '(A1 юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0d2ed9e0-8285-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7947","Description":"(A1 юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'a2aff971-76a3-11ec-bfdb-f8633fc0c19a',
  '7905',
  '(А4.5 юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a2aff971-76a3-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"7905","Description":"(А4.5 юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c1f42443-76a3-11ec-bfdb-f8633fc0c19a',
  '7908',
  '(А6, қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c1f42443-76a3-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"7908","Description":"(А6, қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e6c8205d-1ad6-11ec-b8e6-dcf50579cf96',
  '39',
  'А5 yupqa (lotin)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e6c8205d-1ad6-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"39","Description":"А5 yupqa (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '3d79cb3d-a323-11ee-a9c4-10e7c6e34316',
  '8096',
  '(А5 твердый)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3d79cb3d-a323-11ee-a9c4-10e7c6e34316","DeletionMark":"false","Code":"8096","Description":"(А5 твердый)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '98119a18-75cd-11ec-bf97-e4029bed7faa',
  '7895',
  'МДФ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"98119a18-75cd-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7895","Description":"МДФ"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f2fcc52e-7082-11ec-bf97-e4029bed7faa',
  '6661',
  '110x65 см',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f2fcc52e-7082-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6661","Description":"110x65 см"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b7134a55-656d-11ed-801a-f8633fc0c19a',
  '8021',
  '100 sheets',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b7134a55-656d-11ed-801a-f8633fc0c19a","DeletionMark":"false","Code":"8021","Description":"100 sheets"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '79b0f5d9-81de-11ec-bfdc-f8633fc0c19a',
  '7944',
  '12pcs',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"79b0f5d9-81de-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7944","Description":"12pcs"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '59ccdcb0-3296-11ec-bfd5-f8633fc0c197',
  '98',
  '(А5, юмшоқ узкий)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"59ccdcb0-3296-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"98","Description":"(А5, юмшоқ узкий)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c4e409b4-df69-11ed-8056-f8633fc0c19a',
  '8058',
  'А6 yumshoq (uzkiy)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c4e409b4-df69-11ed-8056-f8633fc0c19a","DeletionMark":"false","Code":"8058","Description":"А6 yumshoq (uzkiy)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c34987c4-6bc7-11ec-bf97-e4029bed7faa',
  '160',
  '(A3, yupqa)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c34987c4-6bc7-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"160","Description":"(A3, yupqa)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '87c615d7-1de0-11ec-b8e6-dcf50579cf96',
  '56',
  '(А4, yupqa)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"87c615d7-1de0-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"56","Description":"(А4, yupqa)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'de1814dd-1c51-11ec-b8e6-dcf50579cf96',
  '50',
  '(А5.5, юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"de1814dd-1c51-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"50","Description":"(А5.5, юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e808db5f-b0ce-11ed-803d-f8633fc0c19a',
  '8043',
  '(граммли)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e808db5f-b0ce-11ed-803d-f8633fc0c19a","DeletionMark":"false","Code":"8043","Description":"(граммли)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c95a53cd-8284-11ec-bfdc-f8633fc0c19a',
  '7946',
  '(A1.yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c95a53cd-8284-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7946","Description":"(A1.yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ac543df5-13b5-11ec-8288-5c93a2ad9868',
  '3',
  '(А4, qattiq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ac543df5-13b5-11ec-8288-5c93a2ad9868","DeletionMark":"false","Code":"3","Description":"(А4, qattiq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '93b1f5cc-71fe-11ec-bf97-e4029bed7faa',
  '6697',
  '20х28',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"93b1f5cc-71fe-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6697","Description":"20х28"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b9133da5-8670-11ed-8026-f8633fc0c19a',
  '8032',
  '36 ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b9133da5-8670-11ed-8026-f8633fc0c19a","DeletionMark":"false","Code":"8032","Description":"36 ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'fba2b83c-8839-11ed-8028-f8633fc0c19a',
  '8033',
  '85 gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fba2b83c-8839-11ed-8028-f8633fc0c19a","DeletionMark":"false","Code":"8033","Description":"85 gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4cc1cc47-90c8-11ed-802d-f8633fc0c19a',
  '8039',
  '25/34 sm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4cc1cc47-90c8-11ed-802d-f8633fc0c19a","DeletionMark":"false","Code":"8039","Description":"25/34 sm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '01b6513e-2361-11ec-b8ea-dcf50579cf96',
  '67',
  'А6 юмшоқ (кирилл + лотин)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"01b6513e-2361-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"67","Description":"А6 юмшоқ (кирилл + лотин)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '2f86e20b-151c-11ec-b8e4-dcf50579cf96',
  '14',
  'А5 юпқа узкий',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f86e20b-151c-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"14","Description":"А5 юпқа узкий"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '32ce8780-237f-11ec-b8ea-dcf50579cf96',
  '69',
  '(А4, юпқа)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"32ce8780-237f-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"69","Description":"(А4, юпқа)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ce5ed0cf-13c3-11ec-b8e4-dcf50579cf96',
  '9',
  '(А5 твёрдый)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce5ed0cf-13c3-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"9","Description":"(А5 твёрдый)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b8bbf104-9970-11ed-8031-f8633fc0c19a',
  '8040',
  '(A5 hardcover)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8bbf104-9970-11ed-8031-f8633fc0c19a","DeletionMark":"false","Code":"8040","Description":"(A5 hardcover)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '93e43bdf-07e5-11ed-bff6-10e7c6e34316',
  '8006',
  '250ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"93e43bdf-07e5-11ed-bff6-10e7c6e34316","DeletionMark":"false","Code":"8006","Description":"250ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6dff66f9-1472-11ec-b8e4-dcf50579cf96',
  '10',
  'А4.5 қаттиқ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6dff66f9-1472-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"10","Description":"А4.5 қаттиқ"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'fe593fa7-ad5c-11ee-8b20-d8f3bc78ffb2',
  '8097',
  '(A5 qattiq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fe593fa7-ad5c-11ee-8b20-d8f3bc78ffb2","DeletionMark":"false","Code":"8097","Description":"(A5 qattiq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4f10f3e9-6deb-11ec-bf97-e4029bed7faa',
  '5544',
  '25/34',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4f10f3e9-6deb-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"5544","Description":"25/34"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'cf78b623-106d-11f0-ab0e-f8633fc0c19a',
  '8112',
  '(флексибл муқова)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cf78b623-106d-11f0-ab0e-f8633fc0c19a","DeletionMark":"false","Code":"8112","Description":"(флексибл муқова)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4c53c916-1b62-11ec-b8e6-dcf50579cf96',
  '42',
  'А5 қаттиқ (кирилл +лотин)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4c53c916-1b62-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"42","Description":"А5 қаттиқ (кирилл +лотин)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '07cd8122-1acb-11ec-b8e6-dcf50579cf96',
  '35',
  'А5 юмшоқ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"07cd8122-1acb-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"35","Description":"А5 юмшоқ"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'cff62962-71d3-11ec-bf97-e4029bed7faa',
  '6673',
  '100 мл',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cff62962-71d3-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6673","Description":"100 мл"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '875fd589-7761-11ec-bf9a-e4029bed7faa',
  '7912',
  '20/28',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"875fd589-7761-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"7912","Description":"20/28"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd9f8a410-6de4-11ec-bf97-e4029bed7faa',
  '204',
  '15/21',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d9f8a410-6de4-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"204","Description":"15/21"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ddae2f90-d5da-11ed-8050-f8633fc0c19a',
  '8051',
  '(A4 soft cover)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ddae2f90-d5da-11ed-8050-f8633fc0c19a","DeletionMark":"false","Code":"8051","Description":"(A4 soft cover)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '0bfb5a1a-d5fa-11ed-8050-f8633fc0c19a',
  '8052',
  'siyoh',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0bfb5a1a-d5fa-11ed-8050-f8633fc0c19a","DeletionMark":"false","Code":"8052","Description":"siyoh"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '81d3763c-dcd7-11ed-8052-f8633fc0c19a',
  '8057',
  '120ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"81d3763c-dcd7-11ed-8052-f8633fc0c19a","DeletionMark":"false","Code":"8057","Description":"120ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '478c4ab8-e32d-11ed-8058-f8633fc0c19a',
  '8061',
  '0.5 L',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"478c4ab8-e32d-11ed-8058-f8633fc0c19a","DeletionMark":"false","Code":"8061","Description":"0.5 L"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd0b729e0-e8c8-11ed-805a-f8633fc0c19a',
  '8063',
  '110x220 sm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d0b729e0-e8c8-11ed-805a-f8633fc0c19a","DeletionMark":"false","Code":"8063","Description":"110x220 sm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4919f403-ea7a-11ed-805c-f8633fc0c19a',
  '8068',
  '115x64',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4919f403-ea7a-11ed-805c-f8633fc0c19a","DeletionMark":"false","Code":"8068","Description":"115x64"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ce018729-5e6c-11ec-bfda-f8633fc0c19a',
  '142',
  'А5 қаттиқ (араб)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce018729-5e6c-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"142","Description":"А5 қаттиқ (араб)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ad763acd-f563-11ed-8060-f8633fc0c19a',
  '8077',
  '8х6',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ad763acd-f563-11ed-8060-f8633fc0c19a","DeletionMark":"false","Code":"8077","Description":"8х6"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c94b459c-50f4-11ec-bfd8-f8633fc0c19a',
  '136',
  '24x35',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c94b459c-50f4-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"136","Description":"24x35"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '9d18b889-72c4-11ec-bf97-e4029bed7faa',
  '6710',
  '5ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9d18b889-72c4-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6710","Description":"5ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '994b26fa-cec4-11ed-804d-f8633fc0c19a',
  '8050',
  '7ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"994b26fa-cec4-11ed-804d-f8633fc0c19a","DeletionMark":"false","Code":"8050","Description":"7ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '588d2883-ee32-11ec-bfed-10e7c6e34316',
  '8000',
  'faner',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"588d2883-ee32-11ec-bfed-10e7c6e34316","DeletionMark":"false","Code":"8000","Description":"faner"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '907e99c1-0d95-11ee-a957-f8633fc0c19a',
  '8081',
  '50x70',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"907e99c1-0d95-11ee-a957-f8633fc0c19a","DeletionMark":"false","Code":"8081","Description":"50x70"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ee3da190-0d96-11ee-a957-f8633fc0c19a',
  '8085',
  '90x90',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ee3da190-0d96-11ee-a957-f8633fc0c19a","DeletionMark":"false","Code":"8085","Description":"90x90"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '07cd8123-1acb-11ec-b8e6-dcf50579cf96',
  '36',
  'А5.5',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"07cd8123-1acb-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"36","Description":"А5.5"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '65fbd9a4-76a3-11ec-bfdb-f8633fc0c19a',
  '7903',
  '(А4,5 юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"65fbd9a4-76a3-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"7903","Description":"(А4,5 юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '24bc5ca6-79e5-11ec-bf9b-e4029bed7faa',
  '7919',
  'а4 (узкий)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"24bc5ca6-79e5-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7919","Description":"а4 (узкий)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'dc30d4c4-72bf-11ec-bf97-e4029bed7faa',
  '6709',
  '3ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dc30d4c4-72bf-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6709","Description":"3ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'a132c2a7-72aa-11ec-bf97-e4029bed7faa',
  '6706',
  '10ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a132c2a7-72aa-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6706","Description":"10ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '85362e4c-71f8-11ec-bf97-e4029bed7faa',
  '6688',
  '50 g',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"85362e4c-71f8-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6688","Description":"50 g"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'aee2445e-7f4a-11ec-8260-8056f2eb3d96',
  '7932',
  '60ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"aee2445e-7f4a-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"7932","Description":"60ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '65bacf94-1c26-11ec-b8e6-dcf50579cf96',
  '48',
  'А4 юмшоқ (кирилл)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"65bacf94-1c26-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"48","Description":"А4 юмшоқ (кирилл)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '07cd8127-1acb-11ec-b8e6-dcf50579cf96',
  '38',
  'А4 yumshoq (lotin)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"07cd8127-1acb-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"38","Description":"А4 yumshoq (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e7159064-71fb-11ec-bf97-e4029bed7faa',
  '6693',
  '50g+25g',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e7159064-71fb-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6693","Description":"50g+25g"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'adc3246c-6de2-11ec-bf97-e4029bed7faa',
  '163',
  '17x24 Асмо ул-ҳусна',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"adc3246c-6de2-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"163","Description":"17x24 Асмо ул-ҳусна"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8389130f-7083-11ec-bf97-e4029bed7faa',
  '6663',
  '120x70 см',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8389130f-7083-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6663","Description":"120x70 см"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd66ef80c-ecda-11ed-805c-f8633fc0c19a',
  '8071',
  '14х10',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d66ef80c-ecda-11ed-805c-f8633fc0c19a","DeletionMark":"false","Code":"8071","Description":"14х10"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6b710c66-75cc-11ec-bf97-e4029bed7faa',
  '7892',
  'ёғоч',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6b710c66-75cc-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7892","Description":"ёғоч"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6b0b29f0-21ce-11ec-b8ea-dcf50579cf96',
  '62',
  '(А4.5, yupqa)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6b0b29f0-21ce-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"62","Description":"(А4.5, yupqa)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '60645daf-6de7-11f0-ab98-10e7c6e34316',
  '8116',
  'B6 qattiq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"60645daf-6de7-11f0-ab98-10e7c6e34316","DeletionMark":"false","Code":"8116","Description":"B6 qattiq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '9084e07b-1b70-11ec-b8e6-dcf50579cf96',
  '43',
  'А5 (юпқа)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9084e07b-1b70-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"43","Description":"А5 (юпқа)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b8c1b08f-7387-11ec-bf97-e4029bed7faa',
  '7879',
  'mp3',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8c1b08f-7387-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7879","Description":"mp3"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '23b9d301-33cc-11ec-bfd5-f8633fc0c197',
  '100',
  '(А6, юпқа)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"23b9d301-33cc-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"100","Description":"(А6, юпқа)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ff89c9d4-2291-11ec-b8ea-dcf50579cf96',
  '63',
  'А4.5 yumshoq(lotin,krill)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ff89c9d4-2291-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"63","Description":"А4.5 yumshoq(lotin,krill)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c1ca0267-332e-11ec-bfd5-f8633fc0c197',
  '99',
  'А5 yumshoq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c1ca0267-332e-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"99","Description":"А5 yumshoq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e57208a1-17b4-11ec-9bc9-f8633fc0c19a',
  '18',
  'А5 qattiq (lotin)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e57208a1-17b4-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"18","Description":"А5 qattiq (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '32915da2-71e2-11ec-bf97-e4029bed7faa',
  '6678',
  '250 мл',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"32915da2-71e2-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6678","Description":"250 мл"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'af3f13d6-8278-11ec-bfdc-f8633fc0c19a',
  '7945',
  '(B5 yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"af3f13d6-8278-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7945","Description":"(B5 yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e52ca47a-1a9e-11ec-a467-b870f4ab971a',
  '34',
  'A3',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e52ca47a-1a9e-11ec-a467-b870f4ab971a","DeletionMark":"false","Code":"34","Description":"A3"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '346cfd42-8321-11ec-bfdc-f8633fc0c19a',
  '7955',
  '(Б6 қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"346cfd42-8321-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7955","Description":"(Б6 қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b9ae837b-ecda-11ed-805c-f8633fc0c19a',
  '8069',
  '10х7',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b9ae837b-ecda-11ed-805c-f8633fc0c19a","DeletionMark":"false","Code":"8069","Description":"10х7"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '84adbfdd-259e-11ec-b8ea-dcf50579cf96',
  '76',
  'А6.5 yumshoq (lotin+krill',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"84adbfdd-259e-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"76","Description":"А6.5 yumshoq (lotin+krill"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '63309b26-2cb0-11ec-bfcf-f8633fc0c19a',
  '95',
  'А5.5 (юмшоқ )',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"63309b26-2cb0-11ec-bfcf-f8633fc0c19a","DeletionMark":"false","Code":"95","Description":"А5.5 (юмшоқ )"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'becc8ae6-76a4-11ec-bf9a-e4029bed7faa',
  '7910',
  '25х34см',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"becc8ae6-76a4-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"7910","Description":"25х34см"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'de1814df-1c51-11ec-b8e6-dcf50579cf96',
  '51',
  'А5 юпқа (кирилл + лотин)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"de1814df-1c51-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"51","Description":"А5 юпқа (кирилл + лотин)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '584387fd-1a91-11ec-b8e6-dcf50579cf96',
  '29',
  'А4 қаттиқ (кирилл)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"584387fd-1a91-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"29","Description":"А4 қаттиқ (кирилл)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '114398b0-750a-11f0-aba2-10e7c6e34316',
  '8117',
  '(А4 мягкий)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"114398b0-750a-11f0-aba2-10e7c6e34316","DeletionMark":"false","Code":"8117","Description":"(А4 мягкий)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '163129d0-236d-11ec-b8ea-dcf50579cf96',
  '68',
  'А5 qattiq (lotin+krill)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"163129d0-236d-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"68","Description":"А5 qattiq (lotin+krill)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '15a785cf-6ae0-11ec-b9f5-d8f3bc78ffb2',
  '158',
  '(B6, юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"15a785cf-6ae0-11ec-b9f5-d8f3bc78ffb2","DeletionMark":"false","Code":"158","Description":"(B6, юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c51b7880-79ce-11ec-bf9b-e4029bed7faa',
  '7917',
  'yog''och',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c51b7880-79ce-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7917","Description":"yog''och"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '5aa4c659-7838-11f0-aba3-f8633fc0c196',
  '8118',
  'А5 (флексибл муқова)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5aa4c659-7838-11f0-aba3-f8633fc0c196","DeletionMark":"false","Code":"8118","Description":"А5 (флексибл муқова)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '10d985a4-7f37-11ec-8260-8056f2eb3d96',
  '7930',
  '30ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"10d985a4-7f37-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"7930","Description":"30ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '9629bb6a-72cb-11ec-bf97-e4029bed7faa',
  '6713',
  '25ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9629bb6a-72cb-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6713","Description":"25ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '012b8e2a-c38f-11ec-bfe6-f8633fc0c19a',
  '7980',
  '8pcs',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"012b8e2a-c38f-11ec-bfe6-f8633fc0c19a","DeletionMark":"false","Code":"7980","Description":"8pcs"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '150a890d-f0cb-11ed-805d-f8633fc0c19a',
  '8076',
  '2000 лик',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"150a890d-f0cb-11ed-805d-f8633fc0c19a","DeletionMark":"false","Code":"8076","Description":"2000 лик"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4b86df5c-745a-11ec-bf97-e4029bed7faa',
  '7888',
  'mp3 (DVD)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4b86df5c-745a-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7888","Description":"mp3 (DVD)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '7754c56d-ab76-11ec-bfe2-f8633fc0c19a',
  '7976',
  '(А5, uzkiy)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7754c56d-ab76-11ec-bfe2-f8633fc0c19a","DeletionMark":"false","Code":"7976","Description":"(А5, uzkiy)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c1b6bc61-831c-11ec-bfdc-f8633fc0c19a',
  '7953',
  '12=24',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c1b6bc61-831c-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7953","Description":"12=24"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '96cfef3d-8c7f-11f0-abbf-10e7c6e34316',
  '8119',
  '208 gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"96cfef3d-8c7f-11f0-abbf-10e7c6e34316","DeletionMark":"false","Code":"8119","Description":"208 gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e5720897-17b4-11ec-9bc9-f8633fc0c19a',
  '17',
  'А5 қаттиқ (кирилл)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e5720897-17b4-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"17","Description":"А5 қаттиқ (кирилл)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '32dbaee5-7130-11ed-801e-f8633fc0c19a',
  '8026',
  '(A2 yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"32dbaee5-7130-11ed-801e-f8633fc0c19a","DeletionMark":"false","Code":"8026","Description":"(A2 yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ff89c9db-2291-11ec-b8ea-dcf50579cf96',
  '66',
  '(А4.5, юпқа)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ff89c9db-2291-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"66","Description":"(А4.5, юпқа)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd79b3765-2da0-11ec-b8ea-dcf50579cf96',
  '96',
  'А4.5 qattiq (lotin krill)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d79b3765-2da0-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"96","Description":"А4.5 qattiq (lotin krill)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'fcb0ffc0-5200-11ee-a985-f8633fc0c19a',
  '8089',
  '(A4.5 hardcover)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fcb0ffc0-5200-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"8089","Description":"(A4.5 hardcover)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f9f2a520-1dd9-11ec-b8e6-dcf50579cf96',
  '54',
  'А4.5 юмшоқ (кирилл)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f9f2a520-1dd9-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"54","Description":"А4.5 юмшоқ (кирилл)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6e678d97-2407-11ec-b8ea-dcf50579cf96',
  '71',
  '(А5.5 yupqa)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6e678d97-2407-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"71","Description":"(А5.5 yupqa)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '5815fdbb-243d-11ec-b8ea-dcf50579cf96',
  '74',
  'А5 yupqa (lotin+krill)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5815fdbb-243d-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"74","Description":"А5 yupqa (lotin+krill)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd92e5dbd-1cf6-11ec-b8e6-dcf50579cf96',
  '53',
  'А5 yumshoq (lotin,kirill)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d92e5dbd-1cf6-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"53","Description":"А5 yumshoq (lotin,kirill)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e2ef0b8b-ecda-11ed-805c-f8633fc0c19a',
  '8072',
  '17х12',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e2ef0b8b-ecda-11ed-805c-f8633fc0c19a","DeletionMark":"false","Code":"8072","Description":"17х12"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '7e3d082e-2a59-11ef-a4c9-d8f3bc78ffb2',
  '8105',
  '(А5юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7e3d082e-2a59-11ef-a4c9-d8f3bc78ffb2","DeletionMark":"false","Code":"8105","Description":"(А5юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '5a8a0c52-340d-11ec-bfd5-f8633fc0c197',
  '103',
  '(А7, юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5a8a0c52-340d-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"103","Description":"(А7, юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '1f25d3d9-81c6-11ec-bfdc-f8633fc0c19a',
  '7940',
  '(12 цветов)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1f25d3d9-81c6-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7940","Description":"(12 цветов)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '690f02da-7082-11ec-bf97-e4029bed7faa',
  '6660',
  '110x70 см',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"690f02da-7082-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6660","Description":"110x70 см"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e0c438c6-ab54-11f0-abe6-10e7c6e34316',
  '8120',
  'A5 (fleksibil)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e0c438c6-ab54-11f0-abe6-10e7c6e34316","DeletionMark":"false","Code":"8120","Description":"A5 (fleksibil)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c3534d85-72a2-11ec-bf97-e4029bed7faa',
  '6701',
  '18 Шт',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c3534d85-72a2-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6701","Description":"18 Шт"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd5fb6b0b-76aa-11ec-bf9a-e4029bed7faa',
  '7911',
  '20х10 см (қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d5fb6b0b-76aa-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"7911","Description":"20х10 см (қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '29893355-71f7-11ec-bf97-e4029bed7faa',
  '6687',
  '125 ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"29893355-71f7-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6687","Description":"125 ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'cb9f69a0-4d39-11ec-b9f0-d8f3bc78ffb2',
  '132',
  'А5 қаттиқ (кирилл+араб)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cb9f69a0-4d39-11ec-b9f0-d8f3bc78ffb2","DeletionMark":"false","Code":"132","Description":"А5 қаттиқ (кирилл+араб)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '89809ae5-7df7-11ee-a9b0-f8633fc0c19a',
  '8093',
  'Yog''och',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"89809ae5-7df7-11ee-a9b0-f8633fc0c19a","DeletionMark":"false","Code":"8093","Description":"Yog''och"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '55b615fe-7431-11ec-bf97-e4029bed7faa',
  '7887',
  'DVD video',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"55b615fe-7431-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7887","Description":"DVD video"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '9dbb2201-7f6a-11ec-8260-8056f2eb3d96',
  '7937',
  '(А8, юмшоқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9dbb2201-7f6a-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"7937","Description":"(А8, юмшоқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '1b339bdf-72cb-11ec-bf97-e4029bed7faa',
  '6712',
  '20ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1b339bdf-72cb-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6712","Description":"20ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c5d04205-68a4-11ec-bf97-e4029bed7faa',
  '146',
  'А4.5 qattiq (lotin,arab)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c5d04205-68a4-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"146","Description":"А4.5 qattiq (lotin,arab)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '00e53168-f564-11ed-8060-f8633fc0c19a',
  '8078',
  '17х24',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"00e53168-f564-11ed-8060-f8633fc0c19a","DeletionMark":"false","Code":"8078","Description":"17х24"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd4009e19-26aa-11ec-b8ea-dcf50579cf96',
  '78',
  '(А5.5 қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d4009e19-26aa-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"78","Description":"(А5.5 қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b9aff3dd-28b2-11ec-b8ea-dcf50579cf96',
  '82',
  'A1 юмшоқ (кирилл)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b9aff3dd-28b2-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"82","Description":"A1 юмшоқ (кирилл)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'bfddbca4-2442-11ec-b8ea-dcf50579cf96',
  '75',
  'А4 юмшоқ (кирилл+лотин)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bfddbca4-2442-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"75","Description":"А4 юмшоқ (кирилл+лотин)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6dff6712-1472-11ec-b8e4-dcf50579cf96',
  '12',
  'А6.5',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6dff6712-1472-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"12","Description":"А6.5"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '98dc9e69-c581-11ee-a9ea-10e7c6e34316',
  '8099',
  'А5 твердый',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"98dc9e69-c581-11ee-a9ea-10e7c6e34316","DeletionMark":"false","Code":"8099","Description":"А5 твердый"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4d7c364c-cad4-11f0-80bd-f83dc676918f',
  '8121',
  '(A4.5 yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4d7c364c-cad4-11f0-80bd-f83dc676918f","DeletionMark":"false","Code":"8121","Description":"(A4.5 yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f5b539fc-cea4-11f0-ac22-10e7c6e34316',
  '8122',
  '35*50 sm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f5b539fc-cea4-11f0-ac22-10e7c6e34316","DeletionMark":"false","Code":"8122","Description":"35*50 sm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '9bd6d0b2-ceab-11f0-ac22-10e7c6e34316',
  '8124',
  '10 Gramlik',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9bd6d0b2-ceab-11f0-ac22-10e7c6e34316","DeletionMark":"false","Code":"8124","Description":"10 Gramlik"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '60c7025f-ceb0-11f0-ac22-10e7c6e34316',
  '8125',
  '250 ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"60c7025f-ceb0-11f0-ac22-10e7c6e34316","DeletionMark":"false","Code":"8125","Description":"250 ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '0ff7450c-a31a-11ee-a9c4-10e7c6e34316',
  '8095',
  '(А4 твердый)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0ff7450c-a31a-11ee-a9c4-10e7c6e34316","DeletionMark":"false","Code":"8095","Description":"(А4 твердый)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '374af679-e695-11ee-a9f5-10e7c6e34316',
  '8101',
  '120 gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"374af679-e695-11ee-a9f5-10e7c6e34316","DeletionMark":"false","Code":"8101","Description":"120 gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '68d42438-3492-11ec-bfd5-f8633fc0c197',
  '104',
  'А3 (қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"68d42438-3492-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"104","Description":"А3 (қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f14a97b2-2818-11ec-b8ea-dcf50579cf96',
  '80',
  'А4 қаттиқ (кирилл,араб)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f14a97b2-2818-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"80","Description":"А4 қаттиқ (кирилл,араб)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'edbe84f4-919a-11ee-a9bd-f8633fc0c19a',
  '8094',
  'ёнғоқ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"edbe84f4-919a-11ee-a9bd-f8633fc0c19a","DeletionMark":"false","Code":"8094","Description":"ёнғоқ"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '07cd8124-1acb-11ec-b8e6-dcf50579cf96',
  '37',
  'А5.5 yumshoq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"07cd8124-1acb-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"37","Description":"А5.5 yumshoq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c5f9aebd-5e6c-11ec-bfda-f8633fc0c19a',
  '141',
  'А5 қаттиқ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c5f9aebd-5e6c-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"141","Description":"А5 қаттиқ"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'fd2d54f6-ad1e-11ed-803b-f8633fc0c19a',
  '8041',
  '60 ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fd2d54f6-ad1e-11ed-803b-f8633fc0c19a","DeletionMark":"false","Code":"8041","Description":"60 ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6e983cca-ceaa-11f0-ac22-10e7c6e34316',
  '8123',
  '15 gramli',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6e983cca-ceaa-11f0-ac22-10e7c6e34316","DeletionMark":"false","Code":"8123","Description":"15 gramli"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f14a97ac-2818-11ec-b8ea-dcf50579cf96',
  '79',
  'А5 юмшоқ (араб,крилл,лот)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f14a97ac-2818-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"79","Description":"А5 юмшоқ (араб,крилл,лот)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'beb9c5ff-6577-11ed-801a-f8633fc0c19a',
  '8022',
  '5 xil rangli',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"beb9c5ff-6577-11ed-801a-f8633fc0c19a","DeletionMark":"false","Code":"8022","Description":"5 xil rangli"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ebb01969-29a7-11ec-b8ea-dcf50579cf96',
  '90',
  'А4.5 қаттиқ (араб)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ebb01969-29a7-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"90","Description":"А4.5 қаттиқ (араб)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '1841240a-d69d-11ed-8050-f8633fc0c19a',
  '8053',
  'МДФ_0,7',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1841240a-d69d-11ed-8050-f8633fc0c19a","DeletionMark":"false","Code":"8053","Description":"МДФ_0,7"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b3aab2e7-f0ca-11ed-805d-f8633fc0c19a',
  '8075',
  '1000 лик',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b3aab2e7-f0ca-11ed-805d-f8633fc0c19a","DeletionMark":"false","Code":"8075","Description":"1000 лик"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '7ff475d2-a2ab-11ec-bfe1-f8633fc0c19a',
  '7970',
  '80gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7ff475d2-a2ab-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"7970","Description":"80gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '913416ff-3c86-11ec-bfd7-f8633fc0c19a',
  '116',
  '(Квадрат)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"913416ff-3c86-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"116","Description":"(Квадрат)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '27225010-6ec9-11ec-bf97-e4029bed7faa',
  '6655',
  '17x24 (терисиз)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"27225010-6ec9-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6655","Description":"17x24 (терисиз)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '434a3f95-e88f-11f0-a78b-d8f3bc78ffb2',
  '8127',
  '55555',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"434a3f95-e88f-11f0-a78b-d8f3bc78ffb2","DeletionMark":"false","Code":"8127","Description":"55555"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6dff66fe-1472-11ec-b8e4-dcf50579cf96',
  '11',
  'А5 юпқа',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6dff66fe-1472-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"11","Description":"А5 юпқа"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8ab0288c-7084-11ec-bf97-e4029bed7faa',
  '6664',
  '125x65 см',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8ab0288c-7084-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6664","Description":"125x65 см"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '17c6d242-71dc-11ec-bf97-e4029bed7faa',
  '6675',
  '30 мл',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"17c6d242-71dc-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6675","Description":"30 мл"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '584387fc-1a91-11ec-b8e6-dcf50579cf96',
  '28',
  'А4 (қаттиқ)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"584387fc-1a91-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"28","Description":"А4 (қаттиқ)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'aacc6794-7087-11ec-bf97-e4029bed7faa',
  '6665',
  '90x55 sm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"aacc6794-7087-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6665","Description":"90x55 sm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f034cc61-710b-11ec-bf97-e4029bed7faa',
  '6668',
  '15х15 I 7',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f034cc61-710b-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6668","Description":"15х15 I 7"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f69e8490-710c-11ec-bf97-e4029bed7faa',
  '6669',
  '38х29',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f69e8490-710c-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6669","Description":"38х29"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e1313d25-71e0-11ec-bf97-e4029bed7faa',
  '6677',
  '1 LT',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e1313d25-71e0-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6677","Description":"1 LT"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '0b8cb376-71f7-11ec-bf97-e4029bed7faa',
  '6685',
  '28х36',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0b8cb376-71f7-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6685","Description":"28х36"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '26f08681-71d7-11ec-bf97-e4029bed7faa',
  '6674',
  '50 мл',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"26f08681-71d7-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6674","Description":"50 мл"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4c9f4b43-71fd-11ec-bf97-e4029bed7faa',
  '6695',
  '50g',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4c9f4b43-71fd-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6695","Description":"50g"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd15fff90-71fd-11ec-bf97-e4029bed7faa',
  '6696',
  '150g',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d15fff90-71fd-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6696","Description":"150g"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c8daad11-72d0-11ec-bf97-e4029bed7faa',
  '6714',
  '35ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c8daad11-72d0-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6714","Description":"35ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b0301eca-3a42-11ec-bfd6-f8633fc0c19a',
  '111',
  'А6 qattiq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b0301eca-3a42-11ec-bfd6-f8633fc0c19a","DeletionMark":"false","Code":"111","Description":"А6 qattiq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '37a70b3b-75cd-11ec-bf97-e4029bed7faa',
  '7894',
  'ДСП',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"37a70b3b-75cd-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7894","Description":"ДСП"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '93c0562a-f77d-11f0-ac70-10e7c6e34316',
  '8129',
  '60 мл',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"93c0562a-f77d-11f0-ac70-10e7c6e34316","DeletionMark":"false","Code":"8129","Description":"60 мл"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '52ddb5c1-3e41-11ec-bfd7-f8633fc0c19a',
  '118',
  '(Литр)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"52ddb5c1-3e41-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"118","Description":"(Литр)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '23d82a55-73ab-11ec-bf97-e4029bed7faa',
  '7880',
  '22 мм',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"23d82a55-73ab-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7880","Description":"22 мм"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '1892c9ef-74fb-11ec-bf97-e4029bed7faa',
  '7890',
  'qizil, ko''k',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1892c9ef-74fb-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7890","Description":"qizil, ko''k"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'a0183bc1-81d9-11ec-bfdc-f8633fc0c19a',
  '7943',
  '6 xil',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a0183bc1-81d9-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7943","Description":"6 xil"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '11d5a432-7088-11ec-bf97-e4029bed7faa',
  '6666',
  '25/34 см',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"11d5a432-7088-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6666","Description":"25/34 см"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f3811ca3-3b08-11ec-bfd7-f8633fc0c19a',
  '112',
  '(A8, yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f3811ca3-3b08-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"112","Description":"(A8, yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6a363bc7-75f2-11ec-bf9a-e4029bed7faa',
  '7898',
  '21х26см',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6a363bc7-75f2-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"7898","Description":"21х26см"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ea69f3c5-38be-11ec-bfd5-f8633fc0c197',
  '110',
  'А1',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ea69f3c5-38be-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"110","Description":"А1"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'efe13a43-544f-11ec-b9f1-d8f3bc78ffb2',
  '138',
  '(А6, yupqa)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"efe13a43-544f-11ec-b9f1-d8f3bc78ffb2","DeletionMark":"false","Code":"138","Description":"(А6, yupqa)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4d6667f0-71f9-11ec-bf97-e4029bed7faa',
  '6691',
  '24х30',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4d6667f0-71f9-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6691","Description":"24х30"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '468b2a7c-7c30-11ec-bf9b-e4029bed7faa',
  '7924',
  '10х20',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"468b2a7c-7c30-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7924","Description":"10х20"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '80c18d88-3bc4-11ec-bfd7-f8633fc0c19a',
  '115',
  'А5 qattiq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"80c18d88-3bc4-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"115","Description":"А5 qattiq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'a6b8aa72-0d6d-11f1-ac91-10e7c6e34316',
  '8130',
  '(Gloria Mato)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a6b8aa72-0d6d-11f1-ac91-10e7c6e34316","DeletionMark":"false","Code":"8130","Description":"(Gloria Mato)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'fd44f686-0d6d-11f1-ac91-10e7c6e34316',
  '8131',
  '(Turkiya Bamaza Mato)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fd44f686-0d6d-11f1-ac91-10e7c6e34316","DeletionMark":"false","Code":"8131","Description":"(Turkiya Bamaza Mato)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '5d24eb63-0d6e-11f1-ac91-10e7c6e34316',
  '8132',
  '(Cho''ziluvchan XitoyMato)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5d24eb63-0d6e-11f1-ac91-10e7c6e34316","DeletionMark":"false","Code":"8132","Description":"(Cho''ziluvchan XitoyMato)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '37738b0a-0d6f-11f1-ac91-10e7c6e34316',
  '8133',
  '(Milliy Mato)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"37738b0a-0d6f-11f1-ac91-10e7c6e34316","DeletionMark":"false","Code":"8133","Description":"(Milliy Mato)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '2fad8141-625a-11ec-bfda-f8633fc0c19a',
  '143',
  'А5 (упаковка)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2fad8141-625a-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"143","Description":"А5 (упаковка)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'a33e7d80-1767-11ec-b8e4-dcf50579cf96',
  '16',
  '(A6 твёрдый)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a33e7d80-1767-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"16","Description":"(A6 твёрдый)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4c53c914-1b62-11ec-b8e6-dcf50579cf96',
  '40',
  'А6 yumshoq (lotin)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4c53c914-1b62-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"40","Description":"А6 yumshoq (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4266b174-46ad-11ec-bfd8-f8633fc0c19a',
  '129',
  'А4.5 qattiq (arab turk)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4266b174-46ad-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"129","Description":"А4.5 qattiq (arab turk)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '50e85e00-7576-11ee-a9aa-f8633fc0c19a',
  '8092',
  '100gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"50e85e00-7576-11ee-a9aa-f8633fc0c19a","DeletionMark":"false","Code":"8092","Description":"100gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'dea9cc2f-5210-11ee-a985-f8633fc0c19a',
  '8091',
  '(A6 soft cover)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dea9cc2f-5210-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"8091","Description":"(A6 soft cover)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'fbe94237-6e43-11ec-b9f6-d8f3bc78ffb2',
  '5546',
  '57x27',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fbe94237-6e43-11ec-b9f6-d8f3bc78ffb2","DeletionMark":"false","Code":"5546","Description":"57x27"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '039d6526-72a6-11ec-bf97-e4029bed7faa',
  '6703',
  '3gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"039d6526-72a6-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6703","Description":"3gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4cc7e35e-71fb-11ec-bf97-e4029bed7faa',
  '6692',
  '90+45 g',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4cc7e35e-71fb-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6692","Description":"90+45 g"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd92e5dbc-1cf6-11ec-b8e6-dcf50579cf96',
  '52',
  'А5 yumshoq (lotin,крилл)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d92e5dbc-1cf6-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"52","Description":"А5 yumshoq (lotin,крилл)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '05217d85-3727-11ec-b9eb-d8f3bc78ffb2',
  '108',
  'А4 Қаттиқ (крил))',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"05217d85-3727-11ec-b9eb-d8f3bc78ffb2","DeletionMark":"false","Code":"108","Description":"А4 Қаттиқ (крил))"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c50ea52f-3d22-11ec-bfd7-f8633fc0c19a',
  '117',
  '(гармошка)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c50ea52f-3d22-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"117","Description":"(гармошка)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '003ed233-1926-11ec-b8e6-dcf50579cf96',
  '21',
  'А4 қаттиқ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"003ed233-1926-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"21","Description":"А4 қаттиқ"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '76fb469a-4441-11ec-bfd7-f8633fc0c19a',
  '124',
  'А6 юмшоқ (юпқа)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"76fb469a-4441-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"124","Description":"А6 юмшоқ (юпқа)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b9aff3da-28b2-11ec-b8ea-dcf50579cf96',
  '81',
  'A1 yumshoq (lotin)',
  TRUE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b9aff3da-28b2-11ec-b8ea-dcf50579cf96","DeletionMark":"true","Code":"81","Description":"A1 yumshoq (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f78d767d-836f-11ec-bfdc-f8633fc0c19a',
  '7958',
  '(A5,yumşaq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f78d767d-836f-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7958","Description":"(A5,yumşaq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6f16e48c-913a-11ec-bfde-f8633fc0c19a',
  '7962',
  '36 gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6f16e48c-913a-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"7962","Description":"36 gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '5d0f0535-9ed7-11ec-bfe1-f8633fc0c19a',
  '7968',
  '18x25',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5d0f0535-9ed7-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"7968","Description":"18x25"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c1976e1c-a0fd-11ec-bfe1-f8633fc0c19a',
  '7969',
  'МДФ_0.5',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c1976e1c-a0fd-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"7969","Description":"МДФ_0.5"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '40a4c29b-71f5-11ec-bf97-e4029bed7faa',
  '6683',
  '300 Шт',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"40a4c29b-71f5-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6683","Description":"300 Шт"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'bf06a55c-a396-11ec-bfe1-f8633fc0c19a',
  '7971',
  '3pcs',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bf06a55c-a396-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"7971","Description":"3pcs"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c73fa1d3-ecda-11ed-805c-f8633fc0c19a',
  '8070',
  '12х8',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c73fa1d3-ecda-11ed-805c-f8633fc0c19a","DeletionMark":"false","Code":"8070","Description":"12х8"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6dff2ba2-73ab-11ec-bf97-e4029bed7faa',
  '7881',
  '29mm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6dff2ba2-73ab-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7881","Description":"29mm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '57cd6825-6981-11ec-bfdb-f8633fc0c19a',
  '150',
  '(A7, yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"57cd6825-6981-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"150","Description":"(A7, yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'db431163-6ed7-11ec-bf97-e4029bed7faa',
  '2200',
  '17x24 (Тери)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"db431163-6ed7-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"2200","Description":"17x24 (Тери)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '15647c4c-946b-11ec-bfde-f8633fc0c19a',
  '7966',
  '120gr + 50gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"15647c4c-946b-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"7966","Description":"120gr + 50gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '810d15c8-1663-11ed-bff8-f8633fc0c19a',
  '8008',
  '25gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"810d15c8-1663-11ed-bff8-f8633fc0c19a","DeletionMark":"false","Code":"8008","Description":"25gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '0315d905-243b-11ec-b8ea-dcf50579cf96',
  '72',
  'А4.5 yupqa (lotin+krill)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0315d905-243b-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"72","Description":"А4.5 yupqa (lotin+krill)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b9c7587a-44b6-11ed-800b-f8633fc0c19a',
  '8014',
  '8gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b9c7587a-44b6-11ed-800b-f8633fc0c19a","DeletionMark":"false","Code":"8014","Description":"8gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '60adfae3-8351-11ec-bfdc-f8633fc0c19a',
  '7957',
  '35gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"60adfae3-8351-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7957","Description":"35gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ec80754b-f627-11ed-8060-f8633fc0c19a',
  '8079',
  '19х27 (Тери)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ec80754b-f627-11ed-8060-f8633fc0c19a","DeletionMark":"false","Code":"8079","Description":"19х27 (Тери)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f7925d44-7031-11ef-aa56-f8633fc0c19a',
  '8106',
  'Karton',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f7925d44-7031-11ef-aa56-f8633fc0c19a","DeletionMark":"false","Code":"8106","Description":"Karton"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4c4e2884-9ed3-11ec-bfe1-f8633fc0c19a',
  '7967',
  '20x30',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4c4e2884-9ed3-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"7967","Description":"20x30"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '7ce7abf2-4602-11ed-800b-f8633fc0c19a',
  '8018',
  '26х30',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7ce7abf2-4602-11ed-800b-f8633fc0c19a","DeletionMark":"false","Code":"8018","Description":"26х30"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8f5dae5f-e5fc-11ef-aadc-f8633fc0c19a',
  '8109',
  '35x50sm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8f5dae5f-e5fc-11ef-aadc-f8633fc0c19a","DeletionMark":"false","Code":"8109","Description":"35x50sm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd7e1c64a-13c0-11ec-8288-5c93a2ad9868',
  '5',
  'А5',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d7e1c64a-13c0-11ec-8288-5c93a2ad9868","DeletionMark":"false","Code":"5","Description":"А5"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '00db1d75-6d0e-11ec-bfdb-f8633fc0c19a',
  '162',
  'А4.5 yumshoq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"00db1d75-6d0e-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"162","Description":"А4.5 yumshoq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b6112093-887f-11ef-aa6e-f8633fc0c19a',
  '8107',
  '14/20',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b6112093-887f-11ef-aa6e-f8633fc0c19a","DeletionMark":"false","Code":"8107","Description":"14/20"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'a8315b87-72d1-11ec-bf97-e4029bed7faa',
  '6715',
  '12ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a8315b87-72d1-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6715","Description":"12ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '7671912f-1755-11ef-aa20-10e7c6e34316',
  '8102',
  'faton',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7671912f-1755-11ef-aa20-10e7c6e34316","DeletionMark":"false","Code":"8102","Description":"faton"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ce2f8770-6fb0-11ec-bf97-e4029bed7faa',
  '6659',
  'Упаковка',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce2f8770-6fb0-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6659","Description":"Упаковка"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'af07f68f-745c-11ed-8020-f8633fc0c19a',
  '8027',
  '(6 цветов)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"af07f68f-745c-11ed-8020-f8633fc0c19a","DeletionMark":"false","Code":"8027","Description":"(6 цветов)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c22a1cb8-71e2-11ec-bf97-e4029bed7faa',
  '6679',
  '240 gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c22a1cb8-71e2-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6679","Description":"240 gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '889ee2fa-0183-11f0-aafd-f8633fc0c19a',
  '8110',
  '15 ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"889ee2fa-0183-11f0-aafd-f8633fc0c19a","DeletionMark":"false","Code":"8110","Description":"15 ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '07388980-5201-11ee-a985-f8633fc0c19a',
  '8090',
  '(A4.5 soft cover)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"07388980-5201-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"8090","Description":"(A4.5 soft cover)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '2430105b-6bbd-11ed-801d-f8633fc0c19a',
  '8025',
  'МДФ_4',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2430105b-6bbd-11ed-801d-f8633fc0c19a","DeletionMark":"false","Code":"8025","Description":"МДФ_4"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6600c5f7-6b3f-11ed-801c-f8633fc0c19a',
  '8023',
  '(А5 крепки)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6600c5f7-6b3f-11ed-801c-f8633fc0c19a","DeletionMark":"false","Code":"8023","Description":"(А5 крепки)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '9901d91f-75cf-11ec-bf97-e4029bed7faa',
  '7896',
  'фанер',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9901d91f-75cf-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7896","Description":"фанер"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '2e52727b-1b53-11f0-ab21-f8633fc0c19a',
  '8114',
  '10 ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2e52727b-1b53-11f0-ab21-f8633fc0c19a","DeletionMark":"false","Code":"8114","Description":"10 ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6b77f46e-7d24-11ec-bf9b-e4029bed7faa',
  '7928',
  '120 Шт',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6b77f46e-7d24-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7928","Description":"120 Шт"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '185e7c58-44ba-11ed-800b-f8633fc0c19a',
  '8015',
  '27.5x26',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"185e7c58-44ba-11ed-800b-f8633fc0c19a","DeletionMark":"false","Code":"8015","Description":"27.5x26"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '17eac8ed-829d-11ec-bfdc-f8633fc0c19a',
  '7950',
  '15gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"17eac8ed-829d-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7950","Description":"15gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '523e8a29-d58d-11ec-bfe8-f8633fc0c19a',
  '7987',
  '100pcs',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"523e8a29-d58d-11ec-bfe8-f8633fc0c19a","DeletionMark":"false","Code":"7987","Description":"100pcs"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '26ae4975-4602-11ed-800b-f8633fc0c19a',
  '8017',
  '28х23',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"26ae4975-4602-11ed-800b-f8633fc0c19a","DeletionMark":"false","Code":"8017","Description":"28х23"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '9a178208-75f3-11ec-bf9a-e4029bed7faa',
  '7900',
  '500гр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9a178208-75f3-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"7900","Description":"500гр"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '068af2c7-75f3-11ec-bf9a-e4029bed7faa',
  '7899',
  '250гр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"068af2c7-75f3-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"7899","Description":"250гр"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '70638494-d136-11ec-bfe7-f8633fc0c19a',
  '7983',
  '99 талик',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"70638494-d136-11ec-bfe7-f8633fc0c19a","DeletionMark":"false","Code":"7983","Description":"99 талик"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '539a34a0-72ab-11ec-bf97-e4029bed7faa',
  '6707',
  '33 талик',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"539a34a0-72ab-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6707","Description":"33 талик"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'a9d85608-d5d0-11ec-bfe8-f8633fc0c19a',
  '7991',
  'ko''k',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a9d85608-d5d0-11ec-bfe8-f8633fc0c19a","DeletionMark":"false","Code":"7991","Description":"ko''k"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c790e5db-6569-11ed-801a-f8633fc0c19a',
  '8020',
  '0.5 mm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c790e5db-6569-11ed-801a-f8633fc0c19a","DeletionMark":"false","Code":"8020","Description":"0.5 mm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '48c18137-a41a-11ec-bfe1-f8633fc0c19a',
  '7975',
  'qizil, ko''k,qora',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"48c18137-a41a-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"7975","Description":"qizil, ko''k,qora"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '34e021c0-59a1-11ec-bfd9-f8633fc0c19a',
  '140',
  '(A5.5, yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"34e021c0-59a1-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"140","Description":"(A5.5, yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f1927152-42ec-11ec-bfd7-f8633fc0c19a',
  '119',
  'А3.5 юмшоқ (араб)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f1927152-42ec-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"119","Description":"А3.5 юмшоқ (араб)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b43280d3-793d-11ed-8022-f8633fc0c19a',
  '8028',
  '60х200',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b43280d3-793d-11ed-8022-f8633fc0c19a","DeletionMark":"false","Code":"8028","Description":"60х200"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f5fb028f-79d0-11ed-8022-f8633fc0c19a',
  '8030',
  '140 sheets',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f5fb028f-79d0-11ed-8022-f8633fc0c19a","DeletionMark":"false","Code":"8030","Description":"140 sheets"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '25f30db6-1aba-11ec-b8e6-dcf50579cf96',
  '33',
  'А6 қаттиқ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"25f30db6-1aba-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"33","Description":"А6 қаттиқ"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '9c5d903a-8841-11ed-8028-f8633fc0c19a',
  '8036',
  '110x155 sm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9c5d903a-8841-11ed-8028-f8633fc0c19a","DeletionMark":"false","Code":"8036","Description":"110x155 sm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8675e9f2-8841-11ed-8028-f8633fc0c19a',
  '8035',
  '75x155 sm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8675e9f2-8841-11ed-8028-f8633fc0c19a","DeletionMark":"false","Code":"8035","Description":"75x155 sm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'dc330b3f-8fdf-11ed-802d-f8633fc0c19a',
  '8037',
  '42 sticks',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dc330b3f-8fdf-11ed-802d-f8633fc0c19a","DeletionMark":"false","Code":"8037","Description":"42 sticks"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '68325d6e-71f3-11ec-bf97-e4029bed7faa',
  '6681',
  '100 гр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"68325d6e-71f3-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6681","Description":"100 гр"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4e4b9b09-81d2-11ec-bfdc-f8633fc0c19a',
  '7941',
  '(dona)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4e4b9b09-81d2-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7941","Description":"(dona)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '7440fef6-e8f1-11ed-805a-f8633fc0c19a',
  '8065',
  '90 x 60',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7440fef6-e8f1-11ed-805a-f8633fc0c19a","DeletionMark":"false","Code":"8065","Description":"90 x 60"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '219f8f0d-ad24-11ed-803b-f8633fc0c19a',
  '8042',
  '45x25',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"219f8f0d-ad24-11ed-803b-f8633fc0c19a","DeletionMark":"false","Code":"8042","Description":"45x25"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '098c5915-b44c-11ed-803e-f8633fc0c19a',
  '8044',
  '27х27',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"098c5915-b44c-11ed-803e-f8633fc0c19a","DeletionMark":"false","Code":"8044","Description":"27х27"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c05f566a-bca4-11ed-8041-f8633fc0c19a',
  '8049',
  'Тўртбурчак',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c05f566a-bca4-11ed-8041-f8633fc0c19a","DeletionMark":"false","Code":"8049","Description":"Тўртбурчак"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6cbcc0b7-d765-11ed-8050-f8633fc0c19a',
  '8055',
  '19mm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6cbcc0b7-d765-11ed-8050-f8633fc0c19a","DeletionMark":"false","Code":"8055","Description":"19mm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '54ae0903-d766-11ed-8050-f8633fc0c19a',
  '8056',
  '25mm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"54ae0903-d766-11ed-8050-f8633fc0c19a","DeletionMark":"false","Code":"8056","Description":"25mm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '88962cf1-721a-11ec-bf97-e4029bed7faa',
  '6700',
  '130gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"88962cf1-721a-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6700","Description":"130gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'edc38dd5-e671-11ed-8059-f8633fc0c19a',
  '8062',
  '110 gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"edc38dd5-e671-11ed-8059-f8633fc0c19a","DeletionMark":"false","Code":"8062","Description":"110 gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '17bc919c-e8f1-11ed-805a-f8633fc0c19a',
  '8064',
  '100 x 70',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"17bc919c-e8f1-11ed-805a-f8633fc0c19a","DeletionMark":"false","Code":"8064","Description":"100 x 70"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '0181e7c9-e99a-11ed-805c-f8633fc0c19a',
  '8066',
  '200 гр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0181e7c9-e99a-11ed-805c-f8633fc0c19a","DeletionMark":"false","Code":"8066","Description":"200 гр"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8280eb72-e99b-11ed-805c-f8633fc0c19a',
  '8067',
  '400 ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8280eb72-e99b-11ed-805c-f8633fc0c19a","DeletionMark":"false","Code":"8067","Description":"400 ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '1276707a-d368-11ec-bfe7-f8633fc0c19a',
  '7984',
  '35/50см',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1276707a-d368-11ec-bfe7-f8633fc0c19a","DeletionMark":"false","Code":"7984","Description":"35/50см"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '73e91d77-f000-11ed-805d-f8633fc0c19a',
  '8074',
  '10х10',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"73e91d77-f000-11ed-805d-f8633fc0c19a","DeletionMark":"false","Code":"8074","Description":"10х10"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ea20245c-ecda-11ed-805c-f8633fc0c19a',
  '8073',
  '20х14',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ea20245c-ecda-11ed-805c-f8633fc0c19a","DeletionMark":"false","Code":"8073","Description":"20х14"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'cfe64fe3-0d95-11ee-a957-f8633fc0c19a',
  '8082',
  '60x90',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cfe64fe3-0d95-11ee-a957-f8633fc0c19a","DeletionMark":"false","Code":"8082","Description":"60x90"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'fb9db527-01c5-11ee-8069-f8633fc0c19a',
  '8080',
  '12/17',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fb9db527-01c5-11ee-8069-f8633fc0c19a","DeletionMark":"false","Code":"8080","Description":"12/17"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd49465ce-0d96-11ee-a957-f8633fc0c19a',
  '8084',
  '60x60',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d49465ce-0d96-11ee-a957-f8633fc0c19a","DeletionMark":"false","Code":"8084","Description":"60x60"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '0f896f65-0d96-11ee-a957-f8633fc0c19a',
  '8083',
  '90x60',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0f896f65-0d96-11ee-a957-f8633fc0c19a","DeletionMark":"false","Code":"8083","Description":"90x60"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '2a33aca9-72d4-11ec-bf97-e4029bed7faa',
  '6716',
  '50ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2a33aca9-72d4-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6716","Description":"50ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e2b57eb1-7f38-11ec-8260-8056f2eb3d96',
  '7931',
  '200ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e2b57eb1-7f38-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"7931","Description":"200ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '52b6e550-7911-11ec-bf9b-e4029bed7faa',
  '7913',
  '8ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"52b6e550-7911-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7913","Description":"8ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'efcd80f8-7f5f-11ec-8260-8056f2eb3d96',
  '7934',
  '55ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"efcd80f8-7f5f-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"7934","Description":"55ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '614ece0f-7f60-11ec-8260-8056f2eb3d96',
  '7935',
  '22ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"614ece0f-7f60-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"7935","Description":"22ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'cc0f6ba5-7f62-11ec-8260-8056f2eb3d96',
  '7936',
  '40ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cc0f6ba5-7f62-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"7936","Description":"40ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8f846812-79d9-11ec-bf9b-e4029bed7faa',
  '7918',
  '1 метр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8f846812-79d9-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7918","Description":"1 метр"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e5fcde88-829c-11ec-bfdc-f8633fc0c19a',
  '7949',
  '23gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e5fcde88-829c-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7949","Description":"23gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '43a0aacc-33dc-11ec-bfd5-f8633fc0c197',
  '101',
  'А6 юмшоқ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"43a0aacc-33dc-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"101","Description":"А6 юмшоқ"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd339601b-1e07-11ec-b8e6-dcf50579cf96',
  '57',
  'А6.5 yumshoq (lotin)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d339601b-1e07-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"57","Description":"А6.5 yumshoq (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f713975a-1839-11ec-b8e5-dcf50579cf96',
  '19',
  'А4.5 юмшоқ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f713975a-1839-11ec-b8e5-dcf50579cf96","DeletionMark":"false","Code":"19","Description":"А4.5 юмшоқ"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '5188e682-21b3-11ec-b8ea-dcf50579cf96',
  '61',
  'А4 юмшоқ крилл',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5188e682-21b3-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"61","Description":"А4 юмшоқ крилл"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '0315d906-243b-11ec-b8ea-dcf50579cf96',
  '73',
  'А4 yupqa (lotin+krill)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0315d906-243b-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"73","Description":"А4 yupqa (lotin+krill)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b409d7d6-2f34-11ec-bfd5-f8633fc0c197',
  '97',
  'А6 qattiq (lotin)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b409d7d6-2f34-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"97","Description":"А6 qattiq (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'fb2f0ab2-128a-11ee-a95b-f8633fc0c19a',
  '8086',
  '(16 цветов)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fb2f0ab2-128a-11ee-a95b-f8633fc0c19a","DeletionMark":"false","Code":"8086","Description":"(16 цветов)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '375d2df6-464f-11ee-a97c-f8633fc0c19a',
  '8088',
  '120 ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"375d2df6-464f-11ee-a97c-f8633fc0c19a","DeletionMark":"false","Code":"8088","Description":"120 ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '67ce0b71-6952-11ec-bfdb-f8633fc0c19a',
  '148',
  'А4.5 қаттиқ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"67ce0b71-6952-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"148","Description":"А4.5 қаттиқ"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8cd8e5da-19c7-11ec-b8e6-dcf50579cf96',
  '25',
  'A5 lotin qattiq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8cd8e5da-19c7-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"25","Description":"A5 lotin qattiq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'bf31dd95-792f-11ec-bf9b-e4029bed7faa',
  '7916',
  '10gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bf31dd95-792f-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7916","Description":"10gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4427f58d-1e91-11ef-aa23-10e7c6e34316',
  '8103',
  '(А5.5 қаттиқ) переплётли',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4427f58d-1e91-11ef-aa23-10e7c6e34316","DeletionMark":"false","Code":"8103","Description":"(А5.5 қаттиқ) переплётли"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '3eb2a405-bdd2-11ee-a9e2-10e7c6e34316',
  '8098',
  'акрил',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3eb2a405-bdd2-11ee-a9e2-10e7c6e34316","DeletionMark":"false","Code":"8098","Description":"акрил"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '32dbc24e-e3b6-11ec-bfe9-f8633fc0c19a',
  '7995',
  '(A6 hardcover)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"32dbc24e-e3b6-11ec-bfe9-f8633fc0c19a","DeletionMark":"false","Code":"7995","Description":"(A6 hardcover)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '4cf8071e-4b9c-11ec-b9ee-d8f3bc78ffb1',
  '130',
  'A6 uzkiy',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4cf8071e-4b9c-11ec-b9ee-d8f3bc78ffb1","DeletionMark":"false","Code":"130","Description":"A6 uzkiy"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c770172b-e5fb-11ef-aadc-f8633fc0c19a',
  '8108',
  '50x70sm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c770172b-e5fb-11ef-aadc-f8633fc0c19a","DeletionMark":"false","Code":"8108","Description":"50x70sm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '23cce9a4-9240-11ec-bfde-f8633fc0c19a',
  '7963',
  '50 capsules',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"23cce9a4-9240-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"7963","Description":"50 capsules"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f58002bb-0ec9-11f0-ab0d-f8633fc0c19a',
  '8111',
  '12 gr( x10)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f58002bb-0ec9-11f0-ab0d-f8633fc0c19a","DeletionMark":"false","Code":"8111","Description":"12 gr( x10)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '06664c03-7201-11ec-bf97-e4029bed7faa',
  '6698',
  '190g',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"06664c03-7201-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6698","Description":"190g"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '2a86d058-2107-11f0-ab28-f8633fc0c19a',
  '8115',
  '47х97',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2a86d058-2107-11f0-ab28-f8633fc0c19a","DeletionMark":"false","Code":"8115","Description":"47х97"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '800c6ba4-73ac-11ec-bf97-e4029bed7faa',
  '7884',
  '10pcs',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"800c6ba4-73ac-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7884","Description":"10pcs"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6fda841b-16e6-11ec-9bc8-f8633fc0c19a',
  '15',
  'А5 юмшоқ (лотин)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6fda841b-16e6-11ec-9bc8-f8633fc0c19a","DeletionMark":"false","Code":"15","Description":"А5 юмшоқ (лотин)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '25f30db4-1aba-11ec-b8e6-dcf50579cf96',
  '32',
  'А4 qattiq (lotin)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"25f30db4-1aba-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"32","Description":"А4 qattiq (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'e0dfc0d1-4470-11ec-bfd7-f8633fc0c19a',
  '127',
  'A6 yupqa (lotin)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e0dfc0d1-4470-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"127","Description":"A6 yupqa (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '59238e5c-bfdb-11ec-bfe5-f8633fc0c19a',
  '7979',
  '20гр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"59238e5c-bfdb-11ec-bfe5-f8633fc0c19a","DeletionMark":"false","Code":"7979","Description":"20гр"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '568e31d4-670e-11ec-bf97-e4029bed7faa',
  '144',
  'А5 юмшоқ (кирилл)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"568e31d4-670e-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"144","Description":"А5 юмшоқ (кирилл)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ac543df9-13b5-11ec-8288-5c93a2ad9868',
  '4',
  'А3',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ac543df9-13b5-11ec-8288-5c93a2ad9868","DeletionMark":"false","Code":"4","Description":"А3"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '51f5e554-6bb9-11ec-bf97-e4029bed7faa',
  '159',
  'A8 qattiq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"51f5e554-6bb9-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"159","Description":"A8 qattiq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '95ab0b81-68a7-11ec-bf97-e4029bed7faa',
  '147',
  'А4 yumshoq (turk,arab)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"95ab0b81-68a7-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"147","Description":"А4 yumshoq (turk,arab)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8cd8e5db-19c7-11ec-b8e6-dcf50579cf96',
  '26',
  'А4 юмшоқ (араб)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8cd8e5db-19c7-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"26","Description":"А4 юмшоқ (араб)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '3ded814e-7927-11ec-bf9b-e4029bed7faa',
  '7914',
  '30gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3ded814e-7927-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7914","Description":"30gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '415ab5c0-71f0-11ec-bf97-e4029bed7faa',
  '6680',
  '10 Шт',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"415ab5c0-71f0-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6680","Description":"10 Шт"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '67c9eeea-6f96-11ec-bf97-e4029bed7faa',
  '5555',
  'А6 (тери муқова)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"67c9eeea-6f96-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"5555","Description":"А6 (тери муқова)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'daf54ef2-6f96-11ec-bf97-e4029bed7faa',
  '6657',
  'А7 (тери муқова)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"daf54ef2-6f96-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6657","Description":"А7 (тери муқова)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '8e8ec901-6f99-11ec-bf97-e4029bed7faa',
  '6658',
  'А8 (тери муқова)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8e8ec901-6f99-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6658","Description":"А8 (тери муқова)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b62c7a1f-71f5-11ec-bf97-e4029bed7faa',
  '6684',
  '200 Шт',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b62c7a1f-71f5-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6684","Description":"200 Шт"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '38fdbf81-7083-11ec-bf97-e4029bed7faa',
  '6662',
  '130x75 см',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"38fdbf81-7083-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6662","Description":"130x75 см"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '3d26de2f-710a-11ec-bf97-e4029bed7faa',
  '6667',
  '29х29',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3d26de2f-710a-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6667","Description":"29х29"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '3a1b4f46-710e-11ec-bf97-e4029bed7faa',
  '6670',
  '27х21 I 7',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3a1b4f46-710e-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6670","Description":"27х21 I 7"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '2f374a2f-7118-11ec-bf97-e4029bed7faa',
  '6672',
  '25х29 I 8',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f374a2f-7118-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6672","Description":"25х29 I 8"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f606cea0-71df-11ec-bf97-e4029bed7faa',
  '6676',
  '99 Шт',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f606cea0-71df-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6676","Description":"99 Шт"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'f409f0be-71fc-11ec-bf97-e4029bed7faa',
  '6694',
  '100g',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f409f0be-71fc-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6694","Description":"100g"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd8466bbf-71f8-11ec-bf97-e4029bed7faa',
  '6690',
  '26х35',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d8466bbf-71f8-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6690","Description":"26х35"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '032b27f4-01d1-11ed-bff5-10e7c6e34316',
  '8005',
  '120gr+50gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"032b27f4-01d1-11ed-bff5-10e7c6e34316","DeletionMark":"false","Code":"8005","Description":"120gr+50gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '217808ca-7205-11ec-bf97-e4029bed7faa',
  '6699',
  '210гр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"217808ca-7205-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"6699","Description":"210гр"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6ba57ab5-7f30-11ec-8260-8056f2eb3d96',
  '7929',
  '500ml',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6ba57ab5-7f30-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"7929","Description":"500ml"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '5e070e7e-7927-11ec-bf9b-e4029bed7faa',
  '7915',
  '40 gr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5e070e7e-7927-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7915","Description":"40 gr"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ce5ed0ca-13c3-11ec-b8e4-dcf50579cf96',
  '8',
  '(A7, yumshoq)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce5ed0ca-13c3-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"8","Description":"(A7, yumshoq)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '48c4bf05-73ac-11ec-bf97-e4029bed7faa',
  '7883',
  '20sm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"48c4bf05-73ac-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7883","Description":"20sm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b2842274-73ab-11ec-bf97-e4029bed7faa',
  '7882',
  '10mm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b2842274-73ab-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7882","Description":"10mm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '04ddff9a-831f-11ec-bfdc-f8633fc0c19a',
  '7954',
  'kichik hajmda',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"04ddff9a-831f-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7954","Description":"kichik hajmda"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'c177f117-831a-11ec-bfdc-f8633fc0c19a',
  '7952',
  'o''rta hajmda',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c177f117-831a-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7952","Description":"o''rta hajmda"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'af078e1f-7467-11ec-bf97-e4029bed7faa',
  '7889',
  'mp3 (CD)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"af078e1f-7467-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"7889","Description":"mp3 (CD)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '226188e6-23fd-11ec-b8ea-dcf50579cf96',
  '70',
  'А7 qattiq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"226188e6-23fd-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"70","Description":"А7 qattiq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'a2a7dbdd-c393-11ec-bfe6-f8633fc0c19a',
  '7981',
  '45х100',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a2a7dbdd-c393-11ec-bfe6-f8633fc0c19a","DeletionMark":"false","Code":"7981","Description":"45х100"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '98fea2c5-a414-11ec-bfe1-f8633fc0c19a',
  '7972',
  '45x150',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"98fea2c5-a414-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"7972","Description":"45x150"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '093c8591-75e5-11ec-bf9a-e4029bed7faa',
  '7897',
  '22х29',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"093c8591-75e5-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"7897","Description":"22х29"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '6fbac77a-6263-11ed-8018-f8633fc0c19a',
  '8019',
  '36x35',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6fbac77a-6263-11ed-8018-f8633fc0c19a","DeletionMark":"false","Code":"8019","Description":"36x35"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'fe866271-e87e-11ec-bfea-f8633fc0c19a',
  '7996',
  'Тери (2)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fe866271-e87e-11ec-bfea-f8633fc0c19a","DeletionMark":"false","Code":"7996","Description":"Тери (2)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '0f80cacc-7a75-11ec-bf9b-e4029bed7faa',
  '7923',
  '150 Шт',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0f80cacc-7a75-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7923","Description":"150 Шт"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'de21a4cf-695a-11ec-bfdb-f8633fc0c19a',
  '149',
  '24х34',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"de21a4cf-695a-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"149","Description":"24х34"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '1586582f-d84f-11ee-a9f1-10e7c6e34316',
  '8100',
  '6 гр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1586582f-d84f-11ee-a9f1-10e7c6e34316","DeletionMark":"false","Code":"8100","Description":"6 гр"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '9b2cd593-7a0a-11ec-bf9b-e4029bed7faa',
  '7922',
  'грамлик-(1 упаковка 2грам',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9b2cd593-7a0a-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7922","Description":"грамлик-(1 упаковка 2грам"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '2b874cde-1c24-11ec-b8e6-dcf50579cf96',
  '45',
  'А6 юмшоқ (кирилл)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2b874cde-1c24-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"45","Description":"А6 юмшоқ (кирилл)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd2473819-4f3e-11ec-bfd8-f8633fc0c19a',
  '134',
  'А4 юмшоқ (кирилл)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d2473819-4f3e-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"134","Description":"А4 юмшоқ (кирилл)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ff89c9d9-2291-11ec-b8ea-dcf50579cf96',
  '65',
  'А4.5 yumshoq (lotin)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ff89c9d9-2291-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"65","Description":"А4.5 yumshoq (lotin)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '3b499bad-69ef-11ec-bfdb-f8633fc0c19a',
  '155',
  'A8 yumshoq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3b499bad-69ef-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"155","Description":"A8 yumshoq"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '14873b58-6a1c-11ec-bfdb-f8633fc0c19a',
  '157',
  'А4 yumshoq (lotin,arab)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"14873b58-6a1c-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"157","Description":"А4 yumshoq (lotin,arab)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '13f5b2b8-832b-11ec-bfdc-f8633fc0c19a',
  '7956',
  'katta hajmda',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"13f5b2b8-832b-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"7956","Description":"katta hajmda"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '33a31dc1-e34e-11ec-bfe9-f8633fc0c19a',
  '7994',
  'ko''k qizil',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"33a31dc1-e34e-11ec-bfe9-f8633fc0c19a","DeletionMark":"false","Code":"7994","Description":"ko''k qizil"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b8e3a7fe-8894-11ec-bfdd-f8633fc0c19a',
  '7959',
  'МДФ_3',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8e3a7fe-8894-11ec-bfdd-f8633fc0c19a","DeletionMark":"false","Code":"7959","Description":"МДФ_3"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'a9fa910c-8e44-11ec-bfde-f8633fc0c19a',
  '7960',
  '175 мл',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a9fa910c-8e44-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"7960","Description":"175 мл"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'db1f3b46-9465-11ec-bfde-f8633fc0c19a',
  '7964',
  '26x32',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"db1f3b46-9465-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"7964","Description":"26x32"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'a1fd7ca9-9467-11ec-bfde-f8633fc0c19a',
  '7965',
  '22x30',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a1fd7ca9-9467-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"7965","Description":"22x30"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '7b51b4ef-abfd-11ec-bfe2-f8633fc0c19a',
  '7977',
  '0,7 мм',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7b51b4ef-abfd-11ec-bfe2-f8633fc0c19a","DeletionMark":"false","Code":"7977","Description":"0,7 мм"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '74d45018-abfe-11ec-bfe2-f8633fc0c19a',
  '7978',
  '6pcs',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"74d45018-abfe-11ec-bfe2-f8633fc0c19a","DeletionMark":"false","Code":"7978","Description":"6pcs"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '91947358-cbb2-11ec-bfe7-f8633fc0c19a',
  '7982',
  '30x40',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"91947358-cbb2-11ec-bfe7-f8633fc0c19a","DeletionMark":"false","Code":"7982","Description":"30x40"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '65d1ca73-7a08-11ec-bf9b-e4029bed7faa',
  '7921',
  'грамли-(1 упаковка 1грамм',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"65d1ca73-7a08-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"7921","Description":"грамли-(1 упаковка 1грамм"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'fbebfdfd-e883-11ec-bfea-f8633fc0c19a',
  '7997',
  'Тери (1)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fbebfdfd-e883-11ec-bfea-f8633fc0c19a","DeletionMark":"false","Code":"7997","Description":"Тери (1)"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'd72685b4-ec6a-11ec-bfec-10e7c6e34316',
  '7998',
  '60/90',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d72685b4-ec6a-11ec-bfec-10e7c6e34316","DeletionMark":"false","Code":"7998","Description":"60/90"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'ee72eff6-ec6a-11ec-bfec-10e7c6e34316',
  '7999',
  '70/100',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ee72eff6-ec6a-11ec-bfec-10e7c6e34316","DeletionMark":"false","Code":"7999","Description":"70/100"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '876692a2-1618-11ed-bff8-f8633fc0c19a',
  '8007',
  '30sm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"876692a2-1618-11ed-bff8-f8633fc0c19a","DeletionMark":"false","Code":"8007","Description":"30sm"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  'b746e616-17ae-11ed-bff8-f8633fc0c19a',
  '8009',
  '15/10',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b746e616-17ae-11ed-bff8-f8633fc0c19a","DeletionMark":"false","Code":"8009","Description":"15/10"}'::jsonb,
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

INSERT INTO public.stg_1c_model (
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
  '662fbd34-2123-11ed-bffb-f8633fc0c19a',
  '8011',
  'Тери',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"662fbd34-2123-11ed-bffb-f8633fc0c19a","DeletionMark":"false","Code":"8011","Description":"Тери"}'::jsonb,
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
