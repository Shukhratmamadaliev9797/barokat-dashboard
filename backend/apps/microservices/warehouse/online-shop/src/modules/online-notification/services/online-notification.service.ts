import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOnlineNotificationDto } from '../dto/create-online-notification.dto';
import { ListOnlineNotificationDto } from '../dto/list-online-notification.dto';
import {
  OnlineNotification,
  type OnlineNotificationCategory,
} from '../entities/online-notification.entity';

@Injectable()
export class OnlineNotificationService {
  constructor(
    @InjectRepository(OnlineNotification)
    private readonly repo: Repository<OnlineNotification>,
  ) {}

  async findAll(
    query: ListOnlineNotificationDto,
  ): Promise<OnlineNotification[]> {
    const qb = this.repo
      .createQueryBuilder('n')
      .where('n.isActive = :isActive', { isActive: true })
      .orderBy('n.createdAt', 'DESC')
      .addOrderBy('n.id', 'DESC');

    if (query.clientId) {
      qb.andWhere('n.clientId = :clientId', { clientId: query.clientId });
    }

    if (query.isRead !== undefined) {
      qb.andWhere('n.isRead = :isRead', { isRead: query.isRead });
    }

    return qb.getMany();
  }

  async findOne(id: number): Promise<OnlineNotification> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Notification topilmadi');
    return item;
  }

  async create(dto: CreateOnlineNotificationDto): Promise<OnlineNotification> {
    const entity = this.repo.create({
      clientId: dto.clientId ?? null,
      orderId: dto.orderId ?? null,
      category: dto.category ?? 'system',
      title: dto.title.trim(),
      message: dto.message?.trim() || null,
      isRead: false,
      meta: dto.meta ?? null,
    });
    return this.repo.save(entity);
  }

  async createOrderNotification(input: {
    clientId?: number | null;
    orderId: number;
    category: OnlineNotificationCategory;
    title: string;
    message?: string;
    meta?: Record<string, unknown>;
  }): Promise<void> {
    await this.repo.save(
      this.repo.create({
        clientId: input.clientId ?? null,
        orderId: input.orderId,
        category: input.category,
        title: input.title.trim(),
        message: input.message?.trim() || null,
        isRead: false,
        meta: input.meta ?? null,
      }),
    );
  }

  async markRead(id: number): Promise<OnlineNotification> {
    const item = await this.findOne(id);
    if (!item.isRead) {
      item.isRead = true;
      item.readAt = new Date();
      await this.repo.save(item);
    }
    return item;
  }

  async markAllRead(clientId: number): Promise<number> {
    const result = await this.repo
      .createQueryBuilder()
      .update(OnlineNotification)
      .set({ isRead: true, readAt: new Date() })
      .where('"client_id" = :clientId', { clientId })
      .andWhere('"isActive" = true')
      .andWhere('"is_read" = false')
      .execute();

    return result.affected ?? 0;
  }
}
