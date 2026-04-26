import { NotFoundException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import type { SupplierDiscountQueryDto } from '../dto/supplier-discount-query.dto';
import type {
  SupplierDiscountListResponseDto,
} from '../dto/supplier-discount-response.dto';
import type { SupplierDiscount } from '../entities/supplier-discount.entity';
import { toSupplierDiscountListItem } from '../transformers/supplier-discount.transformer';

export async function findAllSupplierDiscounts(params: {
  repo: Repository<SupplierDiscount>;
  query: SupplierDiscountQueryDto;
}): Promise<SupplierDiscountListResponseDto> {
  const { repo, query } = params;
  const page = Math.max(1, Number(query.page ?? 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit ?? 20)));
  const paramsSql: Array<string | number> = [];
  const whereParts = ['d."isActive" = true'];

  if (query.supplierId) {
    paramsSql.push(query.supplierId);
    whereParts.push(`d.supplier_id = $${paramsSql.length}`);
  }
  if (query.status) {
    paramsSql.push(query.status);
    whereParts.push(`d.status = $${paramsSql.length}`);
  }

  const whereSql = whereParts.join(' AND ');
  const countRows = await repo.manager.query<Array<{ count: string | number }>>(
    `SELECT COUNT(*) AS count FROM supplier_discount d WHERE ${whereSql}`,
    paramsSql,
  );
  const total = Number(countRows[0]?.count ?? 0);

  const listParams = [...paramsSql, limit, (page - 1) * limit];
  const rows = await repo.manager.query<
    Array<SupplierDiscount & { supplierName?: string; purchaseReceiptNumber?: string }>
  >(
    `
      SELECT
        d.*,
        s.name AS "supplierName",
        pr.document_number AS "purchaseReceiptNumber"
      FROM supplier_discount d
      LEFT JOIN supplier s ON s.id = d.supplier_id
      LEFT JOIN purchase_receipt pr ON pr.id = d.purchase_receipt_id
      WHERE ${whereSql}
      ORDER BY d."createdAt" DESC, d.id DESC
      LIMIT $${listParams.length - 1}
      OFFSET $${listParams.length}
      `,
    listParams,
  );

  return { data: rows.map(toSupplierDiscountListItem), total, page, limit };
}

export async function findOneSupplierDiscount(params: {
  repo: Repository<SupplierDiscount>;
  id: number;
}): Promise<SupplierDiscount & { supplierName?: string; purchaseReceiptNumber?: string }> {
  const { repo, id } = params;
  const item = await repo.findOne({
    where: { id, isActive: true },
    relations: { lines: true },
  });
  if (!item) {
    throw new NotFoundException('Chegirma hujjati topilmadi');
  }
  item.lines = (item.lines ?? []).filter((line) => line.isActive);

  const metaRows = await repo.manager.query<
    Array<{ supplierName?: string; purchaseReceiptNumber?: string }>
  >(
    `
      SELECT s.name AS "supplierName", pr.document_number AS "purchaseReceiptNumber"
      FROM supplier_discount d
      LEFT JOIN supplier s ON s.id = d.supplier_id
      LEFT JOIN purchase_receipt pr ON pr.id = d.purchase_receipt_id
      WHERE d.id = $1
      `,
    [id],
  );
  return Object.assign(item, metaRows[0] ?? {});
}
