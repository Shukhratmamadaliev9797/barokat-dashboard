export function buildProductTurnoverBaseCte(): string {
  return `
      WITH movement_base AS (
        SELECT
          sm.*,
          CASE
            WHEN NULLIF(TRIM(sm.book_variant_id::text), '') ~ '^[0-9]+$'
              THEN REGEXP_REPLACE(
                NULLIF(TRIM(sm.book_variant_id::text), ''),
                '^0+(?=\\d)',
                ''
              )
            ELSE NULL
          END AS safe_book_variant_key
        FROM stock_movement sm
        WHERE sm."isActive" = true
          AND NULLIF(TRIM(sm.warehouse_id::text), '') = $1::text
          AND sm.moved_at <= $3
      ),
      movement_agg AS (
        SELECT
          mb.safe_book_variant_key AS book_variant_key,
          COALESCE(
            SUM(
              CASE
                WHEN mb.moved_at < $2
                  THEN CASE WHEN mb.direction = 'IN' THEN mb.quantity ELSE -mb.quantity END
                ELSE 0
              END
            ),
            0
          ) AS opening_qty,
          COALESCE(
            SUM(
              CASE
                WHEN mb.moved_at >= $2 AND mb.moved_at <= $3 AND mb.direction = 'IN'
                  THEN mb.quantity
                ELSE 0
              END
            ),
            0
          ) AS period_in_qty,
          COALESCE(
            SUM(
              CASE
                WHEN mb.moved_at >= $2 AND mb.moved_at <= $3 AND mb.direction = 'OUT'
                  THEN mb.quantity
                ELSE 0
              END
            ),
            0
          ) AS period_out_qty
        FROM movement_base mb
        WHERE mb.safe_book_variant_key IS NOT NULL
        GROUP BY mb.safe_book_variant_key
      ),
      variant_base AS (
        SELECT
          bv.id AS book_variant_id,
          COALESCE(
            NULLIF(b.product_name, ''),
            NULLIF(b.title, ''),
            NULLIF(TRIM(bv.code::text), ''),
            CONCAT('Variant #', bv.id::text)
          ) AS title,
          NULLIF(TRIM(bv.code::text), '') AS code,
          CASE WHEN b.item_type = 'product' THEN 'product' ELSE 'book' END AS item_type,
          COALESCE(ma.opening_qty, 0)::numeric(18, 3) AS opening_qty,
          COALESCE(ma.period_in_qty, 0)::numeric(18, 3) AS period_in_qty,
          COALESCE(ma.period_out_qty, 0)::numeric(18, 3) AS period_out_qty,
          (
            COALESCE(ma.opening_qty, 0)
            + COALESCE(ma.period_in_qty, 0)
            - COALESCE(ma.period_out_qty, 0)
          )::numeric(18, 3) AS closing_qty,
          (
            CASE
              WHEN $4 = 'incoming' THEN COALESCE(lp.supplier_price, lp.cost_price, 0)
              WHEN $4 = 'wholesale' THEN COALESCE(lp.wholesale_price, 0)
              WHEN $4 = 'retail' THEN COALESCE(lp.retail_price, 0)
              ELSE COALESCE(lp.sale_price, 0)
            END
          )::numeric(14, 2) AS unit_price_uzs
        FROM movement_agg ma
        INNER JOIN book_variant bv
          ON bv.id::text = ma.book_variant_key
         AND bv."isActive" = true
        LEFT JOIN book b
          ON b.id::text = NULLIF(TRIM(bv.book_id::text), '')
        LEFT JOIN LATERAL (
          SELECT
            sl.cost_price,
            sl.supplier_price,
            sl.wholesale_price,
            sl.sale_price,
            sl.retail_price
          FROM stock_lot sl
          INNER JOIN stock_lot_ownership slo
            ON NULLIF(TRIM(slo.stock_lot_id::text), '') = sl.id::text
           AND slo."isActive" = true
           AND slo.owner_type = 'warehouse'
           AND NULLIF(TRIM(slo.owner_id::text), '') = $1::text
          WHERE sl."isActive" = true
            AND NULLIF(TRIM(sl.book_variant_id::text), '') = bv.id::text
          ORDER BY sl.received_at DESC, sl.id DESC
          LIMIT 1
        ) lp ON true
      )
    `;
}
