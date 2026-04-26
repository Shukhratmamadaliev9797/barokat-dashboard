-- Auto-generated. Do not edit manually.
-- Source: /Users/admin/Desktop/товар
-- CatalogObject: Фирма
-- Blocks: 1
-- Requires function file: backend/data/tovar-catalog-import-functions.sql

BEGIN;

SELECT *
FROM public.fn_upsert_1c_catalog_object(
  'Фирма',
  $xml$
<v8:CatalogObject.Фирма>
			<v8:Ref xsi:type="v8:CatalogRef.Фирма">f8adb57c-ee7f-11e9-98d4-e89a8fa40239</v8:Ref>
			<v8:DeletionMark>false</v8:DeletionMark>
			<v8:Code>2</v8:Code>
			<v8:Description>Barakot Book</v8:Description>
			<v8:Продавец/>
			<v8:Адрес>Наманган шахар Тошкент кўчаси</v8:Адрес>
			<v8:РасчСчет/>
			<v8:НаимБанка/>
			<v8:ГородБанка/>
			<v8:МФО/>
			<v8:ИНН/>
			<v8:Мобил1>+998692100038</v8:Мобил1>
			<v8:ОКОНХ/>
			<v8:ВидыФирма/>
			<v8:Телефон/>
			<v8:Склад xsi:type="v8:CatalogRef.Склад">00000000-0000-0000-0000-000000000000</v8:Склад>
		</v8:CatalogObject.Фирма>
  $xml$,
  'manual-import'
);

COMMIT;
