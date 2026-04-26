import { NotFoundException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { PurchaseReceiptDeleteCheckResponseDto } from '../dto/purchase-receipt-delete-check-response.dto';
import { PurchaseReceiptEditCheckResponseDto } from '../dto/purchase-receipt-edit-check-response.dto';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';

type ReceiptLinkState = {
  relatedDiscountCount: number;
  lotMovementsCount: number;
  foreignTxCount: number;
};

export async function getPurchaseReceiptEditCheck(params: {
  repo: Repository<PurchaseReceipt>;
  id: number;
}): Promise<PurchaseReceiptEditCheckResponseDto> {
  const { repo, id } = params;
  const doc = await repo
    .createQueryBuilder('doc')
    .addSelect('doc.isActive')
    .where('doc.id = :id', { id })
    .getOne();
  if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');

  const isArchived = doc.isActive === false;
  const statusAllowed = !isArchived && doc.status === 'confirmed';
  const linkState = await getPurchaseReceiptLinkState({ repo, id });

  const hasRelatedDocuments =
    linkState.relatedDiscountCount > 0 || linkState.lotMovementsCount > 0;
  const hasLotMovements = linkState.lotMovementsCount > 0;
  const transactionLocked = linkState.foreignTxCount > 0;

  const reasons: string[] = [];
  if (isArchived) reasons.push('Kirim arxivlangan.');
  if (doc.status !== 'confirmed') {
    reasons.push("Faqat 'confirmed' holatdagi kirim tahrirlanadi.");
  }
  if (hasRelatedDocuments) {
    reasons.push(
      "Bu kirimga bog'langan keyingi hujjatlar yoki harakatlar mavjud (sotuv/qaytarish/chegirma/transfer).",
    );
  }
  if (hasLotMovements) {
    reasons.push('Kirim lotlarida keyingi ombor harakati bor.');
  }
  if (transactionLocked) {
    reasons.push("Kirim bo'yicha transaction final lock holatiga kirgan.");
  }

  return {
    editable:
      Boolean(statusAllowed) &&
      !hasRelatedDocuments &&
      !hasLotMovements &&
      !transactionLocked,
    statusAllowed: Boolean(statusAllowed),
    hasRelatedDocuments,
    hasLotMovements,
    transactionLocked,
    reasons,
    relatedDocumentsCount: linkState.relatedDiscountCount,
    lotMovementsCount: linkState.lotMovementsCount,
  };
}

export async function getPurchaseReceiptDeleteCheck(params: {
  repo: Repository<PurchaseReceipt>;
  id: number;
}): Promise<PurchaseReceiptDeleteCheckResponseDto> {
  const { repo, id } = params;
  const doc = await repo
    .createQueryBuilder('doc')
    .addSelect('doc.isActive')
    .where('doc.id = :id', { id })
    .getOne();
  if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');

  const isArchived = doc.isActive === false;
  const linkState = await getPurchaseReceiptLinkState({ repo, id });
  const hasRelatedDocuments =
    linkState.relatedDiscountCount > 0 || linkState.lotMovementsCount > 0;
  const hasLotMovements = linkState.lotMovementsCount > 0;
  const transactionLocked = linkState.foreignTxCount > 0;

  const reasons: string[] = [];
  if (isArchived) reasons.push('Kirim arxivlangan.');
  if (hasRelatedDocuments) {
    reasons.push(
      "Bu kirimga bog'langan keyingi hujjatlar yoki harakatlar mavjud (sotuv/qaytarish/chegirma/transfer).",
    );
  }
  if (hasLotMovements) {
    reasons.push('Kirim lotlarida keyingi ombor harakati bor.');
  }
  if (transactionLocked) {
    reasons.push("Kirim bo'yicha transaction final lock holatiga kirgan.");
  }

  return {
    deletable: !isArchived && !hasRelatedDocuments && !hasLotMovements && !transactionLocked,
    hasRelatedDocuments,
    hasLotMovements,
    transactionLocked,
    reasons,
    relatedDocumentsCount: linkState.relatedDiscountCount,
    lotMovementsCount: linkState.lotMovementsCount,
  };
}

export async function getPurchaseReceiptLinkState(params: {
  repo: Repository<PurchaseReceipt>;
  id: number;
}): Promise<ReceiptLinkState> {
  const { repo, id } = params;
  const relatedDiscountRows = await repo.manager.query<
    Array<{ count: string | number }>
  >(
    `
    SELECT COUNT(*) AS count
    FROM supplier_discount sd
    WHERE sd.purchase_receipt_id = $1
      AND sd."isActive" = true
    `,
    [id],
  );
  const relatedDiscountCount = Number(relatedDiscountRows[0]?.count ?? 0);

  const lotMovementsRows = await repo.manager.query<
    Array<{ count: string | number }>
  >(
    `
    SELECT COUNT(*) AS count
    FROM stock_movement sm
    INNER JOIN stock_lot sl ON sl.id = sm.stock_lot_id
    WHERE sl.purchase_receipt_id = $1
      AND sm."isActive" = true
      AND sm.source_type <> 'purchase_receipt'
    `,
    [id],
  );
  const lotMovementsCount = Number(lotMovementsRows[0]?.count ?? 0);

  return {
    relatedDiscountCount,
    lotMovementsCount,
    foreignTxCount: 0,
  };
}
