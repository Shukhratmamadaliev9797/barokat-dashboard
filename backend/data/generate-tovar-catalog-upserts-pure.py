#!/usr/bin/env python3
"""Generate pure SQL upsert files per 1C CatalogObject (without embedding XML blocks)."""

from __future__ import annotations

import hashlib
import json
import re
from collections import OrderedDict
from pathlib import Path
import xml.etree.ElementTree as ET

SOURCE_XML = Path('/Users/admin/Desktop/товар')
OUTPUT_DIR = Path('/Users/admin/Desktop/Barakot/barakot-book/backend/data/tovar-catalog-upserts-pure')
SOURCE_TAG = 'generated-from-1c-xml-file'
ACTOR = 'manual-import'

OBJECT_TO_TABLE = {
    'Товар': 'stg_1c_tovar',
    'Тури': 'stg_1c_turi',
    'Бренд': 'stg_1c_brend',
    'Модел': 'stg_1c_model',
    'ТипТовара': 'stg_1c_tip_tovara',
    'Нашр': 'stg_1c_nashr',
    'Бет': 'stg_1c_bet',
    'Полка': 'stg_1c_polka',
    'Склад': 'stg_1c_sklad',
    'Тиллар': 'stg_1c_tillar',
    'ВЕСЫ': 'stg_1c_vesy',
    'Фирма': 'stg_1c_firma',
}

OBJECT_TO_SLUG = {
    'Товар': 'tovar',
    'Тури': 'turi',
    'Бренд': 'brend',
    'Модел': 'model',
    'ТипТовара': 'tip-tovara',
    'Нашр': 'nashr',
    'Бет': 'bet',
    'Полка': 'polka',
    'Склад': 'sklad',
    'Тиллар': 'tillar',
    'ВЕСЫ': 'vesy',
    'Фирма': 'firma',
}


def local_name(tag: str) -> str:
    return tag.split('}', 1)[-1]


def sql_text(value: str | None) -> str:
    if value is None:
        return 'NULL'
    return "'" + value.replace("'", "''") + "'"


def sql_bool(value: bool | None) -> str:
    if value is None:
        return 'NULL'
    return 'TRUE' if value else 'FALSE'


def parse_bool(value: str | None, default: bool = False) -> bool:
    if value is None:
        return default
    v = value.strip().lower()
    if v in {'true', '1', 't', 'yes', 'y', 'ha'}:
        return True
    if v in {'false', '0', 'f', 'no', 'n', 'yoq', "yo'q"}:
        return False
    return default


def element_text(el: ET.Element) -> str | None:
    text = ''.join(el.itertext()).strip()
    return text or None


def normalize_for_parse(block_xml: str) -> ET.Element:
    wrapped = (
        '<root xmlns:v8="urn:v8" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'
        + block_xml
        + '</root>'
    )
    root = ET.fromstring(wrapped)
    return next(iter(root))


def extract_blocks(xml_text: str) -> OrderedDict[str, list[str]]:
    pattern = re.compile(r'(<v8:CatalogObject\.([^>]+)>.*?</v8:CatalogObject\.\2>)', re.S)
    grouped: OrderedDict[str, list[str]] = OrderedDict()

    for full_block, object_name in pattern.findall(xml_text):
        grouped.setdefault(object_name, []).append(full_block)

    return grouped


def default_table_name(object_name: str) -> str:
    return 'stg_1c_obj_' + hashlib.md5(object_name.encode('utf-8')).hexdigest()[:12]


def object_slug(object_name: str) -> str:
    return OBJECT_TO_SLUG.get(object_name, 'obj-' + hashlib.md5(object_name.encode('utf-8')).hexdigest()[:8])


def row_sql(object_name: str, block_xml: str) -> str:
    obj = normalize_for_parse(block_xml)

    payload: dict[str, str | None] = {}
    for ch in list(obj):
        payload[local_name(ch.tag)] = element_text(ch)

    ref = payload.get('Ref')
    code = payload.get('Code')
    description = payload.get('Description')
    parent_ref = payload.get('Parent')
    predefined_data_name = payload.get('PredefinedDataName')
    deletion_mark = parse_bool(payload.get('DeletionMark'), default=False)
    is_folder = parse_bool(payload.get('IsFolder'), default=False) if 'IsFolder' in payload else None

    if not ref:
        raw = f"{object_name}|{code or ''}|{description or ''}"
        ref = hashlib.md5(raw.encode('utf-8')).hexdigest()

    table_name = OBJECT_TO_TABLE.get(object_name, default_table_name(object_name))
    payload_json = json.dumps(payload, ensure_ascii=False, separators=(',', ':'))

    return (
        f"INSERT INTO public.{table_name} (\n"
        "  ref,\n"
        "  code,\n"
        "  description,\n"
        "  deletion_mark,\n"
        "  is_folder,\n"
        "  parent_ref,\n"
        "  predefined_data_name,\n"
        "  payload,\n"
        "  source_xml,\n"
        "  created_by,\n"
        "  updated_by\n"
        ")\n"
        "VALUES (\n"
        f"  {sql_text(ref)},\n"
        f"  {sql_text(code)},\n"
        f"  {sql_text(description)},\n"
        f"  {sql_bool(deletion_mark)},\n"
        f"  {sql_bool(is_folder)},\n"
        f"  {sql_text(parent_ref)},\n"
        f"  {sql_text(predefined_data_name)},\n"
        f"  {sql_text(payload_json)}::jsonb,\n"
        f"  {sql_text(SOURCE_TAG)},\n"
        f"  {sql_text(ACTOR)},\n"
        f"  {sql_text(ACTOR)}\n"
        ")\n"
        "ON CONFLICT (ref) DO UPDATE SET\n"
        "  code = EXCLUDED.code,\n"
        "  description = EXCLUDED.description,\n"
        "  deletion_mark = EXCLUDED.deletion_mark,\n"
        "  is_folder = EXCLUDED.is_folder,\n"
        "  parent_ref = EXCLUDED.parent_ref,\n"
        "  predefined_data_name = EXCLUDED.predefined_data_name,\n"
        "  payload = EXCLUDED.payload,\n"
        "  source_xml = EXCLUDED.source_xml,\n"
        "  updated_at = now(),\n"
        "  updated_by = EXCLUDED.updated_by;"
    )


