import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { UpdateCategoryDto } from '../dto/update-category.dto';
import { Category, type CategoryItemType } from '../entities/category.entity';
import { buildCategorySlug } from '../helpers/category-slug.helper';
import { buildCategoryTree } from '../helpers/category-tree.helper';
import {
  CategoryHardDeleteCheck,
  CategoryHardDeleteService,
} from './category-hard-delete.service';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly repo: Repository<Category>,
    private readonly hardDeleteService: CategoryHardDeleteService,
  ) {}

  private async uniqueSlug(baseSlug: string): Promise<string> {
    let slug = baseSlug;
    let suffix = 2;

    while (await this.repo.findOne({ where: { slug, isActive: true } })) {
      slug = `${baseSlug}-${suffix}`;
      suffix += 1;
    }

    return slug;
  }

  private async ensureValidParent(
    parentId?: number,
    itemType?: CategoryItemType,
  ): Promise<void> {
    if (!parentId) return;

    const parent = await this.repo.findOne({
      where: { id: parentId, isActive: true },
    });
    if (!parent) {
      throw new NotFoundException(`Parent category "${parentId}" not found`);
    }
    if (parent.parentId !== null) {
      throw new BadRequestException(
        'Cannot nest deeper than 2 levels: parentId must point to a root category',
      );
    }
    if (itemType && parent.itemType !== itemType) {
      throw new BadRequestException('Parent category type mismatch');
    }
  }

  async create(dto: CreateCategoryDto): Promise<Category> {
    const itemType = dto.itemType ?? 'book';
    await this.ensureValidParent(dto.parentId, itemType);

    const providedSlug = dto.slug?.trim();
    if (providedSlug) {
      const exists = await this.repo.findOne({
        where: { slug: providedSlug, isActive: true },
      });
      if (exists) {
        throw new ConflictException(`Slug "${providedSlug}" is already in use`);
      }
    }

    const baseSlug = providedSlug || buildCategorySlug(dto.name.trim());
    const slug = providedSlug || (await this.uniqueSlug(baseSlug));

    const category = this.repo.create({
      name: dto.name.trim(),
      slug,
      itemType,
      isHomeVisible: dto.isHomeVisible ?? false,
      parentId: dto.parentId ?? null,
    });

    return this.repo.save(category);
  }

  async findAll(itemType?: CategoryItemType): Promise<Category[]> {
    const categories = await this.repo.find({
      where: { isActive: true, ...(itemType ? { itemType } : {}) },
      order: { createdAt: 'ASC' },
    });
    return buildCategoryTree(categories);
  }

  findParents(itemType?: CategoryItemType): Promise<Category[]> {
    return this.repo.find({
      where: {
        isActive: true,
        parentId: IsNull(),
        ...(itemType ? { itemType } : {}),
      },
      order: { createdAt: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.repo.findOne({ where: { id, isActive: true } });
    if (!category) {
      throw new NotFoundException(`Category "${id}" not found`);
    }

    const children = await this.repo.find({
      where: { parentId: id, isActive: true },
      order: { createdAt: 'ASC' },
    });
    category.children = children;

    return category;
  }

  async update(id: number, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.repo.findOne({ where: { id, isActive: true } });
    if (!category) {
      throw new NotFoundException(`Category "${id}" not found`);
    }

    if (dto.parentId !== undefined) {
      if (dto.parentId === id) {
        throw new BadRequestException('Category cannot be parent of itself');
      }
      await this.ensureValidParent(
        dto.parentId,
        dto.itemType ?? category.itemType,
      );
      category.parentId = dto.parentId ?? null;
    }

    if (dto.itemType !== undefined) {
      if (category.parentId) {
        await this.ensureValidParent(category.parentId, dto.itemType);
      }
      category.itemType = dto.itemType;
    }

    if (dto.slug !== undefined) {
      const nextSlug = dto.slug.trim();
      if (nextSlug !== category.slug) {
        const existing = await this.repo.findOne({
          where: { slug: nextSlug, isActive: true },
        });
        if (existing && existing.id !== id) {
          throw new ConflictException(`Slug "${nextSlug}" is already in use`);
        }
        category.slug = nextSlug;
      }
    }

    if (dto.name !== undefined) {
      category.name = dto.name.trim();
      if (dto.slug === undefined) {
        const derivedBase = buildCategorySlug(category.name);
        category.slug = await this.uniqueSlug(derivedBase);
      }
    }

    if (dto.isHomeVisible !== undefined) {
      category.isHomeVisible = dto.isHomeVisible;
    }

    return this.repo.save(category);
  }

  async remove(id: number): Promise<void> {
    const category = await this.repo.findOne({ where: { id, isActive: true } });
    if (!category) {
      throw new NotFoundException(`Category "${id}" not found`);
    }

    const hasActiveChildren = await this.repo.findOne({
      where: { parentId: id, isActive: true },
    });
    if (hasActiveChildren) {
      throw new BadRequestException(
        `Cannot delete category "${id}": it has active child categories`,
      );
    }

    category.isActive = false;
    category.deletedAt = new Date();
    await this.repo.save(category);
  }

  hardDeleteCheck(id: number): Promise<CategoryHardDeleteCheck> {
    return this.hardDeleteService.check(id);
  }

  hardDelete(id: number): Promise<void> {
    return this.hardDeleteService.hardDelete(id);
  }
}
