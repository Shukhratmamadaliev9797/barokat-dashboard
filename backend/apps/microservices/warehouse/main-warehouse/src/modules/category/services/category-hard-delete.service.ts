import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../entities/category.entity';

export type CategoryHardDeleteCheck = {
  canDelete: boolean;
  hasActiveChildren: boolean;
  hasLinkedVariants: boolean;
  linkedVariantsCount: number;
  reasons: string[];
};

@Injectable()
export class CategoryHardDeleteService {
  constructor(
    @InjectRepository(Category)
    private readonly repo: Repository<Category>,
  ) {}

  async check(id: number): Promise<CategoryHardDeleteCheck> {
    const category = await this.repo.findOne({ where: { id, isActive: true } });
    if (!category) {
      throw new NotFoundException(`Category "${id}" not found`);
    }

    const hasActiveChildren = Boolean(
      await this.repo.findOne({
        where: { parentId: id, isActive: true },
      }),
    );

    const linkedVariantRows = await this.repo.manager.query<
      Array<{ count: string | number }>
    >(
      `SELECT COUNT(*)::int AS count
       FROM book_variant bv
       WHERE bv."isActive" = true
         AND (bv.category_id = $1 OR bv.sub_category_id = $1)`,
      [id],
    );
    const linkedVariantsCount = Number(linkedVariantRows[0]?.count ?? 0);
    const hasLinkedVariants = linkedVariantsCount > 0;

    const reasons: string[] = [];
    if (hasActiveChildren) {
      reasons.push("Bo'limda faol sub bo'limlar mavjud.");
    }
    if (hasLinkedVariants) {
      reasons.push(`Bo'lim ${linkedVariantsCount} ta variantga bog'langan.`);
    }

    return {
      canDelete: reasons.length === 0,
      hasActiveChildren,
      hasLinkedVariants,
      linkedVariantsCount,
      reasons,
    };
  }

  async hardDelete(id: number): Promise<void> {
    const check = await this.check(id);
    if (!check.canDelete) {
      throw new BadRequestException(
        check.reasons[0] ?? "Bo'limni o'chirib bo'lmaydi",
      );
    }
    await this.repo.delete({ id });
  }
}
