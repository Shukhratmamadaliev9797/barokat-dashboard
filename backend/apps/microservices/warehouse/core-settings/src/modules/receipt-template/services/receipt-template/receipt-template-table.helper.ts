import { DataSource } from 'typeorm';

export async function ensureReceiptTemplateTable(
  dataSource: DataSource,
  state: { ensured: boolean },
): Promise<void> {
  if (state.ensured) return;

  await dataSource.manager.query(`
    CREATE TABLE IF NOT EXISTS pos_receipt_template (
      id SERIAL PRIMARY KEY,
      warehouse_id INTEGER NOT NULL UNIQUE,
      store_name VARCHAR(255) NOT NULL DEFAULT 'Barakot Book',
      footer_text VARCHAR(500) NOT NULL DEFAULT 'Xaridingiz uchun rahmat!',
      show_qr BOOLEAN NOT NULL DEFAULT true,
      show_seller BOOLEAN NOT NULL DEFAULT true,
      show_party BOOLEAN NOT NULL DEFAULT true,
      store_phone VARCHAR(64) NOT NULL DEFAULT '+998 90 123 45 67',
      store_address VARCHAR(255) NOT NULL DEFAULT 'Toshkent sh., Chilonzor',
      paper_size VARCHAR(16) NOT NULL DEFAULT '80mm',
      show_date_time BOOLEAN NOT NULL DEFAULT true,
      show_document_number BOOLEAN NOT NULL DEFAULT true,
      show_header_divider BOOLEAN NOT NULL DEFAULT true,
      header_align VARCHAR(16) NOT NULL DEFAULT 'center',
      footer_align VARCHAR(16) NOT NULL DEFAULT 'center',
      qr_position VARCHAR(16) NOT NULL DEFAULT 'bottom',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await dataSource.manager.query(`
    ALTER TABLE pos_receipt_template
    ADD COLUMN IF NOT EXISTS store_phone VARCHAR(64) NOT NULL DEFAULT '+998 90 123 45 67',
    ADD COLUMN IF NOT EXISTS store_address VARCHAR(255) NOT NULL DEFAULT 'Toshkent sh., Chilonzor',
    ADD COLUMN IF NOT EXISTS paper_size VARCHAR(16) NOT NULL DEFAULT '80mm',
    ADD COLUMN IF NOT EXISTS show_date_time BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN IF NOT EXISTS show_document_number BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN IF NOT EXISTS show_header_divider BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN IF NOT EXISTS header_align VARCHAR(16) NOT NULL DEFAULT 'center',
    ADD COLUMN IF NOT EXISTS footer_align VARCHAR(16) NOT NULL DEFAULT 'center',
    ADD COLUMN IF NOT EXISTS qr_position VARCHAR(16) NOT NULL DEFAULT 'bottom'
  `);

  state.ensured = true;
}
