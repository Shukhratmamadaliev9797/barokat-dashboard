import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookVariant } from '../entities/book-variant.entity';

@Injectable()
export class BookVariantBarcodeSupportService {
  private autoBarcodeSequenceAvailable?: boolean;

  constructor(
    @InjectRepository(BookVariant)
    private readonly repo: Repository<BookVariant>,
  ) {}

  normalizeBarcode(value?: string | null): string | undefined {
    return value?.trim() || undefined;
  }

  async generateAutoBarcode(): Promise<string> {
    for (let attempt = 0; attempt < 10; attempt++) {
      let nextNumber: number;

      if (await this.hasAutoBarcodeSequence()) {
        const rows = await this.repo.manager.query<
          Array<{ seq: string | number }>
        >(`SELECT nextval('book_variant_auto_barcode_seq') AS seq`);
        nextNumber = Number(rows[0]?.seq ?? 0);
      } else {
        const totalActiveVariants = await this.repo.count({
          where: { isActive: true },
        });
        nextNumber = totalActiveVariants + 1 + attempt;
      }

      if (!Number.isInteger(nextNumber) || nextNumber <= 0) continue;

      const barcode = `25${String(nextNumber).padStart(11, '0')}`;
      const isUsed = await this.isBarcodeUsedByAnotherVariant(barcode);
      if (!isUsed) return barcode;
    }

    throw new BadRequestException(
      'Auto barcode yaratishda xatolik: noyob barcode hosil qilib bo‘lmadi',
    );
  }

  async assertBarcodeAvailable(
    barcode: string,
    excludeVariantId?: number,
  ): Promise<void> {
    const inUse = await this.isBarcodeUsedByAnotherVariant(
      barcode,
      excludeVariantId,
    );
    if (inUse) {
      throw new BadRequestException(
        'Bu barcode boshqa mahsulot/variantga biriktirilgan',
      );
    }
  }

  private async isBarcodeUsedByAnotherVariant(
    barcode: string,
    excludeVariantId?: number,
  ): Promise<boolean> {
    const trimmed = this.normalizeBarcode(barcode);
    if (!trimmed) return false;

    const primary = await this.repo.findOne({
      where: { barcode: trimmed, isActive: true },
      select: { id: true },
    });
    if (primary && primary.id !== excludeVariantId) {
      return true;
    }
    return false;
  }

  private async hasAutoBarcodeSequence(): Promise<boolean> {
    if (this.autoBarcodeSequenceAvailable !== undefined) {
      return this.autoBarcodeSequenceAvailable;
    }
    try {
      const rows = await this.repo.manager.query<
        Array<{ regclass: string | null }>
      >(
        `SELECT to_regclass('public.book_variant_auto_barcode_seq')::text AS regclass`,
      );
      this.autoBarcodeSequenceAvailable = !!rows[0]?.regclass;
      return this.autoBarcodeSequenceAvailable;
    } catch {
      this.autoBarcodeSequenceAvailable = false;
      return false;
    }
  }
}
