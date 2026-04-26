import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { BookVariant } from '../entities/book-variant.entity';

type ReferenceCount = {
  table: string;
  column: string;
  count: number;
};

export type BookVariantHardDeleteCheck = {
  canDelete: boolean;
  totalStock: number;
  incomingCount: number;
  references: ReferenceCount[];
  reasons: string[];
};

@Injectable()
export class BookVariantHardDeleteService {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    @InjectRepository(BookVariant)
    private readonly variantRepo: Repository<BookVariant>,
  ) {}

  private quoteIdent(value: string): string {
    return `"${String(value).replace(/"/g, '""')}"`;
  }

  private toNumericCount(value: unknown): number {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string') {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : 0;
    }
    return 0;
  }

  private async getReferences(
    targetTable: string,
    targetColumn: string,
    id: number,
  ): Promise<ReferenceCount[]> {
    const refs = await this.dataSource.query<
      Array<{ table_name: string; column_name: string }>
    >(
      `
      SELECT
        tc.table_name,
        kcu.column_name
      FROM information_schema.table_constraints tc
      INNER JOIN information_schema.key_column_usage kcu
        ON tc.constraint_name = kcu.constraint_name
       AND tc.table_schema = kcu.table_schema
      INNER JOIN information_schema.constraint_column_usage ccu
        ON ccu.constraint_name = tc.constraint_name
       AND ccu.table_schema = tc.table_schema
      WHERE tc.constraint_type = 'FOREIGN KEY'
        AND tc.table_schema = 'public'
        AND ccu.table_name = $1
        AND ccu.column_name = $2
      `,
      [targetTable, targetColumn],
    );

    const results: ReferenceCount[] = [];
    for (const ref of refs) {
      const table = String(ref.table_name ?? '').trim();
      const column = String(ref.column_name ?? '').trim();
      if (!table || !column) continue;
      const tableSql = this.quoteIdent(table);
      const columnSql = this.quoteIdent(column);
      const row = await this.dataSource.query<Array<{ cnt: string }>>(
        `SELECT COUNT(*)::text AS cnt FROM public.${tableSql} WHERE ${columnSql} = $1`,
        [id],
      );
      const count = Number(row?.[0]?.cnt ?? 0);
      if (count > 0) {
        results.push({ table, column, count });
      }
    }
    return results;
  }

  async check(variantId: number): Promise<BookVariantHardDeleteCheck> {
    const variant = await this.variantRepo.findOne({
      where: { id: variantId, isActive: true },
    });
    if (!variant) throw new NotFoundException('Book variant topilmadi');

    const stockRow = await this.dataSource.query<Array<{ total: string }>>(
      `SELECT COALESCE(SUM(quantity), 0)::text AS total
       FROM stock_lot
       WHERE book_variant_id = $1
         AND "isActive" = true`,
      [variantId],
    );
    const totalStock = Number(stockRow?.[0]?.total ?? 0);

    const incomingRow = await this.dataSource.query<Array<{ cnt: string }>>(
      `SELECT COUNT(*)::text AS cnt
       FROM stock_lot
       WHERE book_variant_id = $1
         AND "isActive" = true`,
      [variantId],
    );
    const incomingCount = Number(incomingRow?.[0]?.cnt ?? 0);

    const references = await this.getReferences(
      'book_variant',
      'id',
      variantId,
    );
    const nonStockRefs = references.filter(
      (item) => item.table !== 'stock_lot',
    );

    const reasons: string[] = [];
    if (totalStock > 0) {
      reasons.push(`Qoldiq 0 emas (${totalStock}).`);
    }
    if (incomingCount > 0) {
      reasons.push(`Kirim yozuvlari mavjud (${incomingCount} ta).`);
    }
    if (nonStockRefs.length > 0) {
      const refsText = nonStockRefs
        .map((item) => `${item.table} (${item.count})`)
        .join(', ');
      reasons.push(`Bog'langan hujjatlar mavjud: ${refsText}.`);
    }

    return {
      canDelete: reasons.length === 0,
      totalStock,
      incomingCount,
      references: nonStockRefs,
      reasons,
    };
  }

  async hardDelete(variantId: number): Promise<void> {
    const variant = await this.variantRepo.findOne({
      where: { id: variantId, isActive: true },
    });
    if (!variant) throw new NotFoundException('Book variant topilmadi');

    const check = await this.check(variantId);
    if (!check.canDelete) {
      throw new BadRequestException({
        message: "Book variantni o'chirib bo'lmaydi",
        reasons: check.reasons,
      });
    }

    const bookId = Number(variant.bookId);
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      await queryRunner.query(`DELETE FROM book_variant WHERE id = $1`, [
        variantId,
      ]);

      const remains: unknown = await queryRunner.query(
        `SELECT COUNT(*)::text AS cnt FROM book_variant WHERE book_id = $1`,
        [bookId],
      );
      const remainsRow =
        Array.isArray(remains) && remains.length > 0
          ? (remains[0] as { cnt?: unknown })
          : null;
      const remainsCount = this.toNumericCount(remainsRow?.cnt);

      if (remainsCount === 0) {
        const bookRefs = await this.getReferences('book', 'id', bookId);
        if (bookRefs.length === 0) {
          await queryRunner.query(`DELETE FROM book WHERE id = $1`, [bookId]);
        }
      }

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
