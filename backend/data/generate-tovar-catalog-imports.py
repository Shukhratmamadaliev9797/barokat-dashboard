#!/usr/bin/env python3
"""Generate per-object SQL import files from 1C XML export.

This generator does not convert manually. It creates SQL files that call:
  public.fn_upsert_1c_catalog_object(...)
for each CatalogObject block.
"""

from __future__ import annotations

import re
from collections import OrderedDict
from pathlib import Path

SOURCE_XML = Path('/Users/admin/Desktop/товар')
OUTPUT_DIR = Path('/Users/admin/Desktop/Barakot/barakot-book/backend/data/tovar-catalog-imports')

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


def object_slug(name: str) -> str:
    slug = OBJECT_TO_SLUG.get(name)
    if slug:
        return slug
    return f'obj-{abs(hash(name)) % 10_000_000:07d}'


def extract_blocks(xml_text: str) -> OrderedDict[str, list[str]]:
    pattern = re.compile(r'(<v8:CatalogObject\.([^>]+)>.*?</v8:CatalogObject\.\2>)', re.S)
    grouped: OrderedDict[str, list[str]] = OrderedDict()

    for full_block, object_name in pattern.findall(xml_text):
        grouped.setdefault(object_name, []).append(full_block)

    return grouped


def build_sql_for_object(object_name: str, blocks: list[str]) -> str:
    lines: list[str] = []
    lines.append('-- Auto-generated. Do not edit manually.')
    lines.append(f'-- Source: {SOURCE_XML}')
    lines.append(f'-- CatalogObject: {object_name}')
    lines.append(f'-- Blocks: {len(blocks)}')
    lines.append('-- Requires function file: backend/data/tovar-catalog-import-functions.sql')
    lines.append('')
    lines.append('BEGIN;')
    lines.append('')

    for block in blocks:
        lines.append('SELECT *')
        lines.append('FROM public.fn_upsert_1c_catalog_object(')
        lines.append(f"  '{object_name}',")
        lines.append('  $xml$')
        lines.append(block)
        lines.append('  $xml$,')
        lines.append("  'manual-import'")
        lines.append(');')
        lines.append('')

    lines.append('COMMIT;')
    lines.append('')
    return '\n'.join(lines)


def main() -> None:
    if not SOURCE_XML.exists():
        raise FileNotFoundError(f'Source XML not found: {SOURCE_XML}')

    xml_text = SOURCE_XML.read_text(encoding='utf-8', errors='ignore')
    grouped = extract_blocks(xml_text)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    readme_lines: list[str] = []
    readme_lines.append('Generated per-object SQL import files')
    readme_lines.append(f'Source: {SOURCE_XML}')
    readme_lines.append('')
    readme_lines.append('Run order recommendation:')
    readme_lines.append('1) tovar-catalog-import-functions.sql')
    readme_lines.append('2) files below (any order)')
    readme_lines.append('')

    total_blocks = 0
    for object_name, blocks in grouped.items():
        total_blocks += len(blocks)
        slug = object_slug(object_name)
        filename = f'tovar-{slug}-import-via-function.sql'
        output_file = OUTPUT_DIR / filename
        output_file.write_text(build_sql_for_object(object_name, blocks), encoding='utf-8')

        table_name = OBJECT_TO_TABLE.get(object_name, '(dynamic via function)')
        readme_lines.append(
            f'- {object_name}: {len(blocks)} blocks -> {filename} -> table {table_name}'
        )

    readme_lines.append('')
    readme_lines.append(f'Total objects: {len(grouped)}')
    readme_lines.append(f'Total blocks: {total_blocks}')

    (OUTPUT_DIR / 'README.txt').write_text('\n'.join(readme_lines) + '\n', encoding='utf-8')

    run_all_lines = ['-- psql helper file', '-- Run after function file is applied', '']
    for object_name in grouped.keys():
        slug = object_slug(object_name)
        run_all_lines.append(f"\\i {OUTPUT_DIR / f'tovar-{slug}-import-via-function.sql'}")
    run_all_lines.append('')
    (OUTPUT_DIR / 'run-all-imports.psql.sql').write_text('\n'.join(run_all_lines), encoding='utf-8')

    print(f'Generated directory: {OUTPUT_DIR}')
    print(f'Objects: {len(grouped)}')
    for object_name, blocks in grouped.items():
        print(f'  {object_name}: {len(blocks)}')


if __name__ == '__main__':
    main()
