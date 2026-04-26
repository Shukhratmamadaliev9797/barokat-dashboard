import { DataSource } from 'typeorm';
import { UpdateReceiptTemplateDto } from '../../dto/update-receipt-template.dto';
import { ReceiptTemplateRow } from './receipt-template.types';
import {
  normalizeAlign,
  normalizePaperSize,
  normalizeQrPosition,
  normalizeText,
  toBoolean,
} from './receipt-template.utils';

export async function updateReceiptTemplateRow(args: {
  dataSource: DataSource;
  warehouseId: number;
  dto: UpdateReceiptTemplateDto;
  current: ReceiptTemplateRow;
}): Promise<ReceiptTemplateRow> {
  const { dataSource, warehouseId, dto, current } = args;
  const nextStoreName = normalizeText(dto.storeName, current.storeName, 255);
  const nextFooterText = normalizeText(dto.footerText, current.footerText, 500);
  const nextShowQr = dto.showQr ?? toBoolean(current.showQr, true);
  const nextShowSeller = dto.showSeller ?? toBoolean(current.showSeller, true);
  const nextShowParty = dto.showParty ?? toBoolean(current.showParty, true);
  const nextStorePhone = normalizeText(dto.storePhone, current.storePhone, 64);
  const nextStoreAddress = normalizeText(
    dto.storeAddress,
    current.storeAddress,
    255,
  );
  const nextPaperSize = normalizePaperSize(dto.paperSize ?? current.paperSize);
  const nextShowDateTime =
    dto.showDateTime ?? toBoolean(current.showDateTime, true);
  const nextShowDocumentNumber =
    dto.showDocumentNumber ?? toBoolean(current.showDocumentNumber, true);
  const nextShowHeaderDivider =
    dto.showHeaderDivider ?? toBoolean(current.showHeaderDivider, true);
  const nextHeaderAlign = normalizeAlign(
    dto.headerAlign ?? current.headerAlign,
  );
  const nextFooterAlign = normalizeAlign(
    dto.footerAlign ?? current.footerAlign,
  );
  const nextQrPosition = normalizeQrPosition(
    dto.qrPosition ?? current.qrPosition,
  );

  const rows = await dataSource.manager.query<ReceiptTemplateRow[]>(
    `
    INSERT INTO pos_receipt_template (
      warehouse_id,
      store_name,
      footer_text,
      show_qr,
      show_seller,
      show_party,
      store_phone,
      store_address,
      paper_size,
      show_date_time,
      show_document_number,
      show_header_divider,
      header_align,
      footer_align,
      qr_position,
      updated_at
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, NOW())
    ON CONFLICT (warehouse_id) DO UPDATE SET
      store_name = EXCLUDED.store_name,
      footer_text = EXCLUDED.footer_text,
      show_qr = EXCLUDED.show_qr,
      show_seller = EXCLUDED.show_seller,
      show_party = EXCLUDED.show_party,
      store_phone = EXCLUDED.store_phone,
      store_address = EXCLUDED.store_address,
      paper_size = EXCLUDED.paper_size,
      show_date_time = EXCLUDED.show_date_time,
      show_document_number = EXCLUDED.show_document_number,
      show_header_divider = EXCLUDED.show_header_divider,
      header_align = EXCLUDED.header_align,
      footer_align = EXCLUDED.footer_align,
      qr_position = EXCLUDED.qr_position,
      updated_at = NOW()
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
    [
      warehouseId,
      nextStoreName,
      nextFooterText,
      nextShowQr,
      nextShowSeller,
      nextShowParty,
      nextStorePhone,
      nextStoreAddress,
      nextPaperSize,
      nextShowDateTime,
      nextShowDocumentNumber,
      nextShowHeaderDivider,
      nextHeaderAlign,
      nextFooterAlign,
      nextQrPosition,
    ],
  );

  return rows[0] ?? current;
}
