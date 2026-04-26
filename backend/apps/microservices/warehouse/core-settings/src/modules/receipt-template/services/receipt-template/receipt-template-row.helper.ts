import { DataSource } from 'typeorm';
import { ReceiptTemplateRow } from './receipt-template.types';
import { defaultReceiptTemplateRow } from './receipt-template.utils';

export async function findOrCreateReceiptTemplateRow(
  dataSource: DataSource,
  warehouseId: number,
): Promise<ReceiptTemplateRow> {
  const rows = await dataSource.manager.query<ReceiptTemplateRow[]>(
    `
    INSERT INTO pos_receipt_template (warehouse_id)
    VALUES ($1)
    ON CONFLICT (warehouse_id) DO NOTHING
    RETURNING
      warehouse_id AS "warehouseId",
      store_name AS "storeName",
      footer_text AS "footerText",
      show_qr AS "showQr",
      show_seller AS "showSeller",
      show_party AS "showParty",
      store_phone AS "storePhone",
      store_address AS "storeAddress",
      paper_size AS "paperSize",
      show_date_time AS "showDateTime",
      show_document_number AS "showDocumentNumber",
      show_header_divider AS "showHeaderDivider",
      header_align AS "headerAlign",
      footer_align AS "footerAlign",
      qr_position AS "qrPosition",
      updated_at AS "updatedAt"
    `,
    [warehouseId],
  );

  if (rows[0]) return rows[0];

  const existingRows = await dataSource.manager.query<ReceiptTemplateRow[]>(
    `
    SELECT
      warehouse_id AS "warehouseId",
      store_name AS "storeName",
      footer_text AS "footerText",
      show_qr AS "showQr",
      show_seller AS "showSeller",
      show_party AS "showParty",
      store_phone AS "storePhone",
      store_address AS "storeAddress",
      paper_size AS "paperSize",
      show_date_time AS "showDateTime",
      show_document_number AS "showDocumentNumber",
      show_header_divider AS "showHeaderDivider",
      header_align AS "headerAlign",
      footer_align AS "footerAlign",
      qr_position AS "qrPosition",
      updated_at AS "updatedAt"
    FROM pos_receipt_template
    WHERE warehouse_id = $1
    LIMIT 1
    `,
    [warehouseId],
  );

  return existingRows[0] ?? defaultReceiptTemplateRow(warehouseId);
}
