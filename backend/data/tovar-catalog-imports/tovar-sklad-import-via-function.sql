-- Auto-generated. Do not edit manually.
-- Source: /Users/admin/Desktop/товар
-- CatalogObject: Склад
-- Blocks: 1
-- Requires function file: backend/data/tovar-catalog-import-functions.sql

BEGIN;

SELECT *
FROM public.fn_upsert_1c_catalog_object(
  'Склад',
  $xml$
<v8:CatalogObject.Склад>
			<v8:Ref xsi:type="v8:CatalogRef.Склад">477b5fe3-11a2-11ea-b1b3-00e04c364508</v8:Ref>
			<v8:DeletionMark>false</v8:DeletionMark>
			<v8:Code>1</v8:Code>
			<v8:Description>Основной склад</v8:Description>
			<v8:PredefinedDataName>ОсновнойСклад</v8:PredefinedDataName>
			<v8:Фирма xsi:type="v8:CatalogRef.Фирма">f8adb57c-ee7f-11e9-98d4-e89a8fa40239</v8:Фирма>
			<v8:ИНВЕНТАРИЗАЦИЯ>Нет</v8:ИНВЕНТАРИЗАЦИЯ>
			<v8:Касса/>
			<v8:Пр>false</v8:Пр>
			<v8:ИнвентаризацияДата>2023-01-06T18:18:49</v8:ИнвентаризацияДата>
			<v8:БириктирилганСклад>false</v8:БириктирилганСклад>
			<v8:АсосийСклад xsi:type="v8:CatalogRef.Склад">477b5fe3-11a2-11ea-b1b3-00e04c364508</v8:АсосийСклад>
			<v8:Актив>false</v8:Актив>
		</v8:CatalogObject.Склад>
  $xml$,
  'manual-import'
);

COMMIT;
