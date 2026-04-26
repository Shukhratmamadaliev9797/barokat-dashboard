-- Auto-generated pure SQL (no XML blocks embedded).
-- Source: /Users/admin/Desktop/товар
-- CatalogObject: ВЕСЫ
-- Target table: stg_1c_vesy
-- Blocks: 4

BEGIN;

CREATE TABLE IF NOT EXISTS public.stg_1c_vesy (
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
CREATE UNIQUE INDEX IF NOT EXISTS stg_1c_vesy_ref_uq ON public.stg_1c_vesy (ref);
CREATE INDEX IF NOT EXISTS stg_1c_vesy_code_idx ON public.stg_1c_vesy (code);

INSERT INTO public.stg_1c_vesy (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '7e854007-7733-11f0-a6ce-d8f3bc78ffb2',
  '9',
  '9786058187719',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"7e854007-7733-11f0-a6ce-d8f3bc78ffb2","DeletionMark":"false","Code":"9","Description":"9786058187719","Тип0":null,"ТспИп":null,"Порт":"0","ТспИпДоп":null,"ПортДоп":"0","Тип":null,"ТспИпДоп1":null,"ПортДоп1":"0","Тип1":null,"ТспИпДоп2":null,"ПортДоп2":"0","Тип2":null,"ТспИпДоп3":null,"ПортДоп3":"0","Тип3":null,"ТспИпДоп4":null,"ПортДоп4":"0","Тип4":null}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_vesy (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '596b73b8-6aa3-11ef-a53c-d8f3bc78ffb2',
  '8',
  '9789910968280',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"596b73b8-6aa3-11ef-a53c-d8f3bc78ffb2","DeletionMark":"false","Code":"8","Description":"9789910968280","Тип0":null,"ТспИп":null,"Порт":"0","ТспИпДоп":null,"ПортДоп":"0","Тип":null,"ТспИпДоп1":null,"ПортДоп1":"0","Тип1":null,"ТспИпДоп2":null,"ПортДоп2":"0","Тип2":null,"ТспИпДоп3":null,"ПортДоп3":"0","Тип3":null,"ТспИпДоп4":null,"ПортДоп4":"0","Тип4":null}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_vesy (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '68441952-7f5a-11ec-8260-8056f2eb3d96',
  '5',
  '9789943694583',
  FALSE,
  NULL,
  NULL,
  NULL,
  '{"Ref":"68441952-7f5a-11ec-8260-8056f2eb3d96","DeletionMark":"false","Code":"5","Description":"9789943694583","Тип0":null,"ТспИп":null,"Порт":"0","ТспИпДоп":null,"ПортДоп":"0","Тип":null,"ТспИпДоп1":null,"ПортДоп1":"0","Тип1":null,"ТспИпДоп2":null,"ПортДоп2":"0","Тип2":null,"ТспИпДоп3":null,"ПортДоп3":"0","Тип3":null,"ТспИпДоп4":null,"ПортДоп4":"0","Тип4":null}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  deletion_mark = EXCLUDED.deletion_mark,
  is_folder = EXCLUDED.is_folder,
  parent_ref = EXCLUDED.parent_ref,
  predefined_data_name = EXCLUDED.predefined_data_name,
  payload = EXCLUDED.payload,
  source_xml = EXCLUDED.source_xml,
  updated_at = now(),
  updated_by = EXCLUDED.updated_by;

INSERT INTO public.stg_1c_vesy (
  ref,
  code,
  description,
  deletion_mark,
  is_folder,
  parent_ref,
  predefined_data_name,
  payload,
  source_xml,
  created_by,
  updated_by
)
VALUES (
  '26cb81f6-ff8f-11e9-8283-5c93a2ad9868',
  '3',
  'ОБЩИЕ ТОВАР',
  FALSE,
  NULL,
  NULL,
  'ОБЩИЕ_ТОВАР',
  '{"Ref":"26cb81f6-ff8f-11e9-8283-5c93a2ad9868","DeletionMark":"false","Code":"3","Description":"ОБЩИЕ ТОВАР","PredefinedDataName":"ОБЩИЕ_ТОВАР","Тип0":"ШТРИХ_ПРИНТ","ТспИп":"192.168.0.202","Порт":"2201","ТспИпДоп":null,"ПортДоп":"0","Тип":null,"ТспИпДоп1":null,"ПортДоп1":"0","Тип1":null,"ТспИпДоп2":null,"ПортДоп2":"0","Тип2":null,"ТспИпДоп3":null,"ПортДоп3":"0","Тип3":null,"ТспИпДоп4":null,"ПортДоп4":"0","Тип4":null}'::jsonb,
  'generated-from-1c-xml-file',
  'manual-import',
  'manual-import'
)
ON CONFLICT (ref) DO UPDATE SET
  code = EXCLUDED.code,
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
