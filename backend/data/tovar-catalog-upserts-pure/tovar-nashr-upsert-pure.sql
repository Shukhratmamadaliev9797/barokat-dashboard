-- Auto-generated pure SQL (no XML blocks embedded).
-- Source: /Users/admin/Desktop/товар
-- CatalogObject: Нашр
-- Target table: stg_1c_nashr
-- Blocks: 848

BEGIN;

CREATE TABLE IF NOT EXISTS public.stg_1c_nashr (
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
CREATE UNIQUE INDEX IF NOT EXISTS stg_1c_nashr_ref_uq ON public.stg_1c_nashr (ref);
CREATE INDEX IF NOT EXISTS stg_1c_nashr_code_idx ON public.stg_1c_nashr (code);

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd09501fd-1941-11ec-9bc9-f8633fc0c19a',
  '78',
  'Sano-Standart',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d09501fd-1941-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"78","Description":"Sano-Standart"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f6d3ee5c-654b-11ec-bfda-f8633fc0c19a',
  '379',
  'Made in China',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f6d3ee5c-654b-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"379","Description":"Made in China"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b419c527-19c2-11ec-9bc9-f8633fc0c19a',
  '80',
  'Hilol-Nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b419c527-19c2-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"80","Description":"Hilol-Nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd2225491-72d8-11ec-bf97-e4029bed7faa',
  '1134',
  'Smart Discovery',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d2225491-72d8-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1134","Description":"Smart Discovery"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'de6406d2-a381-11ed-8036-f8633fc0c19a',
  '1379',
  'Faktor Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"de6406d2-a381-11ed-8036-f8633fc0c19a","DeletionMark":"false","Code":"1379","Description":"Faktor Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3277c140-348e-11ec-bfd5-f8633fc0c197',
  '284',
  'Matbaachi nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3277c140-348e-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"284","Description":"Matbaachi nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f9c5dace-2667-11ec-bfce-f8633fc0c19a',
  '215',
  'Qamar Media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f9c5dace-2667-11ec-bfce-f8633fc0c19a","DeletionMark":"false","Code":"215","Description":"Qamar Media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '69a117b9-a2f6-11ee-a9c4-10e7c6e34316',
  '1450',
  'Bio-factor press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"69a117b9-a2f6-11ee-a9c4-10e7c6e34316","DeletionMark":"false","Code":"1450","Description":"Bio-factor press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '835bada4-c47f-11ed-8046-f8633fc0c19a',
  '1395',
  'Oltin kitob nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"835bada4-c47f-11ed-8046-f8633fc0c19a","DeletionMark":"false","Code":"1395","Description":"Oltin kitob nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '738e60b2-1829-11ec-9bc9-f8633fc0c19a',
  '47',
  'Nihol',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"738e60b2-1829-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"47","Description":"Nihol"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '02ba4fe1-9006-11ee-a9ba-f8633fc0c19a',
  '1448',
  'Ildiz nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"02ba4fe1-9006-11ee-a9ba-f8633fc0c19a","DeletionMark":"false","Code":"1448","Description":"Ildiz nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'aff134ae-6327-11ec-bfda-f8633fc0c19a',
  '376',
  'Qaqnus Media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"aff134ae-6327-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"376","Description":"Qaqnus Media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'db542239-4494-11ee-a97c-f8633fc0c19a',
  '1427',
  'Trust and support',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"db542239-4494-11ee-a97c-f8633fc0c19a","DeletionMark":"false","Code":"1427","Description":"Trust and support"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '16fd0d66-31a0-11ed-8002-f8633fc0c19a',
  '1329',
  'Asaxiy books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"16fd0d66-31a0-11ed-8002-f8633fc0c19a","DeletionMark":"false","Code":"1329","Description":"Asaxiy books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '44698dcd-2694-11ec-bfcf-f8633fc0c19a',
  '219',
  'Naqshi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"44698dcd-2694-11ec-bfcf-f8633fc0c19a","DeletionMark":"false","Code":"219","Description":"Naqshi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5c8cd043-16cb-11ec-9bc8-f8633fc0c19a',
  '31',
  'Davr press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5c8cd043-16cb-11ec-9bc8-f8633fc0c19a","DeletionMark":"false","Code":"31","Description":"Davr press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b5a69073-34b4-11ec-bfd5-f8633fc0c197',
  '289',
  'Ташкент',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b5a69073-34b4-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"289","Description":"Ташкент"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '77b303e4-71fb-11ec-bf97-e4029bed7faa',
  '1122',
  'Made in U.A.E',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"77b303e4-71fb-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1122","Description":"Made in U.A.E"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '949f8f71-24c4-11ec-9bcd-f8633fc0c197',
  '209',
  'Ғафур Ғулом номидаги нашриёт-матбаа ижодий уйи',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"949f8f71-24c4-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"209","Description":"Ғафур Ғулом номидаги нашриёт-матбаа ижодий уйи"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dbe32879-1838-11ec-9bc9-f8633fc0c19a',
  '51',
  'Sharq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dbe32879-1838-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"51","Description":"Sharq"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd9506693-71ca-11ec-bf97-e4029bed7faa',
  '1114',
  'Made in Uzbekistan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d9506693-71ca-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1114","Description":"Made in Uzbekistan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '836edc66-8311-11ec-bfdc-f8633fc0c19a',
  '1204',
  'Piano',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"836edc66-8311-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1204","Description":"Piano"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cdc0e616-3b12-11ec-bfd7-f8633fc0c19a',
  '309',
  'Янги аср авлоди',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cdc0e616-3b12-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"309","Description":"Янги аср авлоди"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b74bab15-28fd-11ed-bfff-f8633fc0c19a',
  '1327',
  'Irfonnashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b74bab15-28fd-11ed-bfff-f8633fc0c19a","DeletionMark":"false","Code":"1327","Description":"Irfonnashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '83e67660-1df5-11ec-9bc9-f8633fc0c19a',
  '146',
  'Davlat test markazi bosmaxonasi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"83e67660-1df5-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"146","Description":"Davlat test markazi bosmaxonasi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b8abaccb-1c48-11ec-9bc9-f8633fc0c19a',
  '104',
  'Tafakkur',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8abaccb-1c48-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"104","Description":"Tafakkur"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6fda8424-16e6-11ec-9bc8-f8633fc0c19a',
  '35',
  'Ilm-Ziyo-Zakovat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6fda8424-16e6-11ec-9bc8-f8633fc0c19a","DeletionMark":"false","Code":"35","Description":"Ilm-Ziyo-Zakovat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ddbfc1f0-1f5e-11ec-9c27-68a3c4dbcddd',
  '164',
  'Registon Kutibxonasi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ddbfc1f0-1f5e-11ec-9c27-68a3c4dbcddd","DeletionMark":"false","Code":"164","Description":"Registon Kutibxonasi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8865257f-1d26-11ec-b8e6-dcf50579cf96',
  '134',
  'Regbooks',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8865257f-1d26-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"134","Description":"Regbooks"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bae6a107-1daa-11ec-9bc9-f8633fc0c19a',
  '137',
  'Nurafshon ziyo yog''dusi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bae6a107-1daa-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"137","Description":"Nurafshon ziyo yog''dusi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '244f8e4c-827d-11ec-bfdc-f8633fc0c19a',
  '1203',
  'Jooydoo',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"244f8e4c-827d-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1203","Description":"Jooydoo"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b3f0b7f5-3a3a-11ec-bfd6-f8633fc0c19a',
  '306',
  'Credo Print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b3f0b7f5-3a3a-11ec-bfd6-f8633fc0c19a","DeletionMark":"false","Code":"306","Description":"Credo Print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'efe94382-1933-11ec-9bc9-f8633fc0c19a',
  '75',
  'ART FLEX',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"efe94382-1933-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"75","Description":"ART FLEX"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a576e6a3-6150-11ec-bfda-f8633fc0c19a',
  '375',
  'Zukko kitobxon',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a576e6a3-6150-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"375","Description":"Zukko kitobxon"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '763a6ecb-300e-11ec-b8f2-dcf50579cf96',
  '247',
  'Azmir Nashr Print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"763a6ecb-300e-11ec-b8f2-dcf50579cf96","DeletionMark":"false","Code":"247","Description":"Azmir Nashr Print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0c0e0c16-1df1-11ec-887a-b870f4ab971a',
  '145',
  'Toshkent',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0c0e0c16-1df1-11ec-887a-b870f4ab971a","DeletionMark":"false","Code":"145","Description":"Toshkent"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0c683f7f-81d7-11ec-bfdc-f8633fc0c19a',
  '1195',
  'X-pert Tech',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0c683f7f-81d7-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1195","Description":"X-pert Tech"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5c8cd04c-16cb-11ec-9bc8-f8633fc0c19a',
  '32',
  'O''zbekiston',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5c8cd04c-16cb-11ec-9bc8-f8633fc0c19a","DeletionMark":"false","Code":"32","Description":"O''zbekiston"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5bf9bd85-1ea4-11ec-9bc9-f8633fc0c19a',
  '156',
  'Adad Plyus',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5bf9bd85-1ea4-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"156","Description":"Adad Plyus"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '98196c7b-35c3-11ed-8003-f8633fc0c19a',
  '1331',
  'Respublika ta''lim markazi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"98196c7b-35c3-11ed-8003-f8633fc0c19a","DeletionMark":"false","Code":"1331","Description":"Respublika ta''lim markazi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1ed9f4b0-1f94-11ec-b8e6-dcf50579cf96',
  '168',
  'Registon Kutubxonasi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1ed9f4b0-1f94-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"168","Description":"Registon Kutubxonasi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1dcfaae7-3170-11ec-bfd5-f8633fc0c197',
  '250',
  'Factor Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1dcfaae7-3170-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"250","Description":"Factor Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f5df241e-c306-11ec-bfe5-f8633fc0c19a',
  '1268',
  'Dolphin',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f5df241e-c306-11ec-bfe5-f8633fc0c19a","DeletionMark":"false","Code":"1268","Description":"Dolphin"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '797dfefd-1b80-11ec-9bc9-f8633fc0c19a',
  '94',
  'Spectrum Media Group',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"797dfefd-1b80-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"94","Description":"Spectrum Media Group"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2f4960ae-1c59-11ec-9bc9-f8633fc0c19a',
  '112',
  'Iqtisod-Moliya',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f4960ae-1c59-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"112","Description":"Iqtisod-Moliya"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8c87e531-9dd4-11ec-bfe0-f8633fc0c19a',
  '1243',
  'Мисбаҳ китоблари',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8c87e531-9dd4-11ec-bfe0-f8633fc0c19a","DeletionMark":"false","Code":"1243","Description":"Мисбаҳ китоблари"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '44698dd3-2694-11ec-bfcf-f8633fc0c19a',
  '220',
  'Ўзбекистон халқаро ислом академияси нашриёт-матбаа бирлашмаси',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"44698dd3-2694-11ec-bfcf-f8633fc0c19a","DeletionMark":"false","Code":"220","Description":"Ўзбекистон халқаро ислом академияси нашриёт-матбаа бирлашмаси"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '66823f32-32f9-11ec-bfd5-f8633fc0c197',
  '275',
  'Москва Махаон',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"66823f32-32f9-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"275","Description":"Москва Махаон"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bae6a11c-1daa-11ec-9bc9-f8633fc0c19a',
  '138',
  'Regbooks',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bae6a11c-1daa-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"138","Description":"Regbooks"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a8feb1f1-3a35-11ec-bfd6-f8633fc0c19a',
  '305',
  'PIR',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a8feb1f1-3a35-11ec-bfd6-f8633fc0c19a","DeletionMark":"false","Code":"305","Description":"PIR"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b8996e0f-185f-11ec-9bc9-f8633fc0c19a',
  '53',
  'Zabarjad Media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8996e0f-185f-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"53","Description":"Zabarjad Media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2f86e201-151c-11ec-b8e4-dcf50579cf96',
  '15',
  'Ўзбекистон миллий энсиклопедияси',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f86e201-151c-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"15","Description":"Ўзбекистон миллий энсиклопедияси"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd09501e9-1941-11ec-9bc9-f8633fc0c19a',
  '77',
  'Тохир Малик номидаги нашриёт уйи',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d09501e9-1941-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"77","Description":"Тохир Малик номидаги нашриёт уйи"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7424ed1a-1922-11ec-9bc9-f8633fc0c19a',
  '73',
  'Yoshlar Nashriyot Uyi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7424ed1a-1922-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"73","Description":"Yoshlar Nashriyot Uyi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '66520d72-1d3b-11ec-b8e6-dcf50579cf96',
  '136',
  'Cambridge University Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"66520d72-1d3b-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"136","Description":"Cambridge University Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'eba3400e-52ea-11ee-a985-f8633fc0c19a',
  '1439',
  'Oltin Qalam',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"eba3400e-52ea-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1439","Description":"Oltin Qalam"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '15565eae-90c1-11ec-bfde-f8633fc0c19a',
  '1234',
  'Al Rehab',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"15565eae-90c1-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"1234","Description":"Al Rehab"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ce0ada7c-5029-11ec-bfd8-f8633fc0c19a',
  '360',
  'Matbaachi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce0ada7c-5029-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"360","Description":"Matbaachi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e9cf677d-1a9c-11ec-9bc9-f8633fc0c19a',
  '85',
  'Muharrir nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e9cf677d-1a9c-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"85","Description":"Muharrir nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '331d1a5e-1aa8-11ec-9bc9-f8633fc0c19a',
  '90',
  'Имом Бухорий халқаро илмий-тадқиқот маркази',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"331d1a5e-1aa8-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"90","Description":"Имом Бухорий халқаро илмий-тадқиқот маркази"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '07a7b205-6c1c-11ee-a9a3-f8633fc0c19a',
  '1443',
  'Pharos ambition',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"07a7b205-6c1c-11ee-a9a3-f8633fc0c19a","DeletionMark":"false","Code":"1443","Description":"Pharos ambition"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b6afaf2e-4f66-11ec-bfd8-f8633fc0c19a',
  '357',
  'Future-Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b6afaf2e-4f66-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"357","Description":"Future-Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '62503c22-2003-11ec-9bc9-f8633fc0c19a',
  '170',
  'Toshkent',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"62503c22-2003-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"170","Description":"Toshkent"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '529f4b86-3267-11ec-bfd5-f8633fc0c197',
  '264',
  'Sharq Nashriyot-Matbaa Aksiyadorlik Kompaniyasi Bosh Tahriri',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"529f4b86-3267-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"264","Description":"Sharq Nashriyot-Matbaa Aksiyadorlik Kompaniyasi Bosh Tahriri"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '738e6097-1829-11ec-9bc9-f8633fc0c19a',
  '42',
  'Akademnashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"738e6097-1829-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"42","Description":"Akademnashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7eac9ccd-1f50-11ec-9bc9-f8633fc0c19a',
  '162',
  'Reliable print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7eac9ccd-1f50-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"162","Description":"Reliable print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b8abacd9-1c48-11ec-9bc9-f8633fc0c19a',
  '107',
  'Turon-Iqbol',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8abacd9-1c48-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"107","Description":"Turon-Iqbol"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a0126080-31c2-11ec-bfd5-f8633fc0c197',
  '251',
  'Omad Nishona Nur Biznes',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a0126080-31c2-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"251","Description":"Omad Nishona Nur Biznes"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd8590cd9-161b-11ec-b8e4-dcf50579cf96',
  '26',
  'Kitobdornashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d8590cd9-161b-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"26","Description":"Kitobdornashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2f4960ba-1c59-11ec-9bc9-f8633fc0c19a',
  '114',
  'Niso Poligraf',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f4960ba-1c59-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"114","Description":"Niso Poligraf"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '693dbf3d-3272-11ec-bfd5-f8633fc0c197',
  '266',
  'Издательство АСТ Москва',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"693dbf3d-3272-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"266","Description":"Издательство АСТ Москва"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ca67b26a-26e6-11ee-a96d-f8633fc0c19a',
  '1422',
  'Made in Dubai',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ca67b26a-26e6-11ee-a96d-f8633fc0c19a","DeletionMark":"false","Code":"1422","Description":"Made in Dubai"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6fda841d-16e6-11ec-9bc8-f8633fc0c19a',
  '34',
  'Yangi Asr Avlodi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6fda841d-16e6-11ec-9bc8-f8633fc0c19a","DeletionMark":"false","Code":"34","Description":"Yangi Asr Avlodi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f919a943-2409-11ec-9bcd-f8633fc0c197',
  '203',
  'Book Media Nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f919a943-2409-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"203","Description":"Book Media Nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2599b28f-69ff-11ec-bf97-e4029bed7faa',
  '403',
  'Сурик',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2599b28f-69ff-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"403","Description":"Сурик"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2f86e203-151c-11ec-b8e4-dcf50579cf96',
  '16',
  'Навроз нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f86e203-151c-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"16","Description":"Навроз нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd6fc0cf4-2108-11ec-9bcc-f8633fc0c197',
  '176',
  'Издательство АСТ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d6fc0cf4-2108-11ec-9bcc-f8633fc0c197","DeletionMark":"false","Code":"176","Description":"Издательство АСТ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0c3b35d5-5b12-11ec-bfd9-f8633fc0c19a',
  '367',
  'Factor Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0c3b35d5-5b12-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"367","Description":"Factor Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '562c1069-1dd9-11ec-9bc9-f8633fc0c19a',
  '143',
  'Yangi kitob',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"562c1069-1dd9-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"143","Description":"Yangi kitob"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd7e1c64d-13c0-11ec-8288-5c93a2ad9868',
  '2',
  'Adabiyot Uchqunlari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d7e1c64d-13c0-11ec-8288-5c93a2ad9868","DeletionMark":"false","Code":"2","Description":"Adabiyot Uchqunlari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e572089c-17b4-11ec-9bc9-f8633fc0c19a',
  '40',
  'Yurist-media markazi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e572089c-17b4-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"40","Description":"Yurist-media markazi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3b3906b2-2716-11ec-bfcf-f8633fc0c19a',
  '223',
  'Munir',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3b3906b2-2716-11ec-bfcf-f8633fc0c19a","DeletionMark":"false","Code":"223","Description":"Munir"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '709161f1-f91d-11ec-bff1-10e7c6e34316',
  '1311',
  'Москва Умка',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"709161f1-f91d-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1311","Description":"Москва Умка"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '54e7cc73-1b70-11ec-9bc9-f8633fc0c19a',
  '92',
  'Bilim va intelektual salohiyat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"54e7cc73-1b70-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"92","Description":"Bilim va intelektual salohiyat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1bfb9409-503d-11ed-800f-f8633fc0c19a',
  '1340',
  'Rodale wellness',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1bfb9409-503d-11ed-800f-f8633fc0c19a","DeletionMark":"false","Code":"1340","Description":"Rodale wellness"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e416d58a-503d-11ed-800f-f8633fc0c19a',
  '1341',
  'Hay Hause',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e416d58a-503d-11ed-800f-f8633fc0c19a","DeletionMark":"false","Code":"1341","Description":"Hay Hause"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '78c2fc7d-503e-11ed-800f-f8633fc0c19a',
  '1342',
  'Large Print Edition',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"78c2fc7d-503e-11ed-800f-f8633fc0c19a","DeletionMark":"false","Code":"1342","Description":"Large Print Edition"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '52741598-50cd-11ec-bfd8-f8633fc0c19a',
  '362',
  'Crown Business (New York)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"52741598-50cd-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"362","Description":"Crown Business (New York)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7809f89e-50cc-11ec-bfd8-f8633fc0c19a',
  '361',
  'Penguin Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7809f89e-50cc-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"361","Description":"Penguin Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8fb0adca-4611-11ec-bfd8-f8633fc0c19a',
  '349',
  'Atria paperback',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8fb0adca-4611-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"349","Description":"Atria paperback"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5016bbf9-6334-11ec-bfda-f8633fc0c19a',
  '377',
  'Simon & Schuster',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5016bbf9-6334-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"377","Description":"Simon & Schuster"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b9aff411-28b2-11ec-b8ea-dcf50579cf96',
  '228',
  'Картография',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b9aff411-28b2-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"228","Description":"Картография"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c1164bed-2695-11ec-bfcf-f8633fc0c19a',
  '222',
  'Shamsuddinxon Boboxonov',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c1164bed-2695-11ec-bfcf-f8633fc0c19a","DeletionMark":"false","Code":"222","Description":"Shamsuddinxon Boboxonov"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e9cf679b-1a9c-11ec-9bc9-f8633fc0c19a',
  '87',
  'Future Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e9cf679b-1a9c-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"87","Description":"Future Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b409d7de-2f34-11ec-bfd5-f8633fc0c197',
  '241',
  'Yoshlar Matbuoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b409d7de-2f34-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"241","Description":"Yoshlar Matbuoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '85ec1ef0-72c2-11ec-bf97-e4029bed7faa',
  '1130',
  'El Madina El Monawara',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"85ec1ef0-72c2-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1130","Description":"El Madina El Monawara"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1bc40c17-5b30-11ed-8016-f8633fc0c19a',
  '1351',
  'Zamzam  Project',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1bc40c17-5b30-11ed-8016-f8633fc0c19a","DeletionMark":"false","Code":"1351","Description":"Zamzam  Project"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '64f417e3-1611-11ec-9dcf-b870f4ab971a',
  '24',
  'Navro''z',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"64f417e3-1611-11ec-9dcf-b870f4ab971a","DeletionMark":"false","Code":"24","Description":"Navro''z"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1b8f0d54-322d-11ec-bfd5-f8633fc0c197',
  '257',
  'Freedom',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1b8f0d54-322d-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"257","Description":"Freedom"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6004fe3e-3c93-11ec-bfd7-f8633fc0c19a',
  '329',
  'GLobal Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6004fe3e-3c93-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"329","Description":"GLobal Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c52716b1-1ec4-11ec-9bc9-f8633fc0c19a',
  '160',
  'Эксмо',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c52716b1-1ec4-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"160","Description":"Эксмо"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dd851639-1877-11ec-9bc9-f8633fc0c19a',
  '56',
  'O''qituvchi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dd851639-1877-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"56","Description":"O''qituvchi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ce22e23a-1e7a-11ec-9bc9-f8633fc0c19a',
  '154',
  'Новая Волна',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce22e23a-1e7a-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"154","Description":"Новая Волна"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dd851633-1877-11ec-9bc9-f8633fc0c19a',
  '55',
  'Kamalak',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dd851633-1877-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"55","Description":"Kamalak"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '86f7f6ef-6fb0-11ec-bf97-e4029bed7faa',
  '1108',
  'Made in Turkey',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"86f7f6ef-6fb0-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1108","Description":"Made in Turkey"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5f79095c-81d2-11ec-bfdc-f8633fc0c19a',
  '1193',
  'Weibo',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5f79095c-81d2-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1193","Description":"Weibo"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1237556b-3bd2-11ec-bfd7-f8633fc0c19a',
  '319',
  'Аст Москва',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1237556b-3bd2-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"319","Description":"Аст Москва"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '738e609f-1829-11ec-9bc9-f8633fc0c19a',
  '44',
  'ZUKKO KITOBXON',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"738e609f-1829-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"44","Description":"ZUKKO KITOBXON"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '88283415-24d9-11ec-9c00-b870f4ab971a',
  '210',
  'Movarounnahr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"88283415-24d9-11ec-9c00-b870f4ab971a","DeletionMark":"false","Code":"210","Description":"Movarounnahr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a226da52-c62e-11ec-bfe6-f8633fc0c19a',
  '1270',
  'Best-Book',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a226da52-c62e-11ec-bfe6-f8633fc0c19a","DeletionMark":"false","Code":"1270","Description":"Best-Book"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b8abacd2-1c48-11ec-9bc9-f8633fc0c19a',
  '105',
  'Buxoro',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8abacd2-1c48-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"105","Description":"Buxoro"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '66d1d8b3-72d4-11ec-bf97-e4029bed7faa',
  '1133',
  'Made in P.R.C',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"66d1d8b3-72d4-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1133","Description":"Made in P.R.C"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7424ed20-1922-11ec-9bc9-f8633fc0c19a',
  '74',
  'Nurafshon business',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7424ed20-1922-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"74","Description":"Nurafshon business"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '391a96a1-19f5-11ec-9bc9-f8633fc0c19a',
  '81',
  'Noshir',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"391a96a1-19f5-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"81","Description":"Noshir"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7424ecf6-1922-11ec-9bc9-f8633fc0c19a',
  '71',
  'G''afur G''ulom nomidagi nashriyot-matbaa ijodiy uyi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7424ecf6-1922-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"71","Description":"G''afur G''ulom nomidagi nashriyot-matbaa ijodiy uyi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '73b2e6fd-43a2-11ec-bfd7-f8633fc0c19a',
  '336',
  'Iqro-Nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"73b2e6fd-43a2-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"336","Description":"Iqro-Nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'da3cc9f0-72a2-11ec-bf97-e4029bed7faa',
  '1125',
  'Made in Pakistan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"da3cc9f0-72a2-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1125","Description":"Made in Pakistan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a93c00d8-18fb-11ec-9bc9-f8633fc0c19a',
  '64',
  'Yangi Nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a93c00d8-18fb-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"64","Description":"Yangi Nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '562c104b-1dd9-11ec-9bc9-f8633fc0c19a',
  '142',
  'Toshkent -2007',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"562c104b-1dd9-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"142","Description":"Toshkent -2007"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '635c4c76-1c24-11ec-9bc9-f8633fc0c19a',
  '100',
  'Ilm Ziyo',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"635c4c76-1c24-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"100","Description":"Ilm Ziyo"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '871cbce6-6c8b-11ed-801d-f8633fc0c19a',
  '1359',
  'Усмон Носир медиа',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"871cbce6-6c8b-11ed-801d-f8633fc0c19a","DeletionMark":"false","Code":"1359","Description":"Усмон Носир медиа"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9da2192f-69f9-11ec-bf97-e4029bed7faa',
  '399',
  'Turon-Iqbol',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9da2192f-69f9-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"399","Description":"Turon-Iqbol"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '331d1a6f-1aa8-11ec-9bc9-f8633fc0c19a',
  '91',
  'Vodiy Media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"331d1a6f-1aa8-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"91","Description":"Vodiy Media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '88652566-1d26-11ec-b8e6-dcf50579cf96',
  '130',
  'Русский язык медиа (Москва)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"88652566-1d26-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"130","Description":"Русский язык медиа (Москва)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '88652562-1d26-11ec-b8e6-dcf50579cf96',
  '129',
  'Дрофа (Москва)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"88652562-1d26-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"129","Description":"Дрофа (Москва)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '399ed7f0-f837-11ec-bff1-10e7c6e34316',
  '1306',
  'Tirilish nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"399ed7f0-f837-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1306","Description":"Tirilish nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '895d0ef1-67ff-11ec-bfdb-f8633fc0c19a',
  '382',
  'Каро',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"895d0ef1-67ff-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"382","Description":"Каро"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2f86e23d-151c-11ec-b8e4-dcf50579cf96',
  '20',
  'Yurist media markazi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f86e23d-151c-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"20","Description":"Yurist media markazi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd92e5dc5-1cf6-11ec-b8e6-dcf50579cf96',
  '128',
  'Златоуст (С.Петербург)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d92e5dc5-1cf6-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"128","Description":"Златоуст (С.Петербург)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3d282312-735b-11ec-bf97-e4029bed7faa',
  '1135',
  'Yorqin',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3d282312-735b-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1135","Description":"Yorqin"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9916ffcb-72c6-11ec-bf97-e4029bed7faa',
  '1132',
  'Made in Iran',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9916ffcb-72c6-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1132","Description":"Made in Iran"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '635c4c51-1c24-11ec-9bc9-f8633fc0c19a',
  '99',
  'Адолат',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"635c4c51-1c24-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"99","Description":"Адолат"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '98ff2763-18f0-11ec-9bc9-f8633fc0c19a',
  '60',
  'Yosh kuch',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"98ff2763-18f0-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"60","Description":"Yosh kuch"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c8441bc0-738f-11ec-bf97-e4029bed7faa',
  '1139',
  'Qog''oz Kapital Biznes',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c8441bc0-738f-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1139","Description":"Qog''oz Kapital Biznes"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '65d412f5-1609-11ec-b8e4-dcf50579cf96',
  '22',
  'Donish chirog''i',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"65d412f5-1609-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"22","Description":"Donish chirog''i"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ec7b0da4-654b-11ec-bfda-f8633fc0c19a',
  '378',
  'Made in Chine',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ec7b0da4-654b-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"378","Description":"Made in Chine"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '725ab169-7518-11ec-bf97-e4029bed7faa',
  '1150',
  'DIPimpeks',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"725ab169-7518-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1150","Description":"DIPimpeks"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5ddfc7a6-575e-11ed-8013-f8633fc0c19a',
  '1350',
  'dar ibn al-jawzi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5ddfc7a6-575e-11ed-8013-f8633fc0c19a","DeletionMark":"false","Code":"1350","Description":"dar ibn al-jawzi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7fe4cc16-a50a-11ec-bfe1-f8633fc0c19a',
  '1256',
  'Daru İbn Kesir',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7fe4cc16-a50a-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1256","Description":"Daru İbn Kesir"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8f5c3944-69e4-11ef-aa53-f8633fc0c19a',
  '1486',
  'Falaq nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8f5c3944-69e4-11ef-aa53-f8633fc0c19a","DeletionMark":"false","Code":"1486","Description":"Falaq nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6dff66fb-1472-11ec-b8e4-dcf50579cf96',
  '9',
  'Ўзбекистон',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6dff66fb-1472-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"9","Description":"Ўзбекистон"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd6f34a6c-7dd4-11ed-8024-f8633fc0c19a',
  '1365',
  'Amazon Publishing',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d6f34a6c-7dd4-11ed-8024-f8633fc0c19a","DeletionMark":"false","Code":"1365","Description":"Amazon Publishing"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b0625d86-2358-11ec-9bcd-f8633fc0c197',
  '198',
  'Литур',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b0625d86-2358-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"198","Description":"Литур"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ebe2f2b3-8670-11ed-8026-f8633fc0c19a',
  '1366',
  'Lattafe Perfumes Ind. L.L.C.',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ebe2f2b3-8670-11ed-8026-f8633fc0c19a","DeletionMark":"false","Code":"1366","Description":"Lattafe Perfumes Ind. L.L.C."}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6c27fcc5-190b-11ec-9bc9-f8633fc0c19a',
  '67',
  'Tafakkur qanoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6c27fcc5-190b-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"67","Description":"Tafakkur qanoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2a343168-3cf1-11ee-a978-f8633fc0c19a',
  '1423',
  'Kadastr agentligi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2a343168-3cf1-11ee-a978-f8633fc0c19a","DeletionMark":"false","Code":"1423","Description":"Kadastr agentligi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5e297518-93d3-11ed-8030-f8633fc0c19a',
  '1371',
  'Siraç Yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5e297518-93d3-11ed-8030-f8633fc0c19a","DeletionMark":"false","Code":"1371","Description":"Siraç Yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b9aff40d-28b2-11ec-b8ea-dcf50579cf96',
  '227',
  'Kartografiya',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b9aff40d-28b2-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"227","Description":"Kartografiya"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '64c3ebc4-9661-11ed-8031-f8633fc0c19a',
  '1372',
  'Istanbul',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"64c3ebc4-9661-11ed-8031-f8633fc0c19a","DeletionMark":"false","Code":"1372","Description":"Istanbul"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '237548fa-9975-11ed-8031-f8633fc0c19a',
  '1374',
  'Mariner Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"237548fa-9975-11ed-8031-f8633fc0c19a","DeletionMark":"false","Code":"1374","Description":"Mariner Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '84274da4-7e58-11ec-bfdc-f8633fc0c19a',
  '1182',
  'Dorlion',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"84274da4-7e58-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1182","Description":"Dorlion"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '77e4d532-3fd7-11ed-8007-f8633fc0c19a',
  '1337',
  'Butikbooks',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"77e4d532-3fd7-11ed-8007-f8633fc0c19a","DeletionMark":"false","Code":"1337","Description":"Butikbooks"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '04665763-7a72-11ec-bf9b-e4029bed7faa',
  '1171',
  'Made in Russia',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"04665763-7a72-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"1171","Description":"Made in Russia"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fbc5b637-1b71-11ec-8307-b870f4ab971a',
  '93',
  'Китобдор нашр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fbc5b637-1b71-11ec-8307-b870f4ab971a","DeletionMark":"false","Code":"93","Description":"Китобдор нашр"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '745cab5f-aa08-11ed-803a-f8633fc0c19a',
  '1382',
  'Китоб нашр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"745cab5f-aa08-11ed-803a-f8633fc0c19a","DeletionMark":"false","Code":"1382","Description":"Китоб нашр"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '29290e51-9c65-11ed-8032-f8633fc0c19a',
  '1377',
  'Made in Spain',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"29290e51-9c65-11ed-8032-f8633fc0c19a","DeletionMark":"false","Code":"1377","Description":"Made in Spain"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e32fcb64-68a6-11ed-801c-f8633fc0c19a',
  '1354',
  'Nasim Kutub',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e32fcb64-68a6-11ed-801c-f8633fc0c19a","DeletionMark":"false","Code":"1354","Description":"Nasim Kutub"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2f4960a2-1c59-11ec-9bc9-f8633fc0c19a',
  '110',
  'Cho''lpon nomidagi nashriyot-matba ijodiy uyi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f4960a2-1c59-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"110","Description":"Cho''lpon nomidagi nashriyot-matba ijodiy uyi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dbe32866-1838-11ec-9bc9-f8633fc0c19a',
  '49',
  'Камалак',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dbe32866-1838-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"49","Description":"Камалак"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd1b61ef9-4f70-11ec-bfd8-f8633fc0c19a',
  '358',
  'Илм-зиё-заковат',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d1b61ef9-4f70-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"358","Description":"Илм-зиё-заковат"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '35f37da5-b1ec-11ed-803d-f8633fc0c19a',
  '1383',
  'Yashil yaproq nashr-matbaa uyi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"35f37da5-b1ec-11ed-803d-f8633fc0c19a","DeletionMark":"false","Code":"1383","Description":"Yashil yaproq nashr-matbaa uyi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '75c03071-6961-11ec-bf97-e4029bed7faa',
  '397',
  'Oltin-nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"75c03071-6961-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"397","Description":"Oltin-nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '712fa479-7bbe-11ee-a9ae-f8633fc0c19a',
  '1444',
  'Bukhara Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"712fa479-7bbe-11ee-a9ae-f8633fc0c19a","DeletionMark":"false","Code":"1444","Description":"Bukhara Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '62527928-ed42-11ec-bfed-10e7c6e34316',
  '1286',
  'iBook',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"62527928-ed42-11ec-bfed-10e7c6e34316","DeletionMark":"false","Code":"1286","Description":"iBook"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a93c00b4-18fb-11ec-9bc9-f8633fc0c19a',
  '62',
  'Tamaddun',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a93c00b4-18fb-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"62","Description":"Tamaddun"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a81cb9c0-67b9-11ec-bf97-e4029bed7faa',
  '387',
  'Sharq-Ziyo-Zakovat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a81cb9c0-67b9-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"387","Description":"Sharq-Ziyo-Zakovat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd8942668-3b1a-11ec-bfd7-f8633fc0c19a',
  '310',
  'Ёшлар матбуоти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d8942668-3b1a-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"310","Description":"Ёшлар матбуоти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2be926c7-71dc-11ec-bf97-e4029bed7faa',
  '1118',
  'Hemani-(Pokiston)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2be926c7-71dc-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1118","Description":"Hemani-(Pokiston)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5e9abc11-8245-11ec-bfdc-f8633fc0c19a',
  '1198',
  'DIP impeks',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5e9abc11-8245-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1198","Description":"DIP impeks"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3a429a86-b329-11ed-803e-f8633fc0c19a',
  '1385',
  'Akdem Yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3a429a86-b329-11ed-803e-f8633fc0c19a","DeletionMark":"false","Code":"1385","Description":"Akdem Yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c65b6465-6621-11ec-bfda-f8633fc0c19a',
  '381',
  'Kamalak-press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c65b6465-6621-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"381","Description":"Kamalak-press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '46438f5b-6b92-11ec-b9f6-d8f3bc78ffb2',
  '406',
  'Bayoz',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"46438f5b-6b92-11ec-b9f6-d8f3bc78ffb2","DeletionMark":"false","Code":"406","Description":"Bayoz"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dddc8678-e4e7-11ee-a9f5-10e7c6e34316',
  '1467',
  'Sarmoya books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dddc8678-e4e7-11ee-a9f5-10e7c6e34316","DeletionMark":"false","Code":"1467","Description":"Sarmoya books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '43c4d91e-4495-11ed-800b-f8633fc0c19a',
  '1339',
  'Tavfiqnashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"43c4d91e-4495-11ed-800b-f8633fc0c19a","DeletionMark":"false","Code":"1339","Description":"Tavfiqnashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4417a54d-16a4-11ec-b8e4-dcf50579cf96',
  '29',
  'Академнашр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4417a54d-16a4-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"29","Description":"Академнашр"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '98ff273a-18f0-11ec-9bc9-f8633fc0c19a',
  '59',
  'Ziyo nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"98ff273a-18f0-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"59","Description":"Ziyo nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7173c4ba-e665-11ed-8059-f8633fc0c19a',
  '1404',
  'Misbah nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7173c4ba-e665-11ed-8059-f8633fc0c19a","DeletionMark":"false","Code":"1404","Description":"Misbah nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7424ecec-1922-11ec-9bc9-f8633fc0c19a',
  '70',
  'Зукко китобхон',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7424ecec-1922-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"70","Description":"Зукко китобхон"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dcd6e465-bdb2-11ed-8041-f8633fc0c19a',
  '1389',
  'Portfolio',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dcd6e465-bdb2-11ed-8041-f8633fc0c19a","DeletionMark":"false","Code":"1389","Description":"Portfolio"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd1379826-9979-11ed-8031-f8633fc0c19a',
  '1376',
  'Simon & Schuster UK',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d1379826-9979-11ed-8031-f8633fc0c19a","DeletionMark":"false","Code":"1376","Description":"Simon & Schuster UK"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3d0e87a4-6b11-11ed-801c-f8633fc0c19a',
  '1356',
  'Faktor books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3d0e87a4-6b11-11ed-801c-f8633fc0c19a","DeletionMark":"false","Code":"1356","Description":"Faktor books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '744acff9-6f80-11ec-bf97-e4029bed7faa',
  '1105',
  'Huzur Nesriyati',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"744acff9-6f80-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1105","Description":"Huzur Nesriyati"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e1f22b67-5454-11ee-a989-f8633fc0c19a',
  '1440',
  'Nurli dunyo nashriyot uyi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e1f22b67-5454-11ee-a989-f8633fc0c19a","DeletionMark":"false","Code":"1440","Description":"Nurli dunyo nashriyot uyi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e1359441-3a0f-11ec-bfd6-f8633fc0c19a',
  '302',
  'Fan ziyosi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e1359441-3a0f-11ec-bfd6-f8633fc0c19a","DeletionMark":"false","Code":"302","Description":"Fan ziyosi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4f5687bf-b7e3-11ed-803e-f8633fc0c19a',
  '1387',
  'Zumar books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4f5687bf-b7e3-11ed-803e-f8633fc0c19a","DeletionMark":"false","Code":"1387","Description":"Zumar books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8d515b2e-80e2-11ec-bf9b-e4029bed7faa',
  '1191',
  'Татаристон(Қозон)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8d515b2e-80e2-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"1191","Description":"Татаристон(Қозон)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dd851630-1877-11ec-9bc9-f8633fc0c19a',
  '54',
  'Qaldirg''och nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dd851630-1877-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"54","Description":"Qaldirg''och nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '23ac9c13-ed74-11ec-bfed-10e7c6e34316',
  '1288',
  'Alif',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"23ac9c13-ed74-11ec-bfed-10e7c6e34316","DeletionMark":"false","Code":"1288","Description":"Alif"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fcac8170-74fe-11ec-bf97-e4029bed7faa',
  '1148',
  'Nishon group',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fcac8170-74fe-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1148","Description":"Nishon group"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '646f0e4b-e71b-11ed-8059-f8633fc0c19a',
  '1405',
  'Made in Saudia Arabia',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"646f0e4b-e71b-11ed-8059-f8633fc0c19a","DeletionMark":"false","Code":"1405","Description":"Made in Saudia Arabia"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9965040b-67b7-11ec-bf97-e4029bed7faa',
  '386',
  'Хилол Нашр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9965040b-67b7-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"386","Description":"Хилол Нашр"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4bf9ff6d-a119-11ec-bfe1-f8633fc0c19a',
  '1246',
  'Credo Print Group',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4bf9ff6d-a119-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1246","Description":"Credo Print Group"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '028362fa-d5db-11ed-8050-f8633fc0c19a',
  '1398',
  'The College Panda',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"028362fa-d5db-11ed-8050-f8633fc0c19a","DeletionMark":"false","Code":"1398","Description":"The College Panda"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '635c4c7e-1c24-11ec-9bc9-f8633fc0c19a',
  '101',
  'Avtohamroh',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"635c4c7e-1c24-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"101","Description":"Avtohamroh"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f363ad82-fb3b-11ef-aaf7-f8633fc0c19a',
  '1521',
  'Novda nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f363ad82-fb3b-11ef-aaf7-f8633fc0c19a","DeletionMark":"false","Code":"1521","Description":"Novda nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b3dfbc6a-6d01-11ef-aa54-f8633fc0c19a',
  '1487',
  'Turon zamin nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b3dfbc6a-6d01-11ef-aa54-f8633fc0c19a","DeletionMark":"false","Code":"1487","Description":"Turon zamin nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bfe396bd-7141-11ec-bf97-e4029bed7faa',
  '1113',
  'Made in Egypt',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bfe396bd-7141-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1113","Description":"Made in Egypt"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b0076cb1-6f7c-11ec-bf97-e4029bed7faa',
  '1104',
  'Al-Huda',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b0076cb1-6f7c-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1104","Description":"Al-Huda"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '10330907-e5b2-11ed-8059-f8633fc0c19a',
  '1400',
  'Dakwah Corner Bookstore',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"10330907-e5b2-11ed-8059-f8633fc0c19a","DeletionMark":"false","Code":"1400","Description":"Dakwah Corner Bookstore"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b30e413c-e5b3-11ed-8059-f8633fc0c19a',
  '1401',
  'Gildan Media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b30e413c-e5b3-11ed-8059-f8633fc0c19a","DeletionMark":"false","Code":"1401","Description":"Gildan Media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1cb9b89c-faa6-11ec-bff1-10e7c6e34316',
  '1318',
  'Зиё нашр-матбаа',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1cb9b89c-faa6-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1318","Description":"Зиё нашр-матбаа"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '52461e4a-33e5-11ec-bfd5-f8633fc0c197',
  '279',
  'O''zbekiston NMIU',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"52461e4a-33e5-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"279","Description":"O''zbekiston NMIU"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '606fde39-3942-11ec-bfd6-f8633fc0c19a',
  '300',
  'Tong press print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"606fde39-3942-11ec-bfd6-f8633fc0c19a","DeletionMark":"false","Code":"300","Description":"Tong press print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8092fe2d-6089-11f0-ab86-10e7c6e34316',
  '1535',
  '"Buxara Poligraf" MCHJ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8092fe2d-6089-11f0-ab86-10e7c6e34316","DeletionMark":"false","Code":"1535","Description":"\"Buxara Poligraf\" MCHJ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9eb57ab3-67c0-11ec-bf97-e4029bed7faa',
  '389',
  'Azon kitoblari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9eb57ab3-67c0-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"389","Description":"Azon kitoblari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c05e3040-8254-11ec-bfdc-f8633fc0c19a',
  '1200',
  'Aocheng',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c05e3040-8254-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1200","Description":"Aocheng"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f0882430-6de6-11ec-bf97-e4029bed7faa',
  '413',
  'Al-Azhar',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f0882430-6de6-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"413","Description":"Al-Azhar"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '20003f8f-19bf-11ef-aa21-10e7c6e34316',
  '1478',
  'Huzur Nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"20003f8f-19bf-11ef-aa21-10e7c6e34316","DeletionMark":"false","Code":"1478","Description":"Huzur Nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cb1eb44a-43fa-11ee-a97b-f8633fc0c19a',
  '1426',
  'Zumar nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cb1eb44a-43fa-11ee-a97b-f8633fc0c19a","DeletionMark":"false","Code":"1426","Description":"Zumar nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e1b8aa71-a0f3-11ec-bfe1-f8633fc0c19a',
  '1245',
  'Azmir print nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e1b8aa71-a0f3-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1245","Description":"Azmir print nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e1156900-1aaf-11f0-ab21-f8633fc0c19a',
  '1527',
  'Инсон нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e1156900-1aaf-11f0-ab21-f8633fc0c19a","DeletionMark":"false","Code":"1527","Description":"Инсон нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '644402b0-ffd9-11ee-aa0b-10e7c6e34316',
  '1475',
  'Vohdil G''alla Barakasi nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"644402b0-ffd9-11ee-aa0b-10e7c6e34316","DeletionMark":"false","Code":"1475","Description":"Vohdil G''alla Barakasi nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7dfb8e08-1456-11ec-b8e4-dcf50579cf96',
  '8',
  'Noshirlik Yog''dusi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7dfb8e08-1456-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"8","Description":"Noshirlik Yog''dusi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4516b5c1-2b27-11f0-ab37-000ec89efa27',
  '1530',
  '"Yog''du"',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4516b5c1-2b27-11f0-ab37-000ec89efa27","DeletionMark":"false","Code":"1530","Description":"\"Yog''du\""}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7ba18b18-a3cf-11ee-a9c4-10e7c6e34316',
  '1456',
  'Nido nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7ba18b18-a3cf-11ee-a9c4-10e7c6e34316","DeletionMark":"false","Code":"1456","Description":"Nido nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '738e60a9-1829-11ec-9bc9-f8633fc0c19a',
  '46',
  'AZON kitoblari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"738e60a9-1829-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"46","Description":"AZON kitoblari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '738e609b-1829-11ec-9bc9-f8633fc0c19a',
  '43',
  'SPECTRUM',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"738e609b-1829-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"43","Description":"SPECTRUM"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '097d99f9-f0ef-11ef-aaeb-f8633fc0c19a',
  '1518',
  'Dunyo nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"097d99f9-f0ef-11ef-aaeb-f8633fc0c19a","DeletionMark":"false","Code":"1518","Description":"Dunyo nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bc885fa4-1c4f-11ec-80af-fe2af18ed11b',
  '116',
  'NAMANGAN nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bc885fa4-1c4f-11ec-80af-fe2af18ed11b","DeletionMark":"false","Code":"116","Description":"NAMANGAN nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bc885f95-1c4f-11ec-80af-fe2af18ed11b',
  '111',
  'ART FLEX',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bc885f95-1c4f-11ec-80af-fe2af18ed11b","DeletionMark":"false","Code":"111","Description":"ART FLEX"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bc885fab-1c4f-11ec-80af-fe2af18ed11b',
  '119',
  'Lingua',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bc885fab-1c4f-11ec-80af-fe2af18ed11b","DeletionMark":"false","Code":"119","Description":"Lingua"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '34542a8f-79e5-11ec-bf9b-e4029bed7faa',
  '1170',
  'Мерос',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"34542a8f-79e5-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"1170","Description":"Мерос"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'acfece09-7f35-11ec-8260-8056f2eb3d96',
  '1185',
  'Made in A.R.E',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"acfece09-7f35-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"1185","Description":"Made in A.R.E"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '50aebe9e-7f51-11ec-8260-8056f2eb3d96',
  '1187',
  'the book',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"50aebe9e-7f51-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"1187","Description":"the book"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7b171aa7-6715-11ec-bf97-e4029bed7faa',
  '385',
  'Тошкент ислом университети нашриёт-матбаа бирлашмаси',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7b171aa7-6715-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"385","Description":"Тошкент ислом университети нашриёт-матбаа бирлашмаси"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0b37612a-729e-11ec-bf97-e4029bed7faa',
  '1124',
  'Made in India',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0b37612a-729e-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1124","Description":"Made in India"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e1f4bb8c-7f76-11ec-8260-8056f2eb3d96',
  '1190',
  'Ajans',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e1f4bb8c-7f76-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"1190","Description":"Ajans"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '562c1045-1dd9-11ec-9bc9-f8633fc0c19a',
  '141',
  'Dizayn-Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"562c1045-1dd9-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"141","Description":"Dizayn-Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6dff672b-1472-11ec-b8e4-dcf50579cf96',
  '13',
  'Тошкент',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6dff672b-1472-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"13","Description":"Тошкент"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '642cec5b-650a-11ef-aa4f-f8633fc0c19a',
  '1485',
  'Iftixor-Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"642cec5b-650a-11ef-aa4f-f8633fc0c19a","DeletionMark":"false","Code":"1485","Description":"Iftixor-Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6533300c-c909-11ef-a5c9-d8f3bc78ffb2',
  '1504',
  'Info Capital Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6533300c-c909-11ef-a5c9-d8f3bc78ffb2","DeletionMark":"false","Code":"1504","Description":"Info Capital Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6c27fcc1-190b-11ec-9bc9-f8633fc0c19a',
  '66',
  'Info Capital Group',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6c27fcc1-190b-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"66","Description":"Info Capital Group"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '07deecb5-b7e2-11ed-803e-f8633fc0c19a',
  '1386',
  'Vohdil G''alla Barakasi naashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"07deecb5-b7e2-11ed-803e-f8633fc0c19a","DeletionMark":"false","Code":"1386","Description":"Vohdil G''alla Barakasi naashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8082988f-1a99-11ec-a467-b870f4ab971a',
  '84',
  'Адабиёт учқунлари',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8082988f-1a99-11ec-a467-b870f4ab971a","DeletionMark":"false","Code":"84","Description":"Адабиёт учқунлари"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1b99bfe2-21ae-11ec-9bcd-f8633fc0c197',
  '180',
  'Прайм',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1b99bfe2-21ae-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"180","Description":"Прайм"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e159bb1b-1e81-11ec-832b-b870f4ab971a',
  '155',
  'BAYOZ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e159bb1b-1e81-11ec-832b-b870f4ab971a","DeletionMark":"false","Code":"155","Description":"BAYOZ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd8590ccf-161b-11ec-b8e4-dcf50579cf96',
  '25',
  'Турон-Иқбол',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d8590ccf-161b-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"25","Description":"Турон-Иқбол"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c5d1cb3e-5e26-11ec-bfd9-f8633fc0c19a',
  '373',
  'Наврўз',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c5d1cb3e-5e26-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"373","Description":"Наврўз"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5b221190-6712-11ec-bf97-e4029bed7faa',
  '384',
  'Mehridaryo',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5b221190-6712-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"384","Description":"Mehridaryo"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b50be8cf-738e-11ec-bf97-e4029bed7faa',
  '1138',
  'Semurg'' Media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b50be8cf-738e-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1138","Description":"Semurg'' Media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3be3e0e6-69fc-11ec-bf97-e4029bed7faa',
  '401',
  'Meriyus',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3be3e0e6-69fc-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"401","Description":"Meriyus"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '331d1a54-1aa8-11ec-9bc9-f8633fc0c19a',
  '89',
  'Чўлпон номидаги нашриёт - матбаа ижодий уйи',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"331d1a54-1aa8-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"89","Description":"Чўлпон номидаги нашриёт - матбаа ижодий уйи"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6dff6708-1472-11ec-b8e4-dcf50579cf96',
  '12',
  'Мухаррир нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6dff6708-1472-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"12","Description":"Мухаррир нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '15b1a67c-05f0-11ee-806b-f8633fc0c19a',
  '1409',
  'Тошкент 1994',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"15b1a67c-05f0-11ee-806b-f8633fc0c19a","DeletionMark":"false","Code":"1409","Description":"Тошкент 1994"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6dff6734-1472-11ec-b8e4-dcf50579cf96',
  '14',
  'Наманган',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6dff6734-1472-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"14","Description":"Наманган"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3885446e-1c67-11ec-9bc9-f8633fc0c19a',
  '120',
  'Compass ELT',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3885446e-1c67-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"120","Description":"Compass ELT"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3dc817b5-695c-11ec-bf97-e4029bed7faa',
  '396',
  'Мовароуннаҳр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3dc817b5-695c-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"396","Description":"Мовароуннаҳр"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7a6cbb33-6fb6-11ec-bf97-e4029bed7faa',
  '1109',
  'Ravza yayinlari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7a6cbb33-6fb6-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1109","Description":"Ravza yayinlari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e57208a7-17b4-11ec-9bc9-f8633fc0c19a',
  '41',
  'O''zbekiston milliy ensiklopediyasi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e57208a7-17b4-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"41","Description":"O''zbekiston milliy ensiklopediyasi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2cd8c4e5-17a8-11ec-9bc9-f8633fc0c19a',
  '38',
  'QAQNUS MEDIA',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2cd8c4e5-17a8-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"38","Description":"QAQNUS MEDIA"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c1164be6-2695-11ec-bfcf-f8633fc0c19a',
  '221',
  'Имом Бухорий халқаро маркази',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c1164be6-2695-11ec-bfcf-f8633fc0c19a","DeletionMark":"false","Code":"221","Description":"Имом Бухорий халқаро маркази"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c3742a78-25a4-11ec-bfce-f8633fc0c19a',
  '212',
  'Тошкент ислом университети',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c3742a78-25a4-11ec-bfce-f8633fc0c19a","DeletionMark":"false","Code":"212","Description":"Тошкент ислом университети"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '915c61b6-f923-11ec-bff1-10e7c6e34316',
  '1312',
  'Cornerstone',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"915c61b6-f923-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1312","Description":"Cornerstone"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6bd468ce-6a1d-11ec-bf97-e4029bed7faa',
  '404',
  '<<Irfonnashr>>',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6bd468ce-6a1d-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"404","Description":"<<Irfonnashr>>"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dbe3286e-1838-11ec-9bc9-f8633fc0c19a',
  '50',
  'BAYOZ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dbe3286e-1838-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"50","Description":"BAYOZ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '98ff276a-18f0-11ec-9bc9-f8633fc0c19a',
  '61',
  'G''afur G''ulom nomidagi nshriyot-matbaa ijodiy uyi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"98ff276a-18f0-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"61","Description":"G''afur G''ulom nomidagi nshriyot-matbaa ijodiy uyi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6c27fccb-190b-11ec-9bc9-f8633fc0c19a',
  '68',
  'Yangiyul Poligraph Service',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6c27fccb-190b-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"68","Description":"Yangiyul Poligraph Service"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dd851644-1877-11ec-9bc9-f8633fc0c19a',
  '57',
  'KAMALAK-PRESS',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dd851644-1877-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"57","Description":"KAMALAK-PRESS"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cd410e55-7692-11ec-bf9a-e4029bed7faa',
  '1155',
  'Tekin Kitabevi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cd410e55-7692-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1155","Description":"Tekin Kitabevi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '44698dc0-2694-11ec-bfcf-f8633fc0c19a',
  '218',
  'Zilol Buloq',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"44698dc0-2694-11ec-bfcf-f8633fc0c19a","DeletionMark":"false","Code":"218","Description":"Zilol Buloq"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '642c5001-211d-11ec-9bcc-f8633fc0c197',
  '178',
  'Азбука',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"642c5001-211d-11ec-9bcc-f8633fc0c197","DeletionMark":"false","Code":"178","Description":"Азбука"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '445d1986-67b2-11f0-ab8f-10e7c6e34316',
  '1536',
  'Tafsir books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"445d1986-67b2-11f0-ab8f-10e7c6e34316","DeletionMark":"false","Code":"1536","Description":"Tafsir books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '76587da3-93d6-11ec-bfde-f8633fc0c19a',
  '1236',
  'Product of Spain',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"76587da3-93d6-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"1236","Description":"Product of Spain"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b419c508-19c2-11ec-9bc9-f8633fc0c19a',
  '79',
  'Hilol Media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b419c508-19c2-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"79","Description":"Hilol Media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '76acdbfa-d58d-11ec-bfe8-f8633fc0c19a',
  '1284',
  'Zheng Hao',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"76acdbfa-d58d-11ec-bfe8-f8633fc0c19a","DeletionMark":"false","Code":"1284","Description":"Zheng Hao"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7719151d-73ab-11ec-bf97-e4029bed7faa',
  '1141',
  'Deli',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7719151d-73ab-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1141","Description":"Deli"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fc5ae530-7430-11ec-bf97-e4029bed7faa',
  '1143',
  'Exact',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fc5ae530-7430-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1143","Description":"Exact"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '38854484-1c67-11ec-9bc9-f8633fc0c19a',
  '124',
  'Macmillan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"38854484-1c67-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"124","Description":"Macmillan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '16498f38-3742-11ec-b9eb-d8f3bc78ffb2',
  '297',
  'Sleeping beauty',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"16498f38-3742-11ec-b9eb-d8f3bc78ffb2","DeletionMark":"false","Code":"297","Description":"Sleeping beauty"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '31789450-1a0a-11ec-9bc9-f8633fc0c19a',
  '83',
  'Алишер Навоий номидаги Ўзбекистон Миллий кутубхонаси нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"31789450-1a0a-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"83","Description":"Алишер Навоий номидаги Ўзбекистон Миллий кутубхонаси нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e52ca464-1a9e-11ec-a467-b870f4ab971a',
  '88',
  'Spectrum Mediya Graup',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e52ca464-1a9e-11ec-a467-b870f4ab971a","DeletionMark":"false","Code":"88","Description":"Spectrum Mediya Graup"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6c27fcdc-190b-11ec-9bc9-f8633fc0c19a',
  '69',
  'Ғофир Ғулом номидаги нашриёт-матбаа ижодий уйи',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6c27fcdc-190b-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"69","Description":"Ғофир Ғулом номидаги нашриёт-матбаа ижодий уйи"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fbc5b654-1b71-11ec-8307-b870f4ab971a',
  '95',
  'DAVR PRESS',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fbc5b654-1b71-11ec-8307-b870f4ab971a","DeletionMark":"false","Code":"95","Description":"DAVR PRESS"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '63c67f16-1c2f-11ec-9bc9-f8633fc0c19a',
  '103',
  'Yuridik adabiyotlar publish',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"63c67f16-1c2f-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"103","Description":"Yuridik adabiyotlar publish"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6dff6704-1472-11ec-b8e4-dcf50579cf96',
  '11',
  'Истиқлол нури',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6dff6704-1472-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"11","Description":"Истиқлол нури"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '87729d83-745a-11f0-aba2-10e7c6e34316',
  '1537',
  'Imperial print MCHJ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"87729d83-745a-11f0-aba2-10e7c6e34316","DeletionMark":"false","Code":"1537","Description":"Imperial print MCHJ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2f496097-1c59-11ec-9bc9-f8633fc0c19a',
  '108',
  'Toshkent -2018',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f496097-1c59-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"108","Description":"Toshkent -2018"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '38854476-1c67-11ec-9bc9-f8633fc0c19a',
  '121',
  'Express Publishing',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"38854476-1c67-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"121","Description":"Express Publishing"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bc885f7c-1c4f-11ec-80af-fe2af18ed11b',
  '106',
  'QALDIRG''OCH',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bc885f7c-1c4f-11ec-80af-fe2af18ed11b","DeletionMark":"false","Code":"106","Description":"QALDIRG''OCH"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3885448c-1c67-11ec-9bc9-f8633fc0c19a',
  '125',
  'OXFORD University Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3885448c-1c67-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"125","Description":"OXFORD University Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '38854496-1c67-11ec-9bc9-f8633fc0c19a',
  '126',
  'Longman',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"38854496-1c67-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"126","Description":"Longman"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '43629d97-6ed1-11ec-bf97-e4029bed7faa',
  '1101',
  'Мадина-Босма',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"43629d97-6ed1-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1101","Description":"Мадина-Босма"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '82b28a35-caf7-11ed-8049-f8633fc0c19a',
  '1396',
  'Teacher Created Resources',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"82b28a35-caf7-11ed-8049-f8633fc0c19a","DeletionMark":"false","Code":"1396","Description":"Teacher Created Resources"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '30a83c84-6711-11ec-bf97-e4029bed7faa',
  '383',
  'Azmir nashr prent',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"30a83c84-6711-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"383","Description":"Azmir nashr prent"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0b86fb28-fbc0-11ed-8065-f8633fc0c19a',
  '1408',
  'Bootikbooks',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0b86fb28-fbc0-11ed-8065-f8633fc0c19a","DeletionMark":"false","Code":"1408","Description":"Bootikbooks"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '535d490a-7751-11f0-a6ce-d8f3bc78ffb2',
  '1539',
  'NAMMTI-POLIGRAF-PRESS',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"535d490a-7751-11f0-a6ce-d8f3bc78ffb2","DeletionMark":"false","Code":"1539","Description":"NAMMTI-POLIGRAF-PRESS"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '63ee2326-774e-11f0-a6ce-d8f3bc78ffb2',
  '1538',
  'Print granit',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"63ee2326-774e-11f0-a6ce-d8f3bc78ffb2","DeletionMark":"false","Code":"1538","Description":"Print granit"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '30e12a01-1de3-11ec-9bc9-f8633fc0c19a',
  '144',
  'HeadBook',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"30e12a01-1de3-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"144","Description":"HeadBook"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '70a4d3cb-6f90-11ef-a543-d8f3bc78ffb2',
  '1489',
  'Mashrab nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"70a4d3cb-6f90-11ef-a543-d8f3bc78ffb2","DeletionMark":"false","Code":"1489","Description":"Mashrab nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6bd468cf-6a1d-11ec-bf97-e4029bed7faa',
  '405',
  '<<Irfonnashr>>',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6bd468cf-6a1d-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"405","Description":"<<Irfonnashr>>"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'eca2625c-2ff3-11ec-b8f2-dcf50579cf96',
  '242',
  'Москва',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"eca2625c-2ff3-11ec-b8f2-dcf50579cf96","DeletionMark":"false","Code":"242","Description":"Москва"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '85d58c5b-21c7-11ec-9bcd-f8633fc0c197',
  '184',
  'Манн,Иванов и Фербер',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"85d58c5b-21c7-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"184","Description":"Манн,Иванов и Фербер"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3a405a6a-51fd-11ee-a985-f8633fc0c19a',
  '1435',
  'Broadway Book New York',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3a405a6a-51fd-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1435","Description":"Broadway Book New York"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b2a33ff4-c579-11ee-a9ea-10e7c6e34316',
  '1459',
  'Издательский дом "Нева"',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b2a33ff4-c579-11ee-a9ea-10e7c6e34316","DeletionMark":"false","Code":"1459","Description":"Издательский дом \"Нева\""}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ea055f43-1dfc-11ec-9bc9-f8633fc0c19a',
  '148',
  'Muxr-Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ea055f43-1dfc-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"148","Description":"Muxr-Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c37f778f-504e-11ed-800f-f8633fc0c19a',
  '1343',
  'Random Hause',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c37f778f-504e-11ed-800f-f8633fc0c19a","DeletionMark":"false","Code":"1343","Description":"Random Hause"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ce22e234-1e7a-11ec-9bc9-f8633fc0c19a',
  '153',
  'Yosh Kuch Press Matbuoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce22e234-1e7a-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"153","Description":"Yosh Kuch Press Matbuoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e2243c25-7086-11ec-bf97-e4029bed7faa',
  '1111',
  'Бишкек',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e2243c25-7086-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1111","Description":"Бишкек"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3e5113b0-7132-11ed-801e-f8633fc0c19a',
  '1361',
  'Matrix',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3e5113b0-7132-11ed-801e-f8633fc0c19a","DeletionMark":"false","Code":"1361","Description":"Matrix"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5bf9bdac-1ea4-11ec-9bc9-f8633fc0c19a',
  '158',
  'Lesson Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5bf9bdac-1ea4-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"158","Description":"Lesson Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e811e18f-1df9-11ec-887a-b870f4ab971a',
  '149',
  'BUXORO',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e811e18f-1df9-11ec-887a-b870f4ab971a","DeletionMark":"false","Code":"149","Description":"BUXORO"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c52716bd-1ec4-11ec-9bc9-f8633fc0c19a',
  '161',
  'Musiqa',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c52716bd-1ec4-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"161","Description":"Musiqa"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e987eda0-03fa-11ed-bff6-10e7c6e34316',
  '1323',
  'Луч',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e987eda0-03fa-11ed-bff6-10e7c6e34316","DeletionMark":"false","Code":"1323","Description":"Луч"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '415f5b85-72c6-11ec-bf97-e4029bed7faa',
  '1131',
  'Mumbai',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"415f5b85-72c6-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1131","Description":"Mumbai"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6ac035a3-7517-11ec-bf97-e4029bed7faa',
  '1149',
  'ALFA',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6ac035a3-7517-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1149","Description":"ALFA"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd9d99f52-71d3-11ec-bf97-e4029bed7faa',
  '1115',
  'As Sunna',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d9d99f52-71d3-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1115","Description":"As Sunna"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c17b8948-7859-11ec-bf9a-e4029bed7faa',
  '1165',
  'Media-Mania',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c17b8948-7859-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1165","Description":"Media-Mania"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c57ecb78-7387-11ec-bf97-e4029bed7faa',
  '1136',
  'Ixlos.uz',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c57ecb78-7387-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1136","Description":"Ixlos.uz"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '06037e12-73ac-11ec-bf97-e4029bed7faa',
  '1142',
  'Cinema.uz',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"06037e12-73ac-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1142","Description":"Cinema.uz"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b8beaf00-74f6-11ec-bf97-e4029bed7faa',
  '1147',
  'CINEMA market',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8beaf00-74f6-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1147","Description":"CINEMA market"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '66901f60-74f5-11ec-bf97-e4029bed7faa',
  '1146',
  'OHANG media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"66901f60-74f5-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1146","Description":"OHANG media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '62503c46-2003-11ec-9bc9-f8633fc0c19a',
  '171',
  'Ўқитувчи',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"62503c46-2003-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"171","Description":"Ўқитувчи"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6e3157d1-8309-11f0-abb2-10e7c6e34316',
  '1540',
  'Tarbiyachi nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6e3157d1-8309-11f0-abb2-10e7c6e34316","DeletionMark":"false","Code":"1540","Description":"Tarbiyachi nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '08217a67-0638-11ef-aa0e-10e7c6e34316',
  '1477',
  'Anorbooks',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"08217a67-0638-11ef-aa0e-10e7c6e34316","DeletionMark":"false","Code":"1477","Description":"Anorbooks"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c40eae21-887c-11f0-abb9-10e7c6e34316',
  '1541',
  'Marvan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c40eae21-887c-11f0-abb9-10e7c6e34316","DeletionMark":"false","Code":"1541","Description":"Marvan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c9a10949-8327-11ec-bfdc-f8633fc0c19a',
  '1208',
  'Dishter',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c9a10949-8327-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1208","Description":"Dishter"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7def5ddf-6df1-11ec-bf97-e4029bed7faa',
  '416',
  '«Дорул-маърифа»',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7def5ddf-6df1-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"416","Description":"«Дорул-маърифа»"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7424ed15-1922-11ec-9bc9-f8633fc0c19a',
  '72',
  'Shodlik Nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7424ed15-1922-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"72","Description":"Shodlik Nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0c30ff42-ec56-11ef-aae6-f8633fc0c19a',
  '1516',
  'Smart Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0c30ff42-ec56-11ef-aae6-f8633fc0c19a","DeletionMark":"false","Code":"1516","Description":"Smart Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd918e9b5-afc7-11ef-aaa4-f8633fc0c19a',
  '1499',
  'Nurli qalblar nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d918e9b5-afc7-11ef-aaa4-f8633fc0c19a","DeletionMark":"false","Code":"1499","Description":"Nurli qalblar nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1b99c002-21ae-11ec-9bcd-f8633fc0c197',
  '183',
  'Клуб семейного досуга',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1b99c002-21ae-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"183","Description":"Клуб семейного досуга"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '85d58c5f-21c7-11ec-9bcd-f8633fc0c197',
  '185',
  'АБ Паблишинг Трейд',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"85d58c5f-21c7-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"185","Description":"АБ Паблишинг Трейд"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '46f2f03b-8888-11ef-aa6e-f8633fc0c19a',
  '1496',
  'Toshkent-2024',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"46f2f03b-8888-11ef-aa6e-f8633fc0c19a","DeletionMark":"false","Code":"1496","Description":"Toshkent-2024"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '10f881e8-1f78-11ec-9bc9-f8633fc0c19a',
  '167',
  'Chashma Print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"10f881e8-1f78-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"167","Description":"Chashma Print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0288a2c2-2294-11ec-9bcd-f8633fc0c197',
  '187',
  'Toshkent - 2020',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0288a2c2-2294-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"187","Description":"Toshkent - 2020"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '528cd288-3bd3-11ec-bfd7-f8633fc0c19a',
  '320',
  'АСТ Москва',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"528cd288-3bd3-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"320","Description":"АСТ Москва"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2f86e210-151c-11ec-b8e4-dcf50579cf96',
  '18',
  'MERIYUS',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f86e210-151c-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"18","Description":"MERIYUS"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '79ad0dd8-9247-11f0-b0de-c289ccc8a6be',
  '1543',
  'Мунир',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"79ad0dd8-9247-11f0-b0de-c289ccc8a6be","DeletionMark":"false","Code":"1543","Description":"Мунир"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7606bc64-1b9c-11ec-9bc9-f8633fc0c19a',
  '98',
  'Узбекистан',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7606bc64-1b9c-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"98","Description":"Узбекистан"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '08569da8-5c28-11ec-bfd9-f8633fc0c19a',
  '371',
  'Penguin Random Hause',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"08569da8-5c28-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"371","Description":"Penguin Random Hause"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cfa9e2a9-3327-11ec-bfd5-f8633fc0c197',
  '278',
  'Азбука-Аттикус',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cfa9e2a9-3327-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"278","Description":"Азбука-Аттикус"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c919fd4f-7e8a-11ec-bfdc-f8633fc0c19a',
  '1183',
  'Jaico',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c919fd4f-7e8a-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1183","Description":"Jaico"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a13d4755-233e-11ec-9bcd-f8633fc0c197',
  '194',
  'Вако',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a13d4755-233e-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"194","Description":"Вако"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ccc795df-55d6-11ec-b9f1-d8f3bc78ffb2',
  '364',
  'Universal design studio',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ccc795df-55d6-11ec-b9f1-d8f3bc78ffb2","DeletionMark":"false","Code":"364","Description":"Universal design studio"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '85d58c75-21c7-11ec-9bcd-f8633fc0c197',
  '186',
  'Фламинго',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"85d58c75-21c7-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"186","Description":"Фламинго"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c7900e23-1f8b-11ec-9c27-b870f4ab971a',
  '169',
  'TURON -IQBOL',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c7900e23-1f8b-11ec-9c27-b870f4ab971a","DeletionMark":"false","Code":"169","Description":"TURON -IQBOL"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1b99bff6-21ae-11ec-9bcd-f8633fc0c197',
  '182',
  'АСТ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1b99bff6-21ae-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"182","Description":"АСТ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9acbf5bb-21a1-11ec-9bcd-f8633fc0c197',
  '179',
  'Попурри',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9acbf5bb-21a1-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"179","Description":"Попурри"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7eea9697-3bc8-11ec-bfd7-f8633fc0c19a',
  '312',
  'Harper Business',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7eea9697-3bc8-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"312","Description":"Harper Business"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ebd7190a-a59e-11ec-bfe1-f8633fc0c19a',
  '1258',
  'Манн, Иванов и Фербер (МИФ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ebd7190a-a59e-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1258","Description":"Манн, Иванов и Фербер (МИФ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd039b0fe-c907-11ef-a5c9-d8f3bc78ffb2',
  '1503',
  'Инновацион ривожланиш нашриёт-матбаа уйи',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d039b0fe-c907-11ef-a5c9-d8f3bc78ffb2","DeletionMark":"false","Code":"1503","Description":"Инновацион ривожланиш нашриёт-матбаа уйи"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c0d9b4a3-23fc-11ec-9bcd-f8633fc0c197',
  '202',
  'Istiqlol Nuri',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c0d9b4a3-23fc-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"202","Description":"Istiqlol Nuri"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '07291ff6-977d-11f0-abc9-10e7c6e34316',
  '1544',
  'Qoya nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"07291ff6-977d-11f0-abc9-10e7c6e34316","DeletionMark":"false","Code":"1544","Description":"Qoya nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5cb0dd30-9787-11f0-abc9-10e7c6e34316',
  '1545',
  'A1 Nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5cb0dd30-9787-11f0-abc9-10e7c6e34316","DeletionMark":"false","Code":"1545","Description":"A1 Nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f63519ba-978d-11f0-abc9-10e7c6e34316',
  '1546',
  'Gold Print Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f63519ba-978d-11f0-abc9-10e7c6e34316","DeletionMark":"false","Code":"1546","Description":"Gold Print Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4417a546-16a4-11ec-b8e4-dcf50579cf96',
  '27',
  'Ғофир Ғулом нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4417a546-16a4-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"27","Description":"Ғофир Ғулом нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fe52edfb-9b55-11f0-abca-10e7c6e34316',
  '1547',
  '"Sabo-Nashr" nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fe52edfb-9b55-11f0-abca-10e7c6e34316","DeletionMark":"false","Code":"1547","Description":"\"Sabo-Nashr\" nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1b8858e7-1fc6-11ee-a96a-f8633fc0c19a',
  '1411',
  'Grand Central Publishing',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1b8858e7-1fc6-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1411","Description":"Grand Central Publishing"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f70f7bd0-8370-11ec-bfdc-f8633fc0c19a',
  '1210',
  'Tahlil',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f70f7bd0-8370-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1210","Description":"Tahlil"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd6592040-f955-11ed-8065-f8633fc0c19a',
  '1407',
  'Fan va ta''lim nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d6592040-f955-11ed-8065-f8633fc0c19a","DeletionMark":"false","Code":"1407","Description":"Fan va ta''lim nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4255828c-2550-11ee-a96d-f8633fc0c19a',
  '1421',
  'Made in Namangan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4255828c-2550-11ee-a96d-f8633fc0c19a","DeletionMark":"false","Code":"1421","Description":"Made in Namangan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7ebc25cc-775a-11ec-bf9a-e4029bed7faa',
  '1162',
  'Humo',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7ebc25cc-775a-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1162","Description":"Humo"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '274695ed-461b-11ec-bfd8-f8633fc0c19a',
  '350',
  'Bloomsbury',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"274695ed-461b-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"350","Description":"Bloomsbury"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ee3da85d-7049-11ec-bf97-e4029bed7faa',
  '1110',
  'Sajda',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ee3da85d-7049-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1110","Description":"Sajda"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '104bdbf9-660f-11ec-bfda-f8633fc0c19a',
  '380',
  'Ijod-Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"104bdbf9-660f-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"380","Description":"Ijod-Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '70cf34e7-b61d-11f0-abf5-10e7c6e34316',
  '1549',
  'Qamar nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"70cf34e7-b61d-11f0-abf5-10e7c6e34316","DeletionMark":"false","Code":"1549","Description":"Qamar nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '21ff01bb-6c19-11ee-a9a3-f8633fc0c19a',
  '1442',
  'Ensiklopediya nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"21ff01bb-6c19-11ee-a9a3-f8633fc0c19a","DeletionMark":"false","Code":"1442","Description":"Ensiklopediya nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '635be442-3292-11ec-bfd5-f8633fc0c197',
  '271',
  'Copyright',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"635be442-3292-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"271","Description":"Copyright"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'aa31ba6c-b7d1-11f0-b0de-c289ccc8a6be',
  '1551',
  'Gipatiya',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"aa31ba6c-b7d1-11f0-b0de-c289ccc8a6be","DeletionMark":"false","Code":"1551","Description":"Gipatiya"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '97c4cc3e-b7b7-11f0-b0de-c289ccc8a6be',
  '1550',
  'Xgroup Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"97c4cc3e-b7b7-11f0-b0de-c289ccc8a6be","DeletionMark":"false","Code":"1550","Description":"Xgroup Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e2906d66-3248-11ec-bfd5-f8633fc0c197',
  '261',
  'Диля',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e2906d66-3248-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"261","Description":"Диля"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '98765a42-447b-11ed-800b-f8633fc0c19a',
  '1338',
  'Tasnimbooks',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"98765a42-447b-11ed-800b-f8633fc0c19a","DeletionMark":"false","Code":"1338","Description":"Tasnimbooks"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '53fcd153-2665-11ec-b8ea-dcf50579cf96',
  '217',
  'Стрекоза',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"53fcd153-2665-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"217","Description":"Стрекоза"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '042a7054-bac8-11f0-abff-10e7c6e34316',
  '1552',
  'Britannika Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"042a7054-bac8-11f0-abff-10e7c6e34316","DeletionMark":"false","Code":"1552","Description":"Britannika Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '38854480-1c67-11ec-9bc9-f8633fc0c19a',
  '123',
  'Pearson Longman',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"38854480-1c67-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"123","Description":"Pearson Longman"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '134bd707-891e-11ee-a9b8-10e7c6e34316',
  '1445',
  'Barakot',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"134bd707-891e-11ee-a9b8-10e7c6e34316","DeletionMark":"false","Code":"1445","Description":"Barakot"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'aa4736d2-94e0-11ee-a9be-f8633fc0c19a',
  '1449',
  'Turon ilm fan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"aa4736d2-94e0-11ee-a9be-f8633fc0c19a","DeletionMark":"false","Code":"1449","Description":"Turon ilm fan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bcd9cc12-c5ff-11ec-bfe6-f8633fc0c19a',
  '1269',
  'Shosh Nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bcd9cc12-c5ff-11ec-bfe6-f8633fc0c19a","DeletionMark":"false","Code":"1269","Description":"Shosh Nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f07327e9-b2c2-11ee-a9d6-10e7c6e34316',
  '1457',
  'Sahifa nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f07327e9-b2c2-11ee-a9d6-10e7c6e34316","DeletionMark":"false","Code":"1457","Description":"Sahifa nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9d55673a-328e-11ec-bfd5-f8633fc0c197',
  '270',
  'Питер',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9d55673a-328e-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"270","Description":"Питер"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2adc8307-4829-11ec-bfd8-f8633fc0c19a',
  '351',
  'Санкт-петербургсского государственного университета',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2adc8307-4829-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"351","Description":"Санкт-петербургсского государственного университета"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4aa2954a-c5da-11f0-ac10-10e7c6e34316',
  '1553',
  'Yelkan press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4aa2954a-c5da-11f0-ac10-10e7c6e34316","DeletionMark":"false","Code":"1553","Description":"Yelkan press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd3cf562b-1aae-11f0-ab21-f8633fc0c19a',
  '1526',
  'Inson nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d3cf562b-1aae-11f0-ab21-f8633fc0c19a","DeletionMark":"false","Code":"1526","Description":"Inson nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4b0dca99-4a59-11ee-a97f-f8633fc0c19a',
  '1428',
  'Press Glocal',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4b0dca99-4a59-11ee-a97f-f8633fc0c19a","DeletionMark":"false","Code":"1428","Description":"Press Glocal"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2ea5bfde-87c4-11ef-aa6d-f8633fc0c19a',
  '1495',
  'Полифакт',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2ea5bfde-87c4-11ef-aa6d-f8633fc0c19a","DeletionMark":"false","Code":"1495","Description":"Полифакт"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '05e01a34-c780-11ec-bfe6-f8633fc0c19a',
  '1274',
  'Penguin Press-New York',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"05e01a34-c780-11ec-bfe6-f8633fc0c19a","DeletionMark":"false","Code":"1274","Description":"Penguin Press-New York"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5cb7ce16-c248-11ee-a9e6-10e7c6e34316',
  '1458',
  'Hilol studio',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5cb7ce16-c248-11ee-a9e6-10e7c6e34316","DeletionMark":"false","Code":"1458","Description":"Hilol studio"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '738e60a4-1829-11ec-9bc9-f8633fc0c19a',
  '45',
  'ИЛМ-ЗИЁ-ЗАКОВАТ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"738e60a4-1829-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"45","Description":"ИЛМ-ЗИЁ-ЗАКОВАТ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c9ad29b7-c57c-11ee-a9ea-10e7c6e34316',
  '1460',
  'ООО Феникс',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c9ad29b7-c57c-11ee-a9ea-10e7c6e34316","DeletionMark":"false","Code":"1460","Description":"ООО Феникс"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '64a7aa6b-cad4-11f0-80bd-f83dc676918f',
  '1554',
  'Millenimus Print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"64a7aa6b-cad4-11f0-80bd-f83dc676918f","DeletionMark":"false","Code":"1554","Description":"Millenimus Print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cc212a70-97c8-11ec-bfdf-f8633fc0c19a',
  '1239',
  'Тафаккур томчилари',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cc212a70-97c8-11ec-bfdf-f8633fc0c19a","DeletionMark":"false","Code":"1239","Description":"Тафаккур томчилари"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f4ce9c4c-dbb4-11ee-a9f2-10e7c6e34316',
  '1464',
  'Alixonto''ra Sog''uniy nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f4ce9c4c-dbb4-11ee-a9f2-10e7c6e34316","DeletionMark":"false","Code":"1464","Description":"Alixonto''ra Sog''uniy nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b52ca369-d0e2-11f0-ac26-10e7c6e34316',
  '1555',
  '"Muruvvatli - dil" press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b52ca369-d0e2-11f0-ac26-10e7c6e34316","DeletionMark":"false","Code":"1555","Description":"\"Muruvvatli - dil\" press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '66142675-e5ba-11ed-8059-f8633fc0c19a',
  '1403',
  'Like Book',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"66142675-e5ba-11ed-8059-f8633fc0c19a","DeletionMark":"false","Code":"1403","Description":"Like Book"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1dbecaf5-322a-11ec-bfd5-f8633fc0c197',
  '255',
  'Альпина Паблишер',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1dbecaf5-322a-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"255","Description":"Альпина Паблишер"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '313a737c-f933-11ec-bff1-10e7c6e34316',
  '1314',
  'Pearson Education',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"313a737c-f933-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1314","Description":"Pearson Education"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '18954b70-ec1c-11ee-a9f9-10e7c6e34316',
  '1474',
  'HarperCollins UK',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"18954b70-ec1c-11ee-a9f9-10e7c6e34316","DeletionMark":"false","Code":"1474","Description":"HarperCollins UK"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '23486cf9-51f9-11ee-a985-f8633fc0c19a',
  '1433',
  'Product by Page Two',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"23486cf9-51f9-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1433","Description":"Product by Page Two"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '73b57168-7dd2-11ed-8024-f8633fc0c19a',
  '1362',
  'NUR-BOOK',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"73b57168-7dd2-11ed-8024-f8633fc0c19a","DeletionMark":"false","Code":"1362","Description":"NUR-BOOK"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '38854465-1c67-11ec-9bc9-f8633fc0c19a',
  '118',
  'Compasa ELT',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"38854465-1c67-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"118","Description":"Compasa ELT"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c69cb8e1-3a4c-11ec-bfd6-f8633fc0c19a',
  '307',
  'Filip Kotler',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c69cb8e1-3a4c-11ec-bfd6-f8633fc0c19a","DeletionMark":"false","Code":"307","Description":"Filip Kotler"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2f0978e9-e5b7-11ed-8059-f8633fc0c19a',
  '1402',
  'Росмен-пресс',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f0978e9-e5b7-11ed-8059-f8633fc0c19a","DeletionMark":"false","Code":"1402","Description":"Росмен-пресс"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ed132272-3bea-11ec-bfd7-f8633fc0c19a',
  '324',
  'Издательский дом Алиф',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ed132272-3bea-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"324","Description":"Издательский дом Алиф"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'df87a3bb-cefe-11ee-a9ef-10e7c6e34316',
  '1462',
  'Yetakchi nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"df87a3bb-cefe-11ee-a9ef-10e7c6e34316","DeletionMark":"false","Code":"1462","Description":"Yetakchi nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cf12bbec-460d-11ec-bfd8-f8633fc0c19a',
  '345',
  'Katherine Tegen Book',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cf12bbec-460d-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"345","Description":"Katherine Tegen Book"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a70182e8-3235-11ec-bfd5-f8633fc0c197',
  '259',
  'Иностранка',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a70182e8-3235-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"259","Description":"Иностранка"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8d84ab93-2fab-11ef-aa28-10e7c6e34316',
  '1481',
  'Portfolio; First Edition',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8d84ab93-2fab-11ef-aa28-10e7c6e34316","DeletionMark":"false","Code":"1481","Description":"Portfolio; First Edition"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0d9b8ccb-3c84-11ec-bfd7-f8633fc0c19a',
  '326',
  'Кредо',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0d9b8ccb-3c84-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"326","Description":"Кредо"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6533ecb8-460f-11ec-bfd8-f8633fc0c19a',
  '348',
  'Hot Key Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6533ecb8-460f-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"348","Description":"Hot Key Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5d71732e-4d3c-11ec-b9f0-d8f3bc78ffb2',
  '354',
  'Iqro-nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5d71732e-4d3c-11ec-b9f0-d8f3bc78ffb2","DeletionMark":"false","Code":"354","Description":"Iqro-nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a5dd90e3-d274-11f0-ac2a-10e7c6e34316',
  '1556',
  'Farengeyt press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a5dd90e3-d274-11f0-ac2a-10e7c6e34316","DeletionMark":"false","Code":"1556","Description":"Farengeyt press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a33e7d85-1767-11ec-b8e4-dcf50579cf96',
  '36',
  'Fan nashriyjti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a33e7d85-1767-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"36","Description":"Fan nashriyjti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8865256a-1d26-11ec-b8e6-dcf50579cf96',
  '131',
  'Шербинскоя типография (Москва)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8865256a-1d26-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"131","Description":"Шербинскоя типография (Москва)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bc885f99-1c4f-11ec-80af-fe2af18ed11b',
  '113',
  'Baskent Education Publication',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bc885f99-1c4f-11ec-80af-fe2af18ed11b","DeletionMark":"false","Code":"113","Description":"Baskent Education Publication"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f14a97ae-2818-11ec-b8ea-dcf50579cf96',
  '225',
  'Нақши',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f14a97ae-2818-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"225","Description":"Нақши"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b0dfbe46-8317-11ec-bfdc-f8633fc0c19a',
  '1206',
  'ZS pen',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b0dfbe46-8317-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1206","Description":"ZS pen"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ce5ed0bc-13c3-11ec-b8e4-dcf50579cf96',
  '3',
  'Turon Zamin Ziyo',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce5ed0bc-13c3-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"3","Description":"Turon Zamin Ziyo"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e811e187-1df9-11ec-887a-b870f4ab971a',
  '147',
  'SHARQ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e811e187-1df9-11ec-887a-b870f4ab971a","DeletionMark":"false","Code":"147","Description":"SHARQ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ebb01974-29a7-11ec-b8ea-dcf50579cf96',
  '232',
  'DUHA',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ebb01974-29a7-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"232","Description":"DUHA"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ebb01977-29a7-11ec-b8ea-dcf50579cf96',
  '233',
  'Tanzil',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ebb01977-29a7-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"233","Description":"Tanzil"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b2aa7b9e-297d-11ec-b8ea-dcf50579cf96',
  '231',
  'NTY',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b2aa7b9e-297d-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"231","Description":"NTY"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f424341c-d8a1-11f0-ac37-10e7c6e34316',
  '1557',
  'Gutenberg nashriyot uyi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f424341c-d8a1-11f0-ac37-10e7c6e34316","DeletionMark":"false","Code":"1557","Description":"Gutenberg nashriyot uyi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '59e5f71f-2d97-11ec-b8ea-dcf50579cf96',
  '235',
  'Alisher Navoiy nomidagi O''zbekiston milliy kutubxonasi nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"59e5f71f-2d97-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"235","Description":"Alisher Navoiy nomidagi O''zbekiston milliy kutubxonasi nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2c35eee2-8244-11ec-bfdc-f8633fc0c19a',
  '1197',
  'Bek uz',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2c35eee2-8244-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1197","Description":"Bek uz"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3607e87a-a846-11ed-803a-f8633fc0c19a',
  '1381',
  'Penguin Random House',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3607e87a-a846-11ed-803a-f8633fc0c19a","DeletionMark":"false","Code":"1381","Description":"Penguin Random House"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b8dc3137-300d-11ec-b8f2-dcf50579cf96',
  '246',
  'Проф-Пресс',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8dc3137-300d-11ec-b8f2-dcf50579cf96","DeletionMark":"false","Code":"246","Description":"Проф-Пресс"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '26307376-242f-11ec-9bcd-f8633fc0c197',
  '206',
  'Davr nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"26307376-242f-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"206","Description":"Davr nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'afaf5987-56a3-11ec-b9f1-d8f3bc78ffb2',
  '365',
  'Safo',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"afaf5987-56a3-11ec-b9f1-d8f3bc78ffb2","DeletionMark":"false","Code":"365","Description":"Safo"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '12ae4828-6bdb-11ec-b9f6-d8f3bc78ffb2',
  '408',
  'Nestor Academic',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"12ae4828-6bdb-11ec-b9f6-d8f3bc78ffb2","DeletionMark":"false","Code":"408","Description":"Nestor Academic"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b14d2a20-6e2d-11ec-b9f6-d8f3bc78ffb2',
  '417',
  'Издательско-полиграфический творческий дом имени Чулпана',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b14d2a20-6e2d-11ec-b9f6-d8f3bc78ffb2","DeletionMark":"false","Code":"417","Description":"Издательско-полиграфический творческий дом имени Чулпана"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ed2229ca-e6d8-11f0-ac54-10e7c6e34316',
  '1558',
  'Alp',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ed2229ca-e6d8-11f0-ac54-10e7c6e34316","DeletionMark":"false","Code":"1558","Description":"Alp"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '191000f2-23fa-11ec-becf-68a3c4dbcddd',
  '204',
  'O''zbekiston Milliy kutubxonasi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"191000f2-23fa-11ec-becf-68a3c4dbcddd","DeletionMark":"false","Code":"204","Description":"O''zbekiston Milliy kutubxonasi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0f72d723-6896-11ec-bf97-e4029bed7faa',
  '392',
  'Давлат Миллий Нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0f72d723-6896-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"392","Description":"Давлат Миллий Нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c45b896b-67bb-11ec-bf97-e4029bed7faa',
  '388',
  'Наманган Нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c45b896b-67bb-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"388","Description":"Наманган Нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd94ca0c9-ebbb-11f0-ac5b-10e7c6e34316',
  '1559',
  'Yelkan press Nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d94ca0c9-ebbb-11f0-ac5b-10e7c6e34316","DeletionMark":"false","Code":"1559","Description":"Yelkan press Nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3e00cc46-eedf-11f0-80c4-f83dc676918f',
  '1560',
  'Destek Yayinlari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3e00cc46-eedf-11f0-80c4-f83dc676918f","DeletionMark":"false","Code":"1560","Description":"Destek Yayinlari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '693db890-6d29-11ec-bf97-e4029bed7faa',
  '410',
  'Санъат журнали нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"693db890-6d29-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"410","Description":"Санъат журнали нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b2aa7b93-297d-11ec-b8ea-dcf50579cf96',
  '229',
  'AYFA',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b2aa7b93-297d-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"229","Description":"AYFA"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bbac8e2b-5b39-11ec-bfd9-f8633fc0c19a',
  '369',
  'Seda Yayinlari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bbac8e2b-5b39-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"369","Description":"Seda Yayinlari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e9c5465a-f130-11f0-ac67-10e7c6e34316',
  '1561',
  'Penguin Classics',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e9c5465a-f130-11f0-ac67-10e7c6e34316","DeletionMark":"false","Code":"1561","Description":"Penguin Classics"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '81d87a3f-6fa3-11ec-bf97-e4029bed7faa',
  '1107',
  'Azim Dag''itim',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"81d87a3f-6fa3-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1107","Description":"Azim Dag''itim"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fb2110fa-71e1-11ec-bf97-e4029bed7faa',
  '1120',
  'Испания',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fb2110fa-71e1-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1120","Description":"Испания"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c5af2c90-71f8-11ec-bf97-e4029bed7faa',
  '1121',
  'Made in B.A.A',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c5af2c90-71f8-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1121","Description":"Made in B.A.A"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0c7e7b69-71fd-11ec-bf97-e4029bed7faa',
  '1123',
  'Made in Thailand',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0c7e7b69-71fd-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1123","Description":"Made in Thailand"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '60cb9acd-9b85-11f0-abca-10e7c6e34316',
  '1548',
  'Nur Turan Print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"60cb9acd-9b85-11f0-abca-10e7c6e34316","DeletionMark":"false","Code":"1548","Description":"Nur Turan Print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '25622c5b-3e42-11ec-bfd7-f8633fc0c19a',
  '333',
  'Арабистон',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"25622c5b-3e42-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"333","Description":"Арабистон"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3788dbf7-73ab-11ec-bf97-e4029bed7faa',
  '1140',
  'Велент',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3788dbf7-73ab-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1140","Description":"Велент"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2ca6b4a6-f84a-11f0-80c8-f83dc676918f',
  '1562',
  'dar Al-Marva',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2ca6b4a6-f84a-11f0-80c8-f83dc676918f","DeletionMark":"false","Code":"1562","Description":"dar Al-Marva"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'da37322e-f9c6-11f0-ac76-10e7c6e34316',
  '1563',
  'Pinwei',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"da37322e-f9c6-11f0-ac76-10e7c6e34316","DeletionMark":"false","Code":"1563","Description":"Pinwei"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7eae0771-f9ca-11f0-ac76-10e7c6e34316',
  '1564',
  'Muruvvatli-dil press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7eae0771-f9ca-11f0-ac76-10e7c6e34316","DeletionMark":"false","Code":"1564","Description":"Muruvvatli-dil press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '97a5e0ba-a421-11ec-bfe1-f8633fc0c19a',
  '1252',
  'Alba',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"97a5e0ba-a421-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1252","Description":"Alba"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '48154cb0-72a8-11ec-bf97-e4029bed7faa',
  '1128',
  'Al-Rehab (UAE)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"48154cb0-72a8-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1128","Description":"Al-Rehab (UAE)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cf613b9d-783e-11ec-bf9a-e4029bed7faa',
  '1164',
  'Made in Indonesia',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cf613b9d-783e-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1164","Description":"Made in Indonesia"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '58792b73-520d-11ee-a985-f8633fc0c19a',
  '1437',
  'Academic',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"58792b73-520d-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1437","Description":"Academic"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a9a63b47-3c73-11ec-bfd7-f8633fc0c19a',
  '325',
  'ИКД-Кредо',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a9a63b47-3c73-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"325","Description":"ИКД-Кредо"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd9008874-5142-11ee-a985-f8633fc0c19a',
  '1429',
  'The Library of America',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d9008874-5142-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1429","Description":"The Library of America"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4821c25d-e4dc-11ee-a9f5-10e7c6e34316',
  '1466',
  'CreateSpace Independent Publish',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4821c25d-e4dc-11ee-a9f5-10e7c6e34316","DeletionMark":"false","Code":"1466","Description":"CreateSpace Independent Publish"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2e9c4219-c6b4-11ec-bfe6-f8633fc0c19a',
  '1271',
  'Tashkent',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2e9c4219-c6b4-11ec-bfe6-f8633fc0c19a","DeletionMark":"false","Code":"1271","Description":"Tashkent"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd95d0ee7-0714-11f1-ac88-10e7c6e34316',
  '1565',
  'Intellekt books nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d95d0ee7-0714-11f1-ac88-10e7c6e34316","DeletionMark":"false","Code":"1565","Description":"Intellekt books nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'de22aefb-0bc2-11f1-ac8e-10e7c6e34316',
  '1566',
  'Read book nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"de22aefb-0bc2-11f1-ac8e-10e7c6e34316","DeletionMark":"false","Code":"1566","Description":"Read book nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cd220b7f-36f0-11ec-bfd5-f8633fc0c197',
  '295',
  'TAVSIR',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cd220b7f-36f0-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"295","Description":"TAVSIR"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ce22e231-1e7a-11ec-9bc9-f8633fc0c19a',
  '152',
  'Замин нашр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce22e231-1e7a-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"152","Description":"Замин нашр"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b2aa7b98-297d-11ec-b8ea-dcf50579cf96',
  '230',
  'Payam Toos Publications (Iran)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b2aa7b98-297d-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"230","Description":"Payam Toos Publications (Iran)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fa74494a-1872-11f1-aca1-10e7c6e34316',
  '1567',
  'Dizayn-Print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fa74494a-1872-11f1-aca1-10e7c6e34316","DeletionMark":"false","Code":"1567","Description":"Dizayn-Print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0ca53c1b-8bbb-11f0-abbe-10e7c6e34316',
  '1542',
  'Nurli dunyo',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0ca53c1b-8bbb-11f0-abbe-10e7c6e34316","DeletionMark":"false","Code":"1542","Description":"Nurli dunyo"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c47f9de0-20eb-11ec-9bcc-f8633fc0c197',
  '175',
  'Ташкент-2013',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c47f9de0-20eb-11ec-9bcc-f8633fc0c197","DeletionMark":"false","Code":"175","Description":"Ташкент-2013"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9b2a945e-1ad8-11f1-80cd-f83dc676918f',
  '1571',
  'Хузур Нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9b2a945e-1ad8-11f1-80cd-f83dc676918f","DeletionMark":"false","Code":"1571","Description":"Хузур Нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '18b49ade-1ad1-11f1-80cd-f83dc676918f',
  '1569',
  'Мега Басим',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"18b49ade-1ad1-11f1-80cd-f83dc676918f","DeletionMark":"false","Code":"1569","Description":"Мега Басим"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bb49650a-1ad5-11f1-80cd-f83dc676918f',
  '1570',
  'Принт Лайн',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bb49650a-1ad5-11f1-80cd-f83dc676918f","DeletionMark":"false","Code":"1570","Description":"Принт Лайн"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '44cecda5-1acf-11f1-80cd-f83dc676918f',
  '1568',
  'Ифтихор',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"44cecda5-1acf-11f1-80cd-f83dc676918f","DeletionMark":"false","Code":"1568","Description":"Ифтихор"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1bdf9e57-3250-11ec-bfd5-f8633fc0c197',
  '262',
  'Viking',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1bdf9e57-3250-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"262","Description":"Viking"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '09476b4e-6deb-11ec-bf97-e4029bed7faa',
  '415',
  'Саудия-Арабия',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"09476b4e-6deb-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"415","Description":"Саудия-Арабия"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a5773898-6eb3-11ec-bf97-e4029bed7faa',
  '421',
  'Furkan Nesriyat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a5773898-6eb3-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"421","Description":"Furkan Nesriyat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4b5bf409-f885-11ec-bff1-10e7c6e34316',
  '1310',
  'Oxford',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4b5bf409-f885-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1310","Description":"Oxford"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '391a96a8-19f5-11ec-9bc9-f8633fc0c19a',
  '82',
  'Paradigma',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"391a96a8-19f5-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"82","Description":"Paradigma"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '51549681-1dc9-11ec-9bc9-f8633fc0c19a',
  '140',
  'Рипол классик',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"51549681-1dc9-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"140","Description":"Рипол классик"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8caeb9c3-34b6-11ec-bfd5-f8633fc0c197',
  '291',
  'TASVIR',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8caeb9c3-34b6-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"291","Description":"TASVIR"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6b944a9d-3486-11ec-bfd5-f8633fc0c197',
  '283',
  'Trade Line',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6b944a9d-3486-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"283","Description":"Trade Line"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a2686b97-37d7-11ec-bfd5-f8633fc0c197',
  '299',
  'Huquq va Jamiyat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a2686b97-37d7-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"299","Description":"Huquq va Jamiyat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7d3ed895-332b-11f1-897f-ccd9accc75cb',
  '1572',
  'Sabo nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7d3ed895-332b-11f1-897f-ccd9accc75cb","DeletionMark":"false","Code":"1572","Description":"Sabo nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7b203e8a-3341-11f1-897f-ccd9accc75cb',
  '1573',
  'Matn',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7b203e8a-3341-11f1-897f-ccd9accc75cb","DeletionMark":"false","Code":"1573","Description":"Matn"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2df37f6c-355d-11f1-a807-d8f3bc78ffb2',
  '1574',
  'Mitti olam',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2df37f6c-355d-11f1-a807-d8f3bc78ffb2","DeletionMark":"false","Code":"1574","Description":"Mitti olam"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5572a662-3009-11ec-b8f2-dcf50579cf96',
  '245',
  'Росмэн',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5572a662-3009-11ec-b8f2-dcf50579cf96","DeletionMark":"false","Code":"245","Description":"Росмэн"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '23a8dbb0-3b09-11ec-bfd7-f8633fc0c19a',
  '308',
  'Infinity Pro Book',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"23a8dbb0-3b09-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"308","Description":"Infinity Pro Book"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a4c262b1-3ae8-11f1-8983-ccd9accc75c8',
  '1575',
  'Lider Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a4c262b1-3ae8-11f1-8983-ccd9accc75c8","DeletionMark":"false","Code":"1575","Description":"Lider Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '22a3c42d-322b-11ec-bfd5-f8633fc0c197',
  '256',
  'Бомбора',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"22a3c42d-322b-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"256","Description":"Бомбора"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '668cf4ef-5ca4-11ec-bfd9-f8633fc0c19a',
  '372',
  'Москва Эксмо Умма',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"668cf4ef-5ca4-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"372","Description":"Москва Эксмо Умма"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'aa353e42-3bcf-11ec-bfd7-f8633fc0c19a',
  '317',
  'Издательство Эксмо',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"aa353e42-3bcf-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"317","Description":"Издательство Эксмо"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ec1d0914-327f-11ec-bfd5-f8633fc0c197',
  '268',
  'Про-Пресс',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ec1d0914-327f-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"268","Description":"Про-Пресс"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b83e0859-3bc3-11ec-bfd7-f8633fc0c19a',
  '311',
  'Эксмодетство',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b83e0859-3bc3-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"311","Description":"Эксмодетство"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7ef5e773-3cb5-11ec-bfd7-f8633fc0c19a',
  '332',
  'москва УМка',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7ef5e773-3cb5-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"332","Description":"москва УМка"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '208c654e-4a9a-11ec-b9ee-d8f3bc78ffb1',
  '352',
  'Baktria press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"208c654e-4a9a-11ec-b9ee-d8f3bc78ffb1","DeletionMark":"false","Code":"352","Description":"Baktria press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5f99ee99-154d-11ec-b8e4-dcf50579cf96',
  '21',
  'Muharrir',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5f99ee99-154d-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"21","Description":"Muharrir"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '344edea7-3be0-11ec-bfd7-f8633fc0c19a',
  '321',
  'Издательство Э',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"344edea7-3be0-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"321","Description":"Издательство Э"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4379f3bf-45e3-11ec-bfd8-f8633fc0c19a',
  '341',
  'Москва УМка',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4379f3bf-45e3-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"341","Description":"Москва УМка"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '25c1d087-3004-11ec-b8f2-dcf50579cf96',
  '243',
  'Москва Росмэн',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"25c1d087-3004-11ec-b8f2-dcf50579cf96","DeletionMark":"false","Code":"243","Description":"Москва Росмэн"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c72a18dd-460e-11ec-bfd8-f8633fc0c19a',
  '347',
  'Henry Holt and Company',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c72a18dd-460e-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"347","Description":"Henry Holt and Company"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bc8682a6-8a2b-11ec-bfde-f8633fc0c19a',
  '1231',
  'Madina',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bc8682a6-8a2b-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"1231","Description":"Madina"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5087ec1e-2365-11ec-9bcd-f8633fc0c197',
  '200',
  'Метода',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5087ec1e-2365-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"200","Description":"Метода"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '65e7fd70-6e52-11ec-b9f6-d8f3bc78ffb2',
  '419',
  'Duha',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"65e7fd70-6e52-11ec-b9f6-d8f3bc78ffb2","DeletionMark":"false","Code":"419","Description":"Duha"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ad4c4dc1-5b38-11ec-bfd9-f8633fc0c19a',
  '368',
  'Merve Yayinlari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ad4c4dc1-5b38-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"368","Description":"Merve Yayinlari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '94be552b-76ae-11ec-bf9a-e4029bed7faa',
  '1161',
  'Dar AL-Kotob AL-ilmiyah',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"94be552b-76ae-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1161","Description":"Dar AL-Kotob AL-ilmiyah"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e3d81ed7-7c6a-11ec-bfdc-f8633fc0c19a',
  '1177',
  'Самовар',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e3d81ed7-7c6a-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1177","Description":"Самовар"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '926c4c2f-8260-11ec-bfdc-f8633fc0c19a',
  '1201',
  'Xingshing',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"926c4c2f-8260-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1201","Description":"Xingshing"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'af13e3f8-81d9-11ec-bfdc-f8633fc0c19a',
  '1196',
  'Tianya',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"af13e3f8-81d9-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1196","Description":"Tianya"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3fca8ca6-83de-11ec-bfdc-f8633fc0c19a',
  '1220',
  'Nesil',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3fca8ca6-83de-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1220","Description":"Nesil"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7624e8b4-83ec-11ec-bfdc-f8633fc0c19a',
  '1225',
  'Genç Nesil Yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7624e8b4-83ec-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1225","Description":"Genç Nesil Yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '538a7236-68a7-11ec-bf97-e4029bed7faa',
  '394',
  'Fetih yayinlari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"538a7236-68a7-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"394","Description":"Fetih yayinlari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f13f93c1-97ca-11ec-bfdf-f8633fc0c19a',
  '1240',
  'Чинор',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f13f93c1-97ca-11ec-bfdf-f8633fc0c19a","DeletionMark":"false","Code":"1240","Description":"Чинор"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bde2aba5-a1da-11ec-bfe1-f8633fc0c19a',
  '1249',
  'arabiy book',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bde2aba5-a1da-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1249","Description":"arabiy book"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6a3a8bb4-a59e-11ec-bfe1-f8633fc0c19a',
  '1257',
  'Al''pina non-fikshn',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6a3a8bb4-a59e-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1257","Description":"Al''pina non-fikshn"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '34f7705c-a59f-11ec-bfe1-f8633fc0c19a',
  '1259',
  'Dorlion Publishing House',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"34f7705c-a59f-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1259","Description":"Dorlion Publishing House"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '702ab4d4-a8d5-11ec-bfe1-f8633fc0c19a',
  '1262',
  'Product of Turkey',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"702ab4d4-a8d5-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1262","Description":"Product of Turkey"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '416081c1-7694-11ec-bf9a-e4029bed7faa',
  '1156',
  'Seyda yayinlari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"416081c1-7694-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1156","Description":"Seyda yayinlari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8a99e463-afea-11ec-bfe2-f8633fc0c19a',
  '1263',
  'Ёшлар нашриёт уйи',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8a99e463-afea-11ec-bfe2-f8633fc0c19a","DeletionMark":"false","Code":"1263","Description":"Ёшлар нашриёт уйи"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8cc2096d-b0c2-11ec-bfe2-f8633fc0c19a',
  '1265',
  'Dar Al-Marifa',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8cc2096d-b0c2-11ec-bfe2-f8633fc0c19a","DeletionMark":"false","Code":"1265","Description":"Dar Al-Marifa"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ebe172f6-f22a-11ec-bfef-10e7c6e34316',
  '1298',
  'Siraç Publishing House',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ebe172f6-f22a-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1298","Description":"Siraç Publishing House"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7f3967f8-c2fc-11ec-bfe5-f8633fc0c19a',
  '1267',
  'Karavan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7f3967f8-c2fc-11ec-bfe5-f8633fc0c19a","DeletionMark":"false","Code":"1267","Description":"Karavan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '87b7fc63-a1e4-11ec-bfe1-f8633fc0c19a',
  '1251',
  'daralfaiha',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"87b7fc63-a1e4-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1251","Description":"daralfaiha"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5abac5e2-c90c-11ec-bfe7-f8633fc0c19a',
  '1280',
  'Анна Торманова',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5abac5e2-c90c-11ec-bfe7-f8633fc0c19a","DeletionMark":"false","Code":"1280","Description":"Анна Торманова"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f3a3552b-c864-11ec-bfe7-f8633fc0c19a',
  '1277',
  'ООО Форпост',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f3a3552b-c864-11ec-bfe7-f8633fc0c19a","DeletionMark":"false","Code":"1277","Description":"ООО Форпост"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '81ef1244-c874-11ec-bfe7-f8633fc0c19a',
  '1278',
  'ООО Росмэн',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"81ef1244-c874-11ec-bfe7-f8633fc0c19a","DeletionMark":"false","Code":"1278","Description":"ООО Росмэн"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0536bd62-d91d-11ec-bfe9-f8633fc0c19a',
  '1285',
  'Mabruk',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0536bd62-d91d-11ec-bfe9-f8633fc0c19a","DeletionMark":"false","Code":"1285","Description":"Mabruk"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0ee8dbb5-f206-11ec-bfef-10e7c6e34316',
  '1289',
  'Şifa Yayınevi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0ee8dbb5-f206-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1289","Description":"Şifa Yayınevi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6a5e23e1-f207-11ec-bfef-10e7c6e34316',
  '1290',
  'Dar Al-Kotob Al-Ilmiyah (DKI)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6a5e23e1-f207-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1290","Description":"Dar Al-Kotob Al-Ilmiyah (DKI)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'de8d786a-f219-11ec-bfef-10e7c6e34316',
  '1294',
  'Dar Allobab Turkey',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"de8d786a-f219-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1294","Description":"Dar Allobab Turkey"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dd3b3d15-f21b-11ec-bfef-10e7c6e34316',
  '1295',
  'Darü''l-Kütübi''l-İlmiyye',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dd3b3d15-f21b-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1295","Description":"Darü''l-Kütübi''l-İlmiyye"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a84a1fb8-8976-11ec-bfde-f8633fc0c19a',
  '1229',
  'daribnhazm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a84a1fb8-8976-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"1229","Description":"daribnhazm"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '24ee1f10-f85f-11ec-bff1-10e7c6e34316',
  '1307',
  'Издательство Синбад',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"24ee1f10-f85f-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1307","Description":"Издательство Синбад"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5810ea0f-22a3-11ec-9bcd-f8633fc0c197',
  '188',
  'Владис',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5810ea0f-22a3-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"188","Description":"Владис"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9a197220-f935-11ec-bff1-10e7c6e34316',
  '1315',
  'Проекты',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9a197220-f935-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1315","Description":"Проекты"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0dbc6368-f9e7-11ec-bff1-10e7c6e34316',
  '1317',
  'Бестселлер NEW YORK TIMES',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0dbc6368-f9e7-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1317","Description":"Бестселлер NEW YORK TIMES"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd6564d60-febd-11ec-bff3-10e7c6e34316',
  '1320',
  'Toonyos',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d6564d60-febd-11ec-bff3-10e7c6e34316","DeletionMark":"false","Code":"1320","Description":"Toonyos"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'eef507c1-0131-11ed-bff4-10e7c6e34316',
  '1321',
  'Tybah Sewak',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"eef507c1-0131-11ed-bff4-10e7c6e34316","DeletionMark":"false","Code":"1321","Description":"Tybah Sewak"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dbe0f270-827c-11ec-bfdc-f8633fc0c19a',
  '1202',
  'jooydoo',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dbe0f270-827c-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1202","Description":"jooydoo"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '374d9a93-03fb-11ed-bff6-10e7c6e34316',
  '1324',
  'Россия',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"374d9a93-03fb-11ed-bff6-10e7c6e34316","DeletionMark":"false","Code":"1324","Description":"Россия"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ebdc9722-c84c-11ec-bfe7-f8633fc0c19a',
  '1276',
  'Badr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ebdc9722-c84c-11ec-bfe7-f8633fc0c19a","DeletionMark":"false","Code":"1276","Description":"Badr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1c8e1063-72b8-11ec-bf97-e4029bed7faa',
  '1129',
  'Al-Nuaim (UAA)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1c8e1063-72b8-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1129","Description":"Al-Nuaim (UAA)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c0e84f7f-76a5-11ec-bf9a-e4029bed7faa',
  '1159',
  'Muallim Nesriyati',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c0e84f7f-76a5-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1159","Description":"Muallim Nesriyati"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3f28a9c9-5f18-11ec-bfda-f8633fc0c19a',
  '374',
  'Harper Collins Publisher',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3f28a9c9-5f18-11ec-bfda-f8633fc0c19a","DeletionMark":"false","Code":"374","Description":"Harper Collins Publisher"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '76c8c0ea-4f87-11ec-bfd8-f8633fc0c19a',
  '359',
  'Qalam-nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"76c8c0ea-4f87-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"359","Description":"Qalam-nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f5e4ebda-a1db-11ec-bfe1-f8633fc0c19a',
  '1250',
  'Dar ibn katheer',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f5e4ebda-a1db-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1250","Description":"Dar ibn katheer"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6c6811bd-7b86-11ec-bfdb-f8633fc0c19a',
  '1175',
  'Шамсуддинхон Бобохонов НМИУ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6c6811bd-7b86-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"1175","Description":"Шамсуддинхон Бобохонов НМИУ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '477c70d6-b033-11ec-bfe2-f8633fc0c19a',
  '1264',
  'Max Pristil',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"477c70d6-b033-11ec-bfe2-f8633fc0c19a","DeletionMark":"false","Code":"1264","Description":"Max Pristil"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'eb1dfa95-83dd-11ec-bfdc-f8633fc0c19a',
  '1219',
  'Server yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"eb1dfa95-83dd-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1219","Description":"Server yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '57080438-5056-11ed-800f-f8633fc0c19a',
  '1346',
  'Little,Brown',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"57080438-5056-11ed-800f-f8633fc0c19a","DeletionMark":"false","Code":"1346","Description":"Little,Brown"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9bb58c0e-7f30-11ec-8260-8056f2eb3d96',
  '1184',
  'Made in Ispaniya',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9bb58c0e-7f30-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"1184","Description":"Made in Ispaniya"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dfb1fe2e-a3b3-11ee-a9c4-10e7c6e34316',
  '1453',
  'Wonder House',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dfb1fe2e-a3b3-11ee-a9c4-10e7c6e34316","DeletionMark":"false","Code":"1453","Description":"Wonder House"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '096dd14b-6f99-11ef-a543-d8f3bc78ffb2',
  '1492',
  'Dar-allobab',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"096dd14b-6f99-11ef-a543-d8f3bc78ffb2","DeletionMark":"false","Code":"1492","Description":"Dar-allobab"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '00b1a474-27fc-11ec-8539-b870f4ab971a',
  '224',
  'O''zbekiston nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"00b1a474-27fc-11ec-8539-b870f4ab971a","DeletionMark":"false","Code":"224","Description":"O''zbekiston nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '757a1714-6df4-11ef-a541-d8f3bc78ffb2',
  '1488',
  'Najot books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"757a1714-6df4-11ef-a541-d8f3bc78ffb2","DeletionMark":"false","Code":"1488","Description":"Najot books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c42b8547-900f-11ed-802d-f8633fc0c19a',
  '1369',
  'Misr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c42b8547-900f-11ed-802d-f8633fc0c19a","DeletionMark":"false","Code":"1369","Description":"Misr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7be9fbb4-6c7c-11ed-801d-f8633fc0c19a',
  '1357',
  'Montlake',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7be9fbb4-6c7c-11ed-801d-f8633fc0c19a","DeletionMark":"false","Code":"1357","Description":"Montlake"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6c27fcbd-190b-11ec-9bc9-f8633fc0c19a',
  '65',
  'Fan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6c27fcbd-190b-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"65","Description":"Fan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '74484b70-7432-11ec-bf97-e4029bed7faa',
  '1144',
  'DIP PLAST UZ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"74484b70-7432-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1144","Description":"DIP PLAST UZ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f6e970c8-c580-11ee-a9ea-10e7c6e34316',
  '1461',
  'Манн, Иванов и Фербер',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f6e970c8-c580-11ee-a9ea-10e7c6e34316","DeletionMark":"false","Code":"1461","Description":"Манн, Иванов и Фербер"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b260b8ea-7e57-11ec-bfdc-f8633fc0c19a',
  '1181',
  'The Ralston Society',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b260b8ea-7e57-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1181","Description":"The Ralston Society"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '82db2a97-6f82-11ec-bf97-e4029bed7faa',
  '1106',
  'Al-Badr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"82db2a97-6f82-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1106","Description":"Al-Badr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c292237e-25bb-11ec-a9e5-b870f4ab971a',
  '214',
  'СУРИК',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c292237e-25bb-11ec-a9e5-b870f4ab971a","DeletionMark":"false","Code":"214","Description":"СУРИК"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '31c2e8b8-a716-11ef-aa93-f8633fc0c19a',
  '1498',
  'Тошкент 2024',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"31c2e8b8-a716-11ef-aa93-f8633fc0c19a","DeletionMark":"false","Code":"1498","Description":"Тошкент 2024"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '409032e5-31a6-11ed-8002-f8633fc0c19a',
  '1330',
  'Toshkent 2022',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"409032e5-31a6-11ed-8002-f8633fc0c19a","DeletionMark":"false","Code":"1330","Description":"Toshkent 2022"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5d3bb914-65b8-11ee-a99a-f8633fc0c19a',
  '1441',
  'Afzalzoda books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5d3bb914-65b8-11ee-a99a-f8633fc0c19a","DeletionMark":"false","Code":"1441","Description":"Afzalzoda books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '686f9202-6c7d-11ed-801d-f8633fc0c19a',
  '1358',
  'Harriman Hose',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"686f9202-6c7d-11ed-801d-f8633fc0c19a","DeletionMark":"false","Code":"1358","Description":"Harriman Hose"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f5021ad1-a1d8-11ec-bfe1-f8633fc0c19a',
  '1248',
  'Resalah Publishers',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f5021ad1-a1d8-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1248","Description":"Resalah Publishers"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5f28adc3-75eb-11ec-bf9a-e4029bed7faa',
  '1154',
  'Доруссалом-Сурия',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5f28adc3-75eb-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1154","Description":"Доруссалом-Сурия"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dab04448-9004-11ee-a9ba-f8633fc0c19a',
  '1447',
  'Tilsim нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dab04448-9004-11ee-a9ba-f8633fc0c19a","DeletionMark":"false","Code":"1447","Description":"Tilsim нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f27e0854-d954-11ef-aacb-f8633fc0c19a',
  '1505',
  'Martin press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f27e0854-d954-11ef-aacb-f8633fc0c19a","DeletionMark":"false","Code":"1505","Description":"Martin press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '05e38850-71e1-11ec-bf97-e4029bed7faa',
  '1119',
  'Product of Greece',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"05e38850-71e1-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1119","Description":"Product of Greece"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd6ad6d7a-a3a5-11ee-a9c4-10e7c6e34316',
  '1452',
  'Clever',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d6ad6d7a-a3a5-11ee-a9c4-10e7c6e34316","DeletionMark":"false","Code":"1452","Description":"Clever"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8014f827-3fcb-11ed-8007-f8633fc0c19a',
  '1336',
  'Mindbook company',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8014f827-3fcb-11ed-8007-f8633fc0c19a","DeletionMark":"false","Code":"1336","Description":"Mindbook company"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '08de9c3b-5051-11ed-800f-f8633fc0c19a',
  '1345',
  'Center Street',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"08de9c3b-5051-11ed-800f-f8633fc0c19a","DeletionMark":"false","Code":"1345","Description":"Center Street"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '23dc85ce-5050-11ed-800f-f8633fc0c19a',
  '1344',
  'Ember',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"23dc85ce-5050-11ed-800f-f8633fc0c19a","DeletionMark":"false","Code":"1344","Description":"Ember"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bb374df6-0183-11f0-aafd-f8633fc0c19a',
  '1523',
  'Verona products professoinal',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bb374df6-0183-11f0-aafd-f8633fc0c19a","DeletionMark":"false","Code":"1523","Description":"Verona products professoinal"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b0625d82-2358-11ec-9bcd-f8633fc0c197',
  '197',
  'Ofset Print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b0625d82-2358-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"197","Description":"Ofset Print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dd85164d-1877-11ec-9bc9-f8633fc0c19a',
  '58',
  'MASHHUR-PRESS',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dd85164d-1877-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"58","Description":"MASHHUR-PRESS"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '053a10f4-7dd4-11ed-8024-f8633fc0c19a',
  '1364',
  'New World Library',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"053a10f4-7dd4-11ed-8024-f8633fc0c19a","DeletionMark":"false","Code":"1364","Description":"New World Library"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0be83f29-fbdf-11ef-aaf8-f8633fc0c19a',
  '1522',
  'Tasnim',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0be83f29-fbdf-11ef-aaf8-f8633fc0c19a","DeletionMark":"false","Code":"1522","Description":"Tasnim"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5d0d9898-7b40-11ec-bfdb-f8633fc0c19a',
  '1174',
  'O''zbekiston faylasuflari milliy jamiyati nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5d0d9898-7b40-11ec-bfdb-f8633fc0c19a","DeletionMark":"false","Code":"1174","Description":"O''zbekiston faylasuflari milliy jamiyati nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ac99f502-7c40-11ec-bfdc-f8633fc0c19a',
  '1176',
  'Махаон',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ac99f502-7c40-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1176","Description":"Махаон"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3a9677a7-a087-11ed-8034-f8633fc0c19a',
  '1378',
  'Ko''kaldosh nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3a9677a7-a087-11ed-8034-f8633fc0c19a","DeletionMark":"false","Code":"1378","Description":"Ko''kaldosh nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2756bd8f-6d3d-11ed-801d-f8633fc0c19a',
  '1360',
  'Тамаддун нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2756bd8f-6d3d-11ed-801d-f8633fc0c19a","DeletionMark":"false","Code":"1360","Description":"Тамаддун нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f0a914b0-3709-11ed-8003-f8633fc0c19a',
  '1332',
  'Al-Humo',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f0a914b0-3709-11ed-8003-f8633fc0c19a","DeletionMark":"false","Code":"1332","Description":"Al-Humo"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ac01b4f2-71d7-11ec-bf97-e4029bed7faa',
  '1116',
  'Hilol plus',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ac01b4f2-71d7-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1116","Description":"Hilol plus"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a9fbccee-3f08-11ed-8007-f8633fc0c19a',
  '1333',
  'Surik',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a9fbccee-3f08-11ed-8007-f8633fc0c19a","DeletionMark":"false","Code":"1333","Description":"Surik"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '35166399-45fc-11ec-bfd8-f8633fc0c19a',
  '342',
  'PerfectBound',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"35166399-45fc-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"342","Description":"PerfectBound"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'eb89446e-3fc0-11ed-8007-f8633fc0c19a',
  '1334',
  'DARUSSALAM',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"eb89446e-3fc0-11ed-8007-f8633fc0c19a","DeletionMark":"false","Code":"1334","Description":"DARUSSALAM"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9421e2fe-3fc6-11ed-8007-f8633fc0c19a',
  '1335',
  'Prentice Hall Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9421e2fe-3fc6-11ed-8007-f8633fc0c19a","DeletionMark":"false","Code":"1335","Description":"Prentice Hall Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd678b30c-faad-11ec-bff1-10e7c6e34316',
  '1319',
  'Давр пресс',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d678b30c-faad-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1319","Description":"Давр пресс"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1f4447cd-f884-11ec-bff1-10e7c6e34316',
  '1309',
  'Harper One',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1f4447cd-f884-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1309","Description":"Harper One"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '88b4bd16-505c-11ed-800f-f8633fc0c19a',
  '1347',
  'Habitat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"88b4bd16-505c-11ed-800f-f8633fc0c19a","DeletionMark":"false","Code":"1347","Description":"Habitat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7dadb754-5065-11ed-800f-f8633fc0c19a',
  '1348',
  'Alter Yayinclik',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7dadb754-5065-11ed-800f-f8633fc0c19a","DeletionMark":"false","Code":"1348","Description":"Alter Yayinclik"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '96fbad5b-534b-11ed-8011-f8633fc0c19a',
  '1349',
  'Zukko PRO',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"96fbad5b-534b-11ed-8011-f8633fc0c19a","DeletionMark":"false","Code":"1349","Description":"Zukko PRO"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1dc6a807-5b4e-11ed-8016-f8633fc0c19a',
  '1352',
  'Waterbrook',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1dc6a807-5b4e-11ed-8016-f8633fc0c19a","DeletionMark":"false","Code":"1352","Description":"Waterbrook"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9aa3d8cc-5bf8-11ed-8016-f8633fc0c19a',
  '1353',
  'Penguin Publishing Group',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9aa3d8cc-5bf8-11ed-8016-f8633fc0c19a","DeletionMark":"false","Code":"1353","Description":"Penguin Publishing Group"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c2922355-25bb-11ec-a9e5-b870f4ab971a',
  '213',
  'Азмир Нашр Принт',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c2922355-25bb-11ec-a9e5-b870f4ab971a","DeletionMark":"false","Code":"213","Description":"Азмир Нашр Принт"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '224b870c-3cb3-11ec-bfd7-f8633fc0c19a',
  '331',
  'Издательство Иностранка Москва',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"224b870c-3cb3-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"331","Description":"Издательство Иностранка Москва"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '41ca4238-c77d-11ec-bfe6-f8633fc0c19a',
  '1273',
  'Portfolio-Penguin',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"41ca4238-c77d-11ec-bfe6-f8633fc0c19a","DeletionMark":"false","Code":"1273","Description":"Portfolio-Penguin"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '823ecc42-340a-11ec-bfd5-f8633fc0c197',
  '282',
  'Ўзбекистон НМИУ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"823ecc42-340a-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"282","Description":"Ўзбекистон НМИУ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'af74ab33-f047-11ef-aaea-f8633fc0c19a',
  '1517',
  '"Read book" nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"af74ab33-f047-11ef-aaea-f8633fc0c19a","DeletionMark":"false","Code":"1517","Description":"\"Read book\" nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '77a6e9c0-7dd3-11ed-8024-f8633fc0c19a',
  '1363',
  'Bloom Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"77a6e9c0-7dd3-11ed-8024-f8633fc0c19a","DeletionMark":"false","Code":"1363","Description":"Bloom Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6690cae9-9aab-11ec-bfdf-f8633fc0c19a',
  '1242',
  'Azmir print nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6690cae9-9aab-11ec-bfdf-f8633fc0c19a","DeletionMark":"false","Code":"1242","Description":"Azmir print nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f77ac15e-90c4-11ed-802d-f8633fc0c19a',
  '1370',
  'Maryam',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f77ac15e-90c4-11ed-802d-f8633fc0c19a","DeletionMark":"false","Code":"1370","Description":"Maryam"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a611790d-9970-11ed-8031-f8633fc0c19a',
  '1373',
  'Berkley Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a611790d-9970-11ed-8031-f8633fc0c19a","DeletionMark":"false","Code":"1373","Description":"Berkley Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8d899ae8-9976-11ed-8031-f8633fc0c19a',
  '1375',
  'Ballantine Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8d899ae8-9976-11ed-8031-f8633fc0c19a","DeletionMark":"false","Code":"1375","Description":"Ballantine Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cd6815b9-81d4-11ec-bfdc-f8633fc0c19a',
  '1194',
  'MADING',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cd6815b9-81d4-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1194","Description":"MADING"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd83132c2-a83f-11ed-803a-f8633fc0c19a',
  '1380',
  'Timaş Yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d83132c2-a83f-11ed-803a-f8633fc0c19a","DeletionMark":"false","Code":"1380","Description":"Timaş Yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '36febbf8-b2b5-11ed-803e-f8633fc0c19a',
  '1384',
  'Siraç Yayınevi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"36febbf8-b2b5-11ed-803e-f8633fc0c19a","DeletionMark":"false","Code":"1384","Description":"Siraç Yayınevi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cdabb41a-f215-11ec-bfef-10e7c6e34316',
  '1291',
  'Sifa Yayinevi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cdabb41a-f215-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1291","Description":"Sifa Yayinevi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9841ec7b-f221-11ec-bfef-10e7c6e34316',
  '1297',
  'Seyda Publications',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9841ec7b-f221-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1297","Description":"Seyda Publications"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c6004659-b7e3-11ed-803e-f8633fc0c19a',
  '1388',
  'Taskin kitoblar',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c6004659-b7e3-11ed-803e-f8633fc0c19a","DeletionMark":"false","Code":"1388","Description":"Taskin kitoblar"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '726bc181-bdb3-11ed-8041-f8633fc0c19a',
  '1390',
  'Celadon-New York',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"726bc181-bdb3-11ed-8041-f8633fc0c19a","DeletionMark":"false","Code":"1390","Description":"Celadon-New York"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'afdfc290-bdb7-11ed-8041-f8633fc0c19a',
  '1391',
  'AST',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"afdfc290-bdb7-11ed-8041-f8633fc0c19a","DeletionMark":"false","Code":"1391","Description":"AST"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '52d9624b-bdb8-11ed-8041-f8633fc0c19a',
  '1392',
  'Nicholas Brealey Publishing',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"52d9624b-bdb8-11ed-8041-f8633fc0c19a","DeletionMark":"false","Code":"1392","Description":"Nicholas Brealey Publishing"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bdd4c783-be41-11ed-8041-f8633fc0c19a',
  '1393',
  'Екатиринбург',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bdd4c783-be41-11ed-8041-f8633fc0c19a","DeletionMark":"false","Code":"1393","Description":"Екатиринбург"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4262fb5b-7696-11ec-bf9a-e4029bed7faa',
  '1157',
  'daribnkatheer',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4262fb5b-7696-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1157","Description":"daribnkatheer"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c05bca15-c3b4-11ed-8045-f8633fc0c19a',
  '1394',
  'Adab books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c05bca15-c3b4-11ed-8045-f8633fc0c19a","DeletionMark":"false","Code":"1394","Description":"Adab books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1e305113-ed43-11ec-bfed-10e7c6e34316',
  '1287',
  'Тасним',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1e305113-ed43-11ec-bfed-10e7c6e34316","DeletionMark":"false","Code":"1287","Description":"Тасним"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fd4491a9-72a6-11ec-bf97-e4029bed7faa',
  '1127',
  'Aksa-Turkey',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fd4491a9-72a6-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1127","Description":"Aksa-Turkey"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e9ff4ee1-6af9-11ed-801c-f8633fc0c19a',
  '1355',
  'Nodirabegim nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e9ff4ee1-6af9-11ed-801c-f8633fc0c19a","DeletionMark":"false","Code":"1355","Description":"Nodirabegim nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '776b8afc-e58d-11ed-8059-f8633fc0c19a',
  '1399',
  'Neva Ajans',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"776b8afc-e58d-11ed-8059-f8633fc0c19a","DeletionMark":"false","Code":"1399","Description":"Neva Ajans"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a20d403c-e735-11ed-8059-f8633fc0c19a',
  '1406',
  'Javon books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a20d403c-e735-11ed-8059-f8633fc0c19a","DeletionMark":"false","Code":"1406","Description":"Javon books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bc885f90-1c4f-11ec-80af-fe2af18ed11b',
  '109',
  'МОСКВА ПРОСВЕШЕНИЕ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bc885f90-1c4f-11ec-80af-fe2af18ed11b","DeletionMark":"false","Code":"109","Description":"МОСКВА ПРОСВЕШЕНИЕ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '45692be6-7f59-11ec-8260-8056f2eb3d96',
  '1189',
  'Paris',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"45692be6-7f59-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"1189","Description":"Paris"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c50c5940-7f4e-11ec-8260-8056f2eb3d96',
  '1186',
  'TURON nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c50c5940-7f4e-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"1186","Description":"TURON nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c79d9ced-7f58-11ec-8260-8056f2eb3d96',
  '1188',
  'Фан',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c79d9ced-7f58-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"1188","Description":"Фан"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '63c67f0e-1c2f-11ec-9bc9-f8633fc0c19a',
  '102',
  'Шарқ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"63c67f0e-1c2f-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"102","Description":"Шарқ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6dff6700-1472-11ec-b8e4-dcf50579cf96',
  '10',
  'Насаф нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6dff6700-1472-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"10","Description":"Насаф нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '15429ecc-2053-11ec-9980-68a3c4dbcddd',
  '173',
  'Avtomsan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"15429ecc-2053-11ec-9980-68a3c4dbcddd","DeletionMark":"false","Code":"173","Description":"Avtomsan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f83f0474-16b8-11ec-9bc8-f8633fc0c19a',
  '30',
  'Тошкент 2010',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f83f0474-16b8-11ec-9bc8-f8633fc0c19a","DeletionMark":"false","Code":"30","Description":"Тошкент 2010"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b8996df4-185f-11ec-9bc9-f8633fc0c19a',
  '52',
  'Pravo-Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b8996df4-185f-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"52","Description":"Pravo-Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a33e7d9d-1767-11ec-b8e4-dcf50579cf96',
  '37',
  'Аsaxiy books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a33e7d9d-1767-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"37","Description":"Аsaxiy books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a68a3486-7698-11ec-bf9a-e4029bed7faa',
  '1158',
  'Maktaba-tul-bushra',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a68a3486-7698-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1158","Description":"Maktaba-tul-bushra"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c8c5a329-c917-11ec-bfe7-f8633fc0c19a',
  '1281',
  'Проф пресс',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c8c5a329-c917-11ec-bfe7-f8633fc0c19a","DeletionMark":"false","Code":"1281","Description":"Проф пресс"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ce5ed0c2-13c3-11ec-b8e4-dcf50579cf96',
  '4',
  'НАВРЎЗ',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce5ed0c2-13c3-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"4","Description":"НАВРЎЗ"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7606bc5d-1b9c-11ec-9bc9-f8633fc0c19a',
  '96',
  'Зиё',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7606bc5d-1b9c-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"96","Description":"Зиё"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7606bc60-1b9c-11ec-9bc9-f8633fc0c19a',
  '97',
  'Зиё нашр-матба',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7606bc60-1b9c-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"97","Description":"Зиё нашр-матба"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '38854461-1c67-11ec-9bc9-f8633fc0c19a',
  '117',
  'Cliffs Notes',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"38854461-1c67-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"117","Description":"Cliffs Notes"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3885447d-1c67-11ec-9bc9-f8633fc0c19a',
  '122',
  'Pearson ELT',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3885447d-1c67-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"122","Description":"Pearson ELT"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8865257b-1d26-11ec-b8e6-dcf50579cf96',
  '133',
  'Regbooks',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8865257b-1d26-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"133","Description":"Regbooks"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f0aca0fd-1dbd-11ec-9bc9-f8633fc0c19a',
  '139',
  'Yapim Tanitim Yayincilik LTD',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f0aca0fd-1dbd-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"139","Description":"Yapim Tanitim Yayincilik LTD"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9ce726eb-4f35-11ec-bfd8-f8633fc0c19a',
  '356',
  'Yakkabog''',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9ce726eb-4f35-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"356","Description":"Yakkabog''"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a5d22b2e-1e73-11ec-9bc9-f8633fc0c19a',
  '150',
  'Tsentr innovatsionnix texnologiy',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a5d22b2e-1e73-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"150","Description":"Tsentr innovatsionnix texnologiy"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ce22e215-1e7a-11ec-9bc9-f8633fc0c19a',
  '151',
  'Олий ўқув юртларига кирувчилар учун',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ce22e215-1e7a-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"151","Description":"Олий ўқув юртларига кирувчилар учун"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '21c3097e-1eae-11ec-9bc9-f8633fc0c19a',
  '159',
  'Янги Китоб',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"21c3097e-1eae-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"159","Description":"Янги Китоб"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '10f881e4-1f78-11ec-9bc9-f8633fc0c19a',
  '166',
  'Просвещение',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"10f881e4-1f78-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"166","Description":"Просвещение"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '62503c50-2003-11ec-9bc9-f8633fc0c19a',
  '172',
  'Tafakkur tomchilari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"62503c50-2003-11ec-9bc9-f8633fc0c19a","DeletionMark":"false","Code":"172","Description":"Tafakkur tomchilari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fa102e51-6f92-11ef-a543-d8f3bc78ffb2',
  '1490',
  'Bayoz nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fa102e51-6f92-11ef-a543-d8f3bc78ffb2","DeletionMark":"false","Code":"1490","Description":"Bayoz nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '642c4ff3-211d-11ec-9bcc-f8633fc0c197',
  '177',
  '"Иностранка" Москва',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"642c4ff3-211d-11ec-9bcc-f8633fc0c197","DeletionMark":"false","Code":"177","Description":"\"Иностранка\" Москва"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c47f9dd4-20eb-11ec-9bcc-f8633fc0c197',
  '174',
  'Ташкент-2014',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c47f9dd4-20eb-11ec-9bcc-f8633fc0c197","DeletionMark":"false","Code":"174","Description":"Ташкент-2014"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1b99bfe6-21ae-11ec-9bcd-f8633fc0c197',
  '181',
  'Э - Москва',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1b99bfe6-21ae-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"181","Description":"Э - Москва"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5810ea13-22a3-11ec-9bcd-f8633fc0c197',
  '189',
  'Сова',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5810ea13-22a3-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"189","Description":"Сова"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5810ea18-22a3-11ec-9bcd-f8633fc0c197',
  '191',
  'НТ пресс',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5810ea18-22a3-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"191","Description":"НТ пресс"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2f23b94c-2330-11ec-9bcd-f8633fc0c197',
  '192',
  'МТО Инфо',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2f23b94c-2330-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"192","Description":"МТО Инфо"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a13d4750-233e-11ec-9bcd-f8633fc0c197',
  '193',
  'Грамотей',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a13d4750-233e-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"193","Description":"Грамотей"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a13d4759-233e-11ec-9bcd-f8633fc0c197',
  '195',
  'Лист Нью',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a13d4759-233e-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"195","Description":"Лист Нью"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5087ec1b-2365-11ec-9bcd-f8633fc0c197',
  '199',
  'М-Книга',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5087ec1b-2365-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"199","Description":"М-Книга"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c0d9b498-23fc-11ec-9bcd-f8633fc0c197',
  '201',
  'Айрис Пресс',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c0d9b498-23fc-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"201","Description":"Айрис Пресс"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '26307384-242f-11ec-9bcd-f8633fc0c197',
  '207',
  'ART FLEX BOOKS',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"26307384-242f-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"207","Description":"ART FLEX BOOKS"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ddd5f3ba-243b-11ec-9bcd-f8633fc0c197',
  '208',
  'Ruta-Print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ddd5f3ba-243b-11ec-9bcd-f8633fc0c197","DeletionMark":"false","Code":"208","Description":"Ruta-Print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '16feba13-6e50-11ec-b9f6-d8f3bc78ffb2',
  '418',
  'Бухоро',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"16feba13-6e50-11ec-b9f6-d8f3bc78ffb2","DeletionMark":"false","Code":"418","Description":"Бухоро"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ddbfc1ef-1f5e-11ec-9c27-68a3c4dbcddd',
  '163',
  'Registon',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ddbfc1ef-1f5e-11ec-9c27-68a3c4dbcddd","DeletionMark":"false","Code":"163","Description":"Registon"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bffb6026-160d-11ec-9dcf-b870f4ab971a',
  '23',
  'Extremum press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bffb6026-160d-11ec-9dcf-b870f4ab971a","DeletionMark":"false","Code":"23","Description":"Extremum press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e52ca45b-1a9e-11ec-a467-b870f4ab971a',
  '86',
  'Дониш чироғи',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e52ca45b-1a9e-11ec-a467-b870f4ab971a","DeletionMark":"false","Code":"86","Description":"Дониш чироғи"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'be6c97d0-2a5a-11ef-a4c9-d8f3bc78ffb2',
  '1479',
  'Tilsi nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"be6c97d0-2a5a-11ef-a4c9-d8f3bc78ffb2","DeletionMark":"false","Code":"1479","Description":"Tilsi nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '36ba3de7-1feb-11ee-a96a-f8633fc0c19a',
  '1420',
  'Canary Street Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"36ba3de7-1feb-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1420","Description":"Canary Street Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '30f4a080-1f10-11ee-a96a-f8633fc0c19a',
  '1410',
  'Mega Basim',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"30f4a080-1f10-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1410","Description":"Mega Basim"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ec793eff-1fca-11ee-a96a-f8633fc0c19a',
  '1412',
  'Adams Media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ec793eff-1fca-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1412","Description":"Adams Media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '76748694-1fda-11ee-a96a-f8633fc0c19a',
  '1413',
  'Ecco',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"76748694-1fda-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1413","Description":"Ecco"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a1945d5e-1fdf-11ee-a96a-f8633fc0c19a',
  '1414',
  'Sourcebooks Fire',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a1945d5e-1fdf-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1414","Description":"Sourcebooks Fire"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cf2427d1-1fe0-11ee-a96a-f8633fc0c19a',
  '1415',
  'Little, Brown Books for Young Readers',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cf2427d1-1fe0-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1415","Description":"Little, Brown Books for Young Readers"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '35cf1c8d-1fe1-11ee-a96a-f8633fc0c19a',
  '1416',
  'Magrathea Publishing',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"35cf1c8d-1fe1-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1416","Description":"Magrathea Publishing"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6e367f1b-1fe2-11ee-a96a-f8633fc0c19a',
  '1417',
  'HarperCollins Publishers',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6e367f1b-1fe2-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1417","Description":"HarperCollins Publishers"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c37903a1-1fe2-11ee-a96a-f8633fc0c19a',
  '1418',
  'Gallery Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c37903a1-1fe2-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1418","Description":"Gallery Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a8381ba6-1fea-11ee-a96a-f8633fc0c19a',
  '1419',
  'Little, Brown Books for Young Readers',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a8381ba6-1fea-11ee-a96a-f8633fc0c19a","DeletionMark":"false","Code":"1419","Description":"Little, Brown Books for Young Readers"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a0a6d32d-37d5-11ec-bfd5-f8633fc0c197',
  '298',
  'Zamin Nashr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a0a6d32d-37d5-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"298","Description":"Zamin Nashr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ed58e386-3d85-11ee-a979-f8633fc0c19a',
  '1424',
  '"Проф-Пресс"',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ed58e386-3d85-11ee-a979-f8633fc0c19a","DeletionMark":"false","Code":"1424","Description":"\"Проф-Пресс\""}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4bb97659-5143-11ee-a985-f8633fc0c19a',
  '1430',
  'Jaico Publishing House',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4bb97659-5143-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1430","Description":"Jaico Publishing House"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '16761a61-5156-11ee-a985-f8633fc0c19a',
  '1431',
  'Yale University press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"16761a61-5156-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1431","Description":"Yale University press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a3db5c7f-51fb-11ee-a985-f8633fc0c19a',
  '1434',
  'Pacidor',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a3db5c7f-51fb-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1434","Description":"Pacidor"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6c999c50-5161-11ee-a985-f8633fc0c19a',
  '1432',
  'Printed in Australia',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6c999c50-5161-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1432","Description":"Printed in Australia"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ea66629d-51fd-11ee-a985-f8633fc0c19a',
  '1436',
  'Greenleaf Book Group Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ea66629d-51fd-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1436","Description":"Greenleaf Book Group Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ea3d11d1-5210-11ee-a985-f8633fc0c19a',
  '1438',
  'Moon Gold',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ea3d11d1-5210-11ee-a985-f8633fc0c19a","DeletionMark":"false","Code":"1438","Description":"Moon Gold"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8a565846-a31a-11ee-a9c4-10e7c6e34316',
  '1451',
  'Слово',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8a565846-a31a-11ee-a9c4-10e7c6e34316","DeletionMark":"false","Code":"1451","Description":"Слово"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '53bad0a0-a3b6-11ee-a9c4-10e7c6e34316',
  '1454',
  'Dey Street Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"53bad0a0-a3b6-11ee-a9c4-10e7c6e34316","DeletionMark":"false","Code":"1454","Description":"Dey Street Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '87a865a1-a3ba-11ee-a9c4-10e7c6e34316',
  '1455',
  'Crown Currency',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"87a865a1-a3ba-11ee-a9c4-10e7c6e34316","DeletionMark":"false","Code":"1455","Description":"Crown Currency"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5be727e2-da05-11ee-a9f1-10e7c6e34316',
  '1463',
  '"Tafsir books" nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5be727e2-da05-11ee-a9f1-10e7c6e34316","DeletionMark":"false","Code":"1463","Description":"\"Tafsir books\" nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4989ce7a-e4eb-11ee-a9f5-10e7c6e34316',
  '1468',
  'Издательство КАРО',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4989ce7a-e4eb-11ee-a9f5-10e7c6e34316","DeletionMark":"false","Code":"1468","Description":"Издательство КАРО"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4691bd56-e4f7-11ee-a9f5-10e7c6e34316',
  '1469',
  'Hit Media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4691bd56-e4f7-11ee-a9f5-10e7c6e34316","DeletionMark":"false","Code":"1469","Description":"Hit Media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f2dd5a90-e516-11ee-a9f5-10e7c6e34316',
  '1470',
  'Bantam Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f2dd5a90-e516-11ee-a9f5-10e7c6e34316","DeletionMark":"false","Code":"1470","Description":"Bantam Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8f44f034-e517-11ee-a9f5-10e7c6e34316',
  '1471',
  'Picador',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8f44f034-e517-11ee-a9f5-10e7c6e34316","DeletionMark":"false","Code":"1471","Description":"Picador"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ab0098d2-e51a-11ee-a9f5-10e7c6e34316',
  '1472',
  'Artria Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ab0098d2-e51a-11ee-a9f5-10e7c6e34316","DeletionMark":"false","Code":"1472","Description":"Artria Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c54997c1-ec19-11ee-a9f9-10e7c6e34316',
  '1473',
  'Workman Publishing Company',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c54997c1-ec19-11ee-a9f9-10e7c6e34316","DeletionMark":"false","Code":"1473","Description":"Workman Publishing Company"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '656ab51e-a5d0-11ec-bfe1-f8633fc0c19a',
  '1260',
  'Манн, Иванов и Фербер',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"656ab51e-a5d0-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1260","Description":"Манн, Иванов и Фербер"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4ec2384b-0080-11ef-aa0b-10e7c6e34316',
  '1476',
  '"Renessans" nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4ec2384b-0080-11ef-aa0b-10e7c6e34316","DeletionMark":"false","Code":"1476","Description":"\"Renessans\" nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a5e8e1c9-2eef-11ef-aa28-10e7c6e34316',
  '1480',
  'Hal-Leonard',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a5e8e1c9-2eef-11ef-aa28-10e7c6e34316","DeletionMark":"false","Code":"1480","Description":"Hal-Leonard"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '570f40ea-2fd6-11ef-aa28-10e7c6e34316',
  '1482',
  'Harmony books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"570f40ea-2fd6-11ef-aa28-10e7c6e34316","DeletionMark":"false","Code":"1482","Description":"Harmony books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '206d2f0f-2fd7-11ef-aa28-10e7c6e34316',
  '1483',
  'Hanover Square Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"206d2f0f-2fd7-11ef-aa28-10e7c6e34316","DeletionMark":"false","Code":"1483","Description":"Hanover Square Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '82888e2a-2fd9-11ef-aa28-10e7c6e34316',
  '1484',
  'Red Tower Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"82888e2a-2fd9-11ef-aa28-10e7c6e34316","DeletionMark":"false","Code":"1484","Description":"Red Tower Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '66e2ba45-7cb2-11ef-aa62-f8633fc0c19a',
  '1493',
  '"Paros ambition" nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"66e2ba45-7cb2-11ef-aa62-f8633fc0c19a","DeletionMark":"false","Code":"1493","Description":"\"Paros ambition\" nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c36a3317-86ed-11ef-aa6c-f8633fc0c19a',
  '1494',
  '"Ochun" nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c36a3317-86ed-11ef-aa6c-f8633fc0c19a","DeletionMark":"false","Code":"1494","Description":"\"Ochun\" nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1f595ec3-946c-11ef-aa7b-f8633fc0c19a',
  '1497',
  'Даруль-Фикр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1f595ec3-946c-11ef-aa7b-f8633fc0c19a","DeletionMark":"false","Code":"1497","Description":"Даруль-Фикр"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e9b3d47d-b947-11ef-aaad-f8633fc0c19a',
  '1500',
  'Fourth Estate',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e9b3d47d-b947-11ef-aaad-f8633fc0c19a","DeletionMark":"false","Code":"1500","Description":"Fourth Estate"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0a04f7ea-ba05-11ef-aaae-f8633fc0c19a',
  '1501',
  'Sounds True Adult',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0a04f7ea-ba05-11ef-aaae-f8633fc0c19a","DeletionMark":"false","Code":"1501","Description":"Sounds True Adult"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '29528c0b-ba18-11ef-aaae-f8633fc0c19a',
  '1502',
  'Random House Children''s Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"29528c0b-ba18-11ef-aaae-f8633fc0c19a","DeletionMark":"false","Code":"1502","Description":"Random House Children''s Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cae001a3-d97b-11ef-aacb-f8633fc0c19a',
  '1511',
  'H.D.Carlton',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cae001a3-d97b-11ef-aacb-f8633fc0c19a","DeletionMark":"false","Code":"1511","Description":"H.D.Carlton"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bb831082-d975-11ef-aacb-f8633fc0c19a',
  '1510',
  'Atria books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bb831082-d975-11ef-aacb-f8633fc0c19a","DeletionMark":"false","Code":"1510","Description":"Atria books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1ee39cf8-d957-11ef-aacb-f8633fc0c19a',
  '1506',
  'The Modern Library',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1ee39cf8-d957-11ef-aacb-f8633fc0c19a","DeletionMark":"false","Code":"1506","Description":"The Modern Library"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c80674ca-d969-11ef-aacb-f8633fc0c19a',
  '1507',
  'Алматы',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c80674ca-d969-11ef-aacb-f8633fc0c19a","DeletionMark":"false","Code":"1507","Description":"Алматы"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b1346342-d96a-11ef-aacb-f8633fc0c19a',
  '1508',
  'The Dial Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b1346342-d96a-11ef-aacb-f8633fc0c19a","DeletionMark":"false","Code":"1508","Description":"The Dial Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3c8eb148-d975-11ef-aacb-f8633fc0c19a',
  '1509',
  'Currency',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3c8eb148-d975-11ef-aacb-f8633fc0c19a","DeletionMark":"false","Code":"1509","Description":"Currency"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f0aeb489-d993-11ef-aacb-f8633fc0c19a',
  '1512',
  'Tilsim nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f0aeb489-d993-11ef-aacb-f8633fc0c19a","DeletionMark":"false","Code":"1512","Description":"Tilsim nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c9d823ab-da2e-11ef-aace-f8633fc0c19a',
  '1513',
  'The Macmillan company',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c9d823ab-da2e-11ef-aace-f8633fc0c19a","DeletionMark":"false","Code":"1513","Description":"The Macmillan company"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '08172199-da30-11ef-aace-f8633fc0c19a',
  '1514',
  'Little, Brown and Company',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"08172199-da30-11ef-aace-f8633fc0c19a","DeletionMark":"false","Code":"1514","Description":"Little, Brown and Company"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a0c9fb01-dafc-11ef-aacf-f8633fc0c19a',
  '1515',
  'William Morrow',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a0c9fb01-dafc-11ef-aacf-f8633fc0c19a","DeletionMark":"false","Code":"1515","Description":"William Morrow"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6c65d4d8-f1c5-11ef-aaec-f8633fc0c19a',
  '1519',
  'Автор',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6c65d4d8-f1c5-11ef-aaec-f8633fc0c19a","DeletionMark":"false","Code":"1519","Description":"Автор"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3545edad-f1e0-11ef-aaec-f8633fc0c19a',
  '1520',
  'Библос',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3545edad-f1e0-11ef-aaec-f8633fc0c19a","DeletionMark":"false","Code":"1520","Description":"Библос"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '44cca65d-3a0e-11ec-bfd6-f8633fc0c19a',
  '301',
  'Poytaxt Exclusive',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"44cca65d-3a0e-11ec-bfd6-f8633fc0c19a","DeletionMark":"false","Code":"301","Description":"Poytaxt Exclusive"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a0bf4ea9-0ec5-11f0-ab0d-f8633fc0c19a',
  '1524',
  'Sidra',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a0bf4ea9-0ec5-11f0-ab0d-f8633fc0c19a","DeletionMark":"false","Code":"1524","Description":"Sidra"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5114b0ea-1920-11f0-ab1f-f8633fc0c19a',
  '1525',
  'BUSHRO',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5114b0ea-1920-11f0-ab1f-f8633fc0c19a","DeletionMark":"false","Code":"1525","Description":"BUSHRO"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0e13a405-3be3-11ec-bfd7-f8633fc0c19a',
  '322',
  'Одри Москва',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0e13a405-3be3-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"322","Description":"Одри Москва"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dbbd2eda-229e-11f0-ab2b-f8633fc0c197',
  '1528',
  'Heinle',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dbbd2eda-229e-11f0-ab2b-f8633fc0c197","DeletionMark":"false","Code":"1528","Description":"Heinle"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9953314a-2346-11f0-ab2c-f8633fc0c19a',
  '1529',
  'Издательский дом "Хузур"',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9953314a-2346-11f0-ab2c-f8633fc0c19a","DeletionMark":"false","Code":"1529","Description":"Издательский дом \"Хузур\""}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '578a5b0a-3bc9-11ec-bfd7-f8633fc0c19a',
  '313',
  'Plata Publishing',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"578a5b0a-3bc9-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"313","Description":"Plata Publishing"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '67085f37-386a-11f0-ab4b-f8633fc0c19a',
  '1533',
  'Pan Macmillan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"67085f37-386a-11f0-ab4b-f8633fc0c19a","DeletionMark":"false","Code":"1533","Description":"Pan Macmillan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'eb23adaf-2500-11ec-af4c-b870f4ab971a',
  '211',
  '"Famous Press"',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"eb23adaf-2500-11ec-af4c-b870f4ab971a","DeletionMark":"false","Code":"211","Description":"\"Famous Press\""}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f2faaf2d-6952-11ec-bf97-e4029bed7faa',
  '395',
  'Vektor-Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f2faaf2d-6952-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"395","Description":"Vektor-Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '88652570-1d26-11ec-b8e6-dcf50579cf96',
  '132',
  'Минск Элайда',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"88652570-1d26-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"132","Description":"Минск Элайда"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '88652588-1d26-11ec-b8e6-dcf50579cf96',
  '135',
  'Русский язык (Москва)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"88652588-1d26-11ec-b8e6-dcf50579cf96","DeletionMark":"false","Code":"135","Description":"Русский язык (Москва)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '174c8edd-2a52-11ec-b8ea-dcf50579cf96',
  '234',
  'Мир и Образование (Москва)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"174c8edd-2a52-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"234","Description":"Мир и Образование (Москва)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd79b376c-2da0-11ec-b8ea-dcf50579cf96',
  '236',
  'Xattot-press nashriyot uyi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d79b376c-2da0-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"236","Description":"Xattot-press nashriyot uyi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e7165e31-2e34-11ec-b8ea-dcf50579cf96',
  '237',
  'VNESHINVESTPROM',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e7165e31-2e34-11ec-b8ea-dcf50579cf96","DeletionMark":"false","Code":"237","Description":"VNESHINVESTPROM"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8ebe2b52-2f30-11ec-b8ed-dcf50579cf96',
  '239',
  'Чудо-Обучайка',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8ebe2b52-2f30-11ec-b8ed-dcf50579cf96","DeletionMark":"false","Code":"239","Description":"Чудо-Обучайка"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8ebe2b55-2f30-11ec-b8ed-dcf50579cf96',
  '240',
  'Эзапринт',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8ebe2b55-2f30-11ec-b8ed-dcf50579cf96","DeletionMark":"false","Code":"240","Description":"Эзапринт"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ea35f814-3005-11ec-b8f2-dcf50579cf96',
  '244',
  'Самовар-книги',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ea35f814-3005-11ec-b8f2-dcf50579cf96","DeletionMark":"false","Code":"244","Description":"Самовар-книги"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2b9d2c85-361f-11f0-ab48-f8633fc0c19a',
  '1531',
  'Fayz Poligraf',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2b9d2c85-361f-11f0-ab48-f8633fc0c19a","DeletionMark":"false","Code":"1531","Description":"Fayz Poligraf"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9efce22d-670a-11ec-bf97-e4029bed7faa',
  '382',
  'Ибн Сино',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9efce22d-670a-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"382","Description":"Ибн Сино"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '458d67a0-67df-11ec-bf97-e4029bed7faa',
  '390',
  'Меҳнат нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"458d67a0-67df-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"390","Description":"Меҳнат нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '972af094-34af-11ec-bfd5-f8633fc0c197',
  '286',
  'davlat ilmiy',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"972af094-34af-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"286","Description":"davlat ilmiy"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2691f14a-686b-11ec-bf97-e4029bed7faa',
  '391',
  'Шарқ Нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2691f14a-686b-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"391","Description":"Шарқ Нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '496bf3ab-5a4d-11ec-bfd9-f8633fc0c19a',
  '366',
  'Ўзбекистон халқаро ислом академияси нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"496bf3ab-5a4d-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"366","Description":"Ўзбекистон халқаро ислом академияси нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6520e774-68a3-11ec-bf97-e4029bed7faa',
  '393',
  'Аржуманд медиа',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6520e774-68a3-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"393","Description":"Аржуманд медиа"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5567275f-69ea-11ec-bf97-e4029bed7faa',
  '398',
  'Furkan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5567275f-69ea-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"398","Description":"Furkan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd110721d-69fe-11ec-bf97-e4029bed7faa',
  '402',
  'Nasaf Nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d110721d-69fe-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"402","Description":"Nasaf Nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '211e9ecd-6bd3-11ec-bf97-e4029bed7faa',
  '407',
  'Musiqa-Nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"211e9ecd-6bd3-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"407","Description":"Musiqa-Nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd03eebe4-36da-11ec-bfd5-f8633fc0c197',
  '294',
  'Davlat ilmiy nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d03eebe4-36da-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"294","Description":"Davlat ilmiy nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e9a2b349-6c89-11ec-bf97-e4029bed7faa',
  '409',
  '<<Ёш Куч>>',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e9a2b349-6c89-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"409","Description":"<<Ёш Куч>>"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd2db449d-6de2-11ec-bf97-e4029bed7faa',
  '412',
  'Hayrat-Nesrirat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d2db449d-6de2-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"412","Description":"Hayrat-Nesrirat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0bed78ae-6d2d-11ec-bf97-e4029bed7faa',
  '411',
  'Маънавият',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0bed78ae-6d2d-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"411","Description":"Маънавият"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c64d0571-71d8-11ec-bf97-e4029bed7faa',
  '1117',
  'Gold',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c64d0571-71d8-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1117","Description":"Gold"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fd5ee7a6-6de8-11ec-bf97-e4029bed7faa',
  '414',
  'elsahhar',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fd5ee7a6-6de8-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"414","Description":"elsahhar"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '59cff46a-6eca-11ec-bf97-e4029bed7faa',
  '422',
  'Эрон',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"59cff46a-6eca-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"422","Description":"Эрон"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2a5e95d7-6ed6-11ec-bf97-e4029bed7faa',
  '1102',
  '<<Казанская недвижимость>>',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2a5e95d7-6ed6-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1102","Description":"<<Казанская недвижимость>>"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '1a4aa7fc-7113-11ec-bf97-e4029bed7faa',
  '1112',
  'Standart Poligraph Books',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"1a4aa7fc-7113-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1112","Description":"Standart Poligraph Books"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0100ffc0-8315-11ec-bfdc-f8633fc0c19a',
  '1205',
  'Zoikan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0100ffc0-8315-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1205","Description":"Zoikan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'fb26232b-7461-11ec-bf97-e4029bed7faa',
  '1145',
  'Flex',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"fb26232b-7461-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1145","Description":"Flex"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8777d5ac-751b-11ec-bf97-e4029bed7faa',
  '1151',
  'Конструктор',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8777d5ac-751b-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1151","Description":"Конструктор"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '77f5eadb-751c-11ec-bf97-e4029bed7faa',
  '1152',
  'Fozil Kalom media',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"77f5eadb-751c-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1152","Description":"Fozil Kalom media"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5f527716-75b9-11ec-bf97-e4029bed7faa',
  '1153',
  'Сделано в России',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5f527716-75b9-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1153","Description":"Сделано в России"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f1a16ef0-7864-11ec-bf9a-e4029bed7faa',
  '1167',
  'Az-Zahraan',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f1a16ef0-7864-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1167","Description":"Az-Zahraan"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd5fb6b0a-76aa-11ec-bf9a-e4029bed7faa',
  '1160',
  'Mutercim Kitab',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d5fb6b0a-76aa-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1160","Description":"Mutercim Kitab"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9470f7a9-7770-11ec-bf9a-e4029bed7faa',
  '1163',
  'Ayfa-Merve',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9470f7a9-7770-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1163","Description":"Ayfa-Merve"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c59826d0-785d-11ec-bf9a-e4029bed7faa',
  '1166',
  'Voiz.uz',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c59826d0-785d-11ec-bf9a-e4029bed7faa","DeletionMark":"false","Code":"1166","Description":"Voiz.uz"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6377a98e-78ef-11ec-bf9b-e4029bed7faa',
  '1168',
  'Букварю',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6377a98e-78ef-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"1168","Description":"Букварю"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a8ef9cfd-78f0-11ec-bf9b-e4029bed7faa',
  '1169',
  'Unimax',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a8ef9cfd-78f0-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"1169","Description":"Unimax"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8111dffc-7a75-11ec-bf9b-e4029bed7faa',
  '1172',
  'Firdavs',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8111dffc-7a75-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"1172","Description":"Firdavs"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '955d6952-7a75-11ec-bf9b-e4029bed7faa',
  '1173',
  'Al-Medina',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"955d6952-7a75-11ec-bf9b-e4029bed7faa","DeletionMark":"false","Code":"1173","Description":"Al-Medina"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '97078878-2f05-11ec-bfd0-f8633fc0c197',
  '238',
  'Kolor Pak',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"97078878-2f05-11ec-bfd0-f8633fc0c197","DeletionMark":"false","Code":"238","Description":"Kolor Pak"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7dadc468-31c9-11ec-bfd5-f8633fc0c197',
  '252',
  'Edelveys Print',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7dadc468-31c9-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"252","Description":"Edelveys Print"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b6e208ec-3225-11ec-bfd5-f8633fc0c197',
  '254',
  'Центрполиграф',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b6e208ec-3225-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"254","Description":"Центрполиграф"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4b5243a1-3234-11ec-bfd5-f8633fc0c197',
  '258',
  'Nomen est omen',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4b5243a1-3234-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"258","Description":"Nomen est omen"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '75467872-3238-11ec-bfd5-f8633fc0c197',
  '260',
  'Nishon-Noshir',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"75467872-3238-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"260","Description":"Nishon-Noshir"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ee2d6954-3262-11ec-bfd5-f8633fc0c197',
  '263',
  'Нодирабегим нашриёти',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ee2d6954-3262-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"263","Description":"Нодирабегим нашриёти"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5e10efe0-326a-11ec-bfd5-f8633fc0c197',
  '265',
  'Тошкент Маьнавият',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5e10efe0-326a-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"265","Description":"Тошкент Маьнавият"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '010e656c-327e-11ec-bfd5-f8633fc0c197',
  '267',
  'Минск Харвест',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"010e656c-327e-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"267","Description":"Минск Харвест"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '16ceb6f7-328c-11ec-bfd5-f8633fc0c197',
  '269',
  'санкт-петербургсского государственного университета',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"16ceb6f7-328c-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"269","Description":"санкт-петербургсского государственного университета"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0062f66c-3295-11ec-bfd5-f8633fc0c197',
  '272',
  'Олимп-Бизнес',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0062f66c-3295-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"272","Description":"Олимп-Бизнес"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c7980798-32e7-11ec-bfd5-f8633fc0c197',
  '273',
  'Ювента',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c7980798-32e7-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"273","Description":"Ювента"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3c6ffee7-16d0-11ec-b8e4-dcf50579cf96',
  '33',
  'Зиё нашр',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3c6ffee7-16d0-11ec-b8e4-dcf50579cf96","DeletionMark":"false","Code":"33","Description":"Зиё нашр"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3deaf07c-32e9-11ec-bfd5-f8633fc0c197',
  '274',
  'Warner Bros',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3deaf07c-32e9-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"274","Description":"Warner Bros"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '82212368-32ff-11ec-bfd5-f8633fc0c197',
  '276',
  'Baski',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"82212368-32ff-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"276","Description":"Baski"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '186e2b51-3300-11ec-bfd5-f8633fc0c197',
  '277',
  'Tika',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"186e2b51-3300-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"277","Description":"Tika"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '25979bdf-c885-11ec-bfe7-f8633fc0c19a',
  '1279',
  'ООО Симбат',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"25979bdf-c885-11ec-bfe7-f8633fc0c19a","DeletionMark":"false","Code":"1279","Description":"ООО Симбат"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f9c1c841-33e7-11ec-bfd5-f8633fc0c197',
  '280',
  'Нестор Академик',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f9c1c841-33e7-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"280","Description":"Нестор Академик"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '90b84082-33ef-11ec-bfd5-f8633fc0c197',
  '281',
  'Lider Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"90b84082-33ef-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"281","Description":"Lider Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '818e2c9e-3491-11ec-bfd5-f8633fc0c197',
  '285',
  'Payam Toos Publications 2 (Iran)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"818e2c9e-3491-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"285","Description":"Payam Toos Publications 2 (Iran)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '077d494d-69fc-11ec-bf97-e4029bed7faa',
  '400',
  'Mitti yulduz',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"077d494d-69fc-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"400","Description":"Mitti yulduz"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b0164e47-34b5-11ec-bfd5-f8633fc0c197',
  '290',
  'Ma''naviyat',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b0164e47-34b5-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"290","Description":"Ma''naviyat"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd2f4c1e6-3710-11ec-bfd5-f8633fc0c197',
  '296',
  'MA''NAVIYAT',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d2f4c1e6-3710-11ec-bfd5-f8633fc0c197","DeletionMark":"false","Code":"296","Description":"MA''NAVIYAT"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c13707d9-3a2e-11ec-bfd6-f8633fc0c19a',
  '303',
  'Evrika',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c13707d9-3a2e-11ec-bfd6-f8633fc0c19a","DeletionMark":"false","Code":"303","Description":"Evrika"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '303c06ec-3a30-11ec-bfd6-f8633fc0c19a',
  '304',
  'ИПП Уралский рабочий',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"303c06ec-3a30-11ec-bfd6-f8633fc0c19a","DeletionMark":"false","Code":"304","Description":"ИПП Уралский рабочий"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'daef39fb-3bcd-11ec-bfd7-f8633fc0c19a',
  '315',
  'Wiley',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"daef39fb-3bcd-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"315","Description":"Wiley"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'df5741e5-3bd1-11ec-bfd7-f8633fc0c19a',
  '318',
  'Малыш',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"df5741e5-3bd1-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"318","Description":"Малыш"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '075a9004-3bcf-11ec-bfd7-f8633fc0c19a',
  '316',
  'москва Эксмо Умма',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"075a9004-3bcf-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"316","Description":"москва Эксмо Умма"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd5e8e8c6-3c86-11ec-bfd7-f8633fc0c19a',
  '327',
  'Антураж',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d5e8e8c6-3c86-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"327","Description":"Антураж"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bd0c5bd7-3be4-11ec-bfd7-f8633fc0c19a',
  '323',
  'Издательство Манн Иванов и Фербер',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bd0c5bd7-3be4-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"323","Description":"Издательство Манн Иванов и Фербер"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4a691a9f-3c88-11ec-bfd7-f8633fc0c19a',
  '328',
  'Мозайка',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4a691a9f-3c88-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"328","Description":"Мозайка"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '458888d7-3ca8-11ec-bfd7-f8633fc0c19a',
  '330',
  'Олма медиа групп Москва',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"458888d7-3ca8-11ec-bfd7-f8633fc0c19a","DeletionMark":"false","Code":"330","Description":"Олма медиа групп Москва"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bb0dd3e9-5362-11ec-bfd8-f8633fc0c19a',
  '363',
  'MERVE',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bb0dd3e9-5362-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"363","Description":"MERVE"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '91891b4e-4b5e-11ec-b9ee-d8f3bc78ffb1',
  '353',
  'Умка',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"91891b4e-4b5e-11ec-b9ee-d8f3bc78ffb1","DeletionMark":"false","Code":"353","Description":"Умка"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bf737206-8cbe-11ed-802a-f8633fc0c19a',
  '1368',
  'Signet (GB)',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bf737206-8cbe-11ed-802a-f8633fc0c19a","DeletionMark":"false","Code":"1368","Description":"Signet (GB)"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6fb2c2b2-4609-11ec-bfd8-f8633fc0c19a',
  '344',
  'Издатель Эжаев А.К',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6fb2c2b2-4609-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"344","Description":"Издатель Эжаев А.К"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '23a28b0f-460e-11ec-bfd8-f8633fc0c19a',
  '346',
  'Andrews McMeel Publishing',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"23a28b0f-460e-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"346","Description":"Andrews McMeel Publishing"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7583ecd8-83db-11ec-bfdc-f8633fc0c19a',
  '1216',
  'Siyer Yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7583ecd8-83db-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1216","Description":"Siyer Yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '48db0950-8321-11ec-bfdc-f8633fc0c19a',
  '1207',
  'Artistic Rabbit',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"48db0950-8321-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1207","Description":"Artistic Rabbit"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c538c233-4f31-11ec-bfd8-f8633fc0c19a',
  '355',
  'Farg''ona',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c538c233-4f31-11ec-bfd8-f8633fc0c19a","DeletionMark":"false","Code":"355","Description":"Farg''ona"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'bca2dcb6-8247-11ec-bfdc-f8633fc0c19a',
  '1199',
  'Dreams Intention Plast',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"bca2dcb6-8247-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1199","Description":"Dreams Intention Plast"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8a258065-5c1f-11ec-bfd9-f8633fc0c19a',
  '370',
  'Phantom-Press',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8a258065-5c1f-11ec-bfd9-f8633fc0c19a","DeletionMark":"false","Code":"370","Description":"Phantom-Press"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '18140b75-3950-11f0-ab4c-f8633fc0c19a',
  '1534',
  'Изготовлено в России',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"18140b75-3950-11f0-ab4c-f8633fc0c19a","DeletionMark":"false","Code":"1534","Description":"Изготовлено в России"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '82b07566-7ce3-11ec-bfdc-f8633fc0c19a',
  '1178',
  'Издательство "Диля"',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"82b07566-7ce3-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1178","Description":"Издательство \"Диля\""}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e2837bd3-836b-11ec-bfdc-f8633fc0c19a',
  '1209',
  'Hayykıtap',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e2837bd3-836b-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1209","Description":"Hayykıtap"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'd3e2eeff-8372-11ec-bfdc-f8633fc0c19a',
  '1211',
  'Siyer',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"d3e2eeff-8372-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1211","Description":"Siyer"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '9a98ef10-837a-11ec-bfdc-f8633fc0c19a',
  '1214',
  'Olimpos',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"9a98ef10-837a-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1214","Description":"Olimpos"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c0f1121d-8376-11ec-bfdc-f8633fc0c19a',
  '1212',
  'Huküm kitap',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c0f1121d-8376-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1212","Description":"Huküm kitap"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e318b358-8377-11ec-bfdc-f8633fc0c19a',
  '1213',
  'Olimpos Yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e318b358-8377-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1213","Description":"Olimpos Yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '4b34ca0a-83da-11ec-bfdc-f8633fc0c19a',
  '1215',
  'Uğurböceği',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"4b34ca0a-83da-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1215","Description":"Uğurböceği"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '80dd26c9-83dc-11ec-bfdc-f8633fc0c19a',
  '1217',
  'C Planı Yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"80dd26c9-83dc-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1217","Description":"C Planı Yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5eab0be3-83dd-11ec-bfdc-f8633fc0c19a',
  '1218',
  'ÖNEMLİ KİTAP',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5eab0be3-83dd-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1218","Description":"ÖNEMLİ KİTAP"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '6152a275-83e0-11ec-bfdc-f8633fc0c19a',
  '1221',
  'Azim Dağıtım',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"6152a275-83e0-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1221","Description":"Azim Dağıtım"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c565cbd5-83e2-11ec-bfdc-f8633fc0c19a',
  '1222',
  'Uğurböceği yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c565cbd5-83e2-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1222","Description":"Uğurböceği yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '869fc2d8-83e6-11ec-bfdc-f8633fc0c19a',
  '1224',
  'Tahlil yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"869fc2d8-83e6-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1224","Description":"Tahlil yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c82fd8cf-83e4-11ec-bfdc-f8633fc0c19a',
  '1223',
  'PROFİL KİTAP',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c82fd8cf-83e4-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1223","Description":"PROFİL KİTAP"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '86ac6c56-83f0-11ec-bfdc-f8633fc0c19a',
  '1227',
  'genç okur',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"86ac6c56-83f0-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1227","Description":"genç okur"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a1f82afa-83f0-11ec-bfdc-f8633fc0c19a',
  '1228',
  'Elips kitap',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a1f82afa-83f0-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1228","Description":"Elips kitap"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3d3ff88e-8998-11ec-bfde-f8633fc0c19a',
  '1230',
  'Iqro',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3d3ff88e-8998-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"1230","Description":"Iqro"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'ddb62b53-8e44-11ec-bfde-f8633fc0c19a',
  '1232',
  'Made in Tunisia',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"ddb62b53-8e44-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"1232","Description":"Made in Tunisia"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'aaec57fb-90be-11ec-bfde-f8633fc0c19a',
  '1233',
  'Ahlan Perfume',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"aaec57fb-90be-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"1233","Description":"Ahlan Perfume"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '867d4396-90c7-11ec-bfde-f8633fc0c19a',
  '1235',
  'Shams',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"867d4396-90c7-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"1235","Description":"Shams"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'c65578e0-93db-11ec-bfde-f8633fc0c19a',
  '1237',
  'Sure yayınları',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"c65578e0-93db-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"1237","Description":"Sure yayınları"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '52769dc4-994a-11ec-bfdf-f8633fc0c19a',
  '1241',
  'Daral Beyrouti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"52769dc4-994a-11ec-bfdf-f8633fc0c19a","DeletionMark":"false","Code":"1241","Description":"Daral Beyrouti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5387b117-9eaa-11ec-bfe1-f8633fc0c19a',
  '1244',
  'Arena International',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5387b117-9eaa-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1244","Description":"Arena International"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7a852a29-a1c4-11ec-bfe1-f8633fc0c19a',
  '1247',
  'Student''s Book',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7a852a29-a1c4-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1247","Description":"Student''s Book"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '2fdd67e2-a507-11ec-bfe1-f8633fc0c19a',
  '1255',
  'Siraç Yayınevi',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"2fdd67e2-a507-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1255","Description":"Siraç Yayınevi"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a2fae29e-7d06-11ec-bfdc-f8633fc0c19a',
  '1180',
  'Дом Славянской книги',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a2fae29e-7d06-11ec-bfdc-f8633fc0c19a","DeletionMark":"false","Code":"1180","Description":"Дом Славянской книги"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '27d12f84-a840-11ec-bfe1-f8633fc0c19a',
  '1261',
  'Product of Italy',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"27d12f84-a840-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1261","Description":"Product of Italy"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '8692915b-3864-11f0-ab4b-f8633fc0c19a',
  '1532',
  'Alfred A Knopf',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"8692915b-3864-11f0-ab4b-f8633fc0c19a","DeletionMark":"false","Code":"1532","Description":"Alfred A Knopf"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'edfbb0ac-c6f0-11ec-bfe6-f8633fc0c19a',
  '1272',
  'Девар Медиа',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"edfbb0ac-c6f0-11ec-bfe6-f8633fc0c19a","DeletionMark":"false","Code":"1272","Description":"Девар Медиа"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dfef722e-c7b6-11ec-bfe6-f8633fc0c19a',
  '1275',
  'Гэри  Д',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dfef722e-c7b6-11ec-bfe6-f8633fc0c19a","DeletionMark":"false","Code":"1275","Description":"Гэри  Д"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '179e4943-a45c-11ec-bfe1-f8633fc0c19a',
  '1253',
  'Dar al-Shifa Turkey',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"179e4943-a45c-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1253","Description":"Dar al-Shifa Turkey"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'f89fe485-f217-11ec-bfef-10e7c6e34316',
  '1292',
  'Darul Bashair Al-Islamiyyah',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"f89fe485-f217-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1292","Description":"Darul Bashair Al-Islamiyyah"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e06c123d-a506-11ec-bfe1-f8633fc0c19a',
  '1254',
  'Sirac Yayinlari',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e06c123d-a506-11ec-bfe1-f8633fc0c19a","DeletionMark":"false","Code":"1254","Description":"Sirac Yayinlari"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '48b9dfb7-cbba-11ec-bfe7-f8633fc0c19a',
  '1283',
  'Караван',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"48b9dfb7-cbba-11ec-bfe7-f8633fc0c19a","DeletionMark":"false","Code":"1283","Description":"Караван"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'cafdc3ab-f218-11ec-bfef-10e7c6e34316',
  '1293',
  'Dar Ibn Kathir, Beirut',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"cafdc3ab-f218-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1293","Description":"Dar Ibn Kathir, Beirut"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '60a665a2-f21f-11ec-bfef-10e7c6e34316',
  '1296',
  'Dar AlFikr',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"60a665a2-f21f-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1296","Description":"Dar AlFikr"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7b285adb-f230-11ec-bfef-10e7c6e34316',
  '1299',
  'Siraç Publications',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7b285adb-f230-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1299","Description":"Siraç Publications"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e45c51a5-f2ee-11ec-bfef-10e7c6e34316',
  '1300',
  'Daru''n-Nafais',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e45c51a5-f2ee-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1300","Description":"Daru''n-Nafais"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'e64f2422-f30e-11ec-bfef-10e7c6e34316',
  '1301',
  'Daru Ibn Hazm',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"e64f2422-f30e-11ec-bfef-10e7c6e34316","DeletionMark":"false","Code":"1301","Description":"Daru Ibn Hazm"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '0de7ef22-f44d-11ec-bff0-10e7c6e34316',
  '1302',
  'Darul Kalem',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"0de7ef22-f44d-11ec-bff0-10e7c6e34316","DeletionMark":"false","Code":"1302","Description":"Darul Kalem"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3a94fbb0-f453-11ec-bff0-10e7c6e34316',
  '1303',
  'Dar Alghad Algadeed',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3a94fbb0-f453-11ec-bff0-10e7c6e34316","DeletionMark":"false","Code":"1303","Description":"Dar Alghad Algadeed"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '3c5355df-f465-11ec-bff0-10e7c6e34316',
  '1304',
  'Dar ul Fayha',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"3c5355df-f465-11ec-bff0-10e7c6e34316","DeletionMark":"false","Code":"1304","Description":"Dar ul Fayha"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'dcf6d67b-f552-11ec-bff0-10e7c6e34316',
  '1305',
  'Maktabah al-Bushra',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"dcf6d67b-f552-11ec-bff0-10e7c6e34316","DeletionMark":"false","Code":"1305","Description":"Maktabah al-Bushra"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '5b38e3a0-f863-11ec-bff1-10e7c6e34316',
  '1308',
  'Dauphin publications',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"5b38e3a0-f863-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1308","Description":"Dauphin publications"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '60c4b226-f925-11ec-bff1-10e7c6e34316',
  '1313',
  'Азбука-Классика',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"60c4b226-f925-11ec-bff1-10e7c6e34316","DeletionMark":"false","Code":"1313","Description":"Азбука-Классика"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '926f00cc-946f-11ec-bfde-f8633fc0c19a',
  '1238',
  'Saudia Arabia',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"926f00cc-946f-11ec-bfde-f8633fc0c19a","DeletionMark":"false","Code":"1238","Description":"Saudia Arabia"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'b938c801-02a7-11ed-bff5-10e7c6e34316',
  '1322',
  'Start Poligraf Invest',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"b938c801-02a7-11ed-bff5-10e7c6e34316","DeletionMark":"false","Code":"1322","Description":"Start Poligraf Invest"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  'a42898e4-738e-11ec-bf97-e4029bed7faa',
  '1137',
  'Made in Korea',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"a42898e4-738e-11ec-bf97-e4029bed7faa","DeletionMark":"false","Code":"1137","Description":"Made in Korea"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '55f2b8d1-17e2-11ed-bff8-f8633fc0c19a',
  '1325',
  'Bodomzor Invest',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"55f2b8d1-17e2-11ed-bff8-f8633fc0c19a","DeletionMark":"false","Code":"1325","Description":"Bodomzor Invest"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '453592f4-2123-11ed-bffb-f8633fc0c19a',
  '1326',
  'Gucci',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"453592f4-2123-11ed-bffb-f8633fc0c19a","DeletionMark":"false","Code":"1326","Description":"Gucci"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_nashr (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '97f2fe6c-29ac-11ed-bfff-f8633fc0c19a',
  '1328',
  'Faylasuflar nashriyoti',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"97f2fe6c-29ac-11ed-bfff-f8633fc0c19a","DeletionMark":"false","Code":"1328","Description":"Faylasuflar nashriyoti"}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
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