def create_table_sql(table_name: str) -> str:
    return (
        f"CREATE TABLE IF NOT EXISTS public.{table_name} (\n"
        "  id bigserial PRIMARY KEY,\n"
        "  ref text NOT NULL,\n"
        "  code text,\n"
        "  description text,\n"
        "  deletion_mark boolean NOT NULL DEFAULT false,\n"
        "  is_folder boolean,\n"
        "  parent_ref text,\n"
        "  predefined_data_name text,\n"
        "  payload jsonb NOT NULL DEFAULT '{}'::jsonb,\n"
        "  source_xml text NOT NULL,\n"
        "  created_at timestamptz NOT NULL DEFAULT now(),\n"
        "  updated_at timestamptz NOT NULL DEFAULT now(),\n"
        "  created_by text,\n"
        "  updated_by text\n"
        ");\n"
        f"CREATE UNIQUE INDEX IF NOT EXISTS {table_name}_ref_uq ON public.{table_name} (ref);\n"
        f"CREATE INDEX IF NOT EXISTS {table_name}_code_idx ON public.{table_name} (code);"
    )


def generate_object_file(object_name: str, blocks: list[str]) -> tuple[str, str]:
    table_name = OBJECT_TO_TABLE.get(object_name, default_table_name(object_name))
    slug = object_slug(object_name)
    file_name = f'tovar-{slug}-upsert-pure.sql'

    parts = []
    parts.append('-- Auto-generated pure SQL (no XML blocks embedded).')
    parts.append(f'-- Source: {SOURCE_XML}')
    parts.append(f'-- CatalogObject: {object_name}')
    parts.append(f'-- Target table: {table_name}')
    parts.append(f'-- Blocks: {len(blocks)}')
    parts.append('')
    parts.append('BEGIN;')
    parts.append('')
    parts.append(create_table_sql(table_name))
    parts.append('')

    for block in blocks:
        parts.append(row_sql(object_name, block))
        parts.append('')

    parts.append('COMMIT;')
    parts.append('')

    (OUTPUT_DIR / file_name).write_text('\n'.join(parts), encoding='utf-8')
    return file_name, table_name


def main() -> None:
    if not SOURCE_XML.exists():
        raise FileNotFoundError(f'Source XML not found: {SOURCE_XML}')

    text = SOURCE_XML.read_text(encoding='utf-8', errors='ignore')
    grouped = extract_blocks(text)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    total_blocks = 0
    summary_lines = []
    summary_lines.append('Pure SQL files generated (XML blocks removed)')
    summary_lines.append(f'Source: {SOURCE_XML}')
    summary_lines.append('')

    run_all_lines = ['-- Run all pure upsert files', '']

    for object_name, blocks in grouped.items():
        total_blocks += len(blocks)
        file_name, table_name = generate_object_file(object_name, blocks)
        summary_lines.append(f'- {object_name}: {len(blocks)} -> {file_name} -> {table_name}')
        run_all_lines.append(f'\\i {OUTPUT_DIR / file_name}')

    summary_lines.append('')
    summary_lines.append(f'Total objects: {len(grouped)}')
    summary_lines.append(f'Total blocks: {total_blocks}')

    (OUTPUT_DIR / 'README.txt').write_text('\n'.join(summary_lines) + '\n', encoding='utf-8')
    (OUTPUT_DIR / 'run-all-upserts.psql.sql').write_text('\n'.join(run_all_lines) + '\n', encoding='utf-8')

    print(f'Generated: {OUTPUT_DIR}')
    print(f'Objects: {len(grouped)}')
    for object_name, blocks in grouped.items():
        print(f'  {object_name}: {len(blocks)}')


if __name__ == '__main__':
    main()
