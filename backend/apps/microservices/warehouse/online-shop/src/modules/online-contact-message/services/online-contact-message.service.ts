import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOnlineContactMessageDto } from '../dto/create-online-contact-message.dto';
import { ListOnlineContactMessageDto } from '../dto/list-online-contact-message.dto';
import { UpdateOnlineContactMessageStatusDto } from '../dto/update-online-contact-message-status.dto';
import { OnlineContactMessage } from '../entities/online-contact-message.entity';

@Injectable()
export class OnlineContactMessageService {
  constructor(
    @InjectRepository(OnlineContactMessage)
    private readonly repo: Repository<OnlineContactMessage>,
  ) {}

  async findAll(
    query: ListOnlineContactMessageDto,
  ): Promise<OnlineContactMessage[]> {
    const qb = this.repo
      .createQueryBuilder('m')
      .where('m.isActive = :isActive', { isActive: true })
      .orderBy('m.createdAt', 'DESC')
      .addOrderBy('m.id', 'DESC');

    if (query.clientId) {
      qb.andWhere('m.clientId = :clientId', { clientId: query.clientId });
    }

    if (query.status) {
      qb.andWhere('m.status = :status', { status: query.status });
    }

    qb.take(Math.max(1, query.take ?? 20));
    qb.skip(Math.max(0, query.skip ?? 0));

    return qb.getMany();
  }

  async findOne(id: number): Promise<OnlineContactMessage> {
    const item = await this.repo.findOne({ where: { id, isActive: true } });
    if (!item) throw new NotFoundException('Murojaat topilmadi');
    return item;
  }

  async createPublic(
    dto: CreateOnlineContactMessageDto,
  ): Promise<OnlineContactMessage> {
    const hasPhone = Boolean(dto.telephone?.trim());
    const hasEmail = Boolean(dto.email?.trim());

    if (!hasPhone && !hasEmail) {
      throw new BadRequestException('Telefon yoki email kiritilishi shart');
    }

    const entity = this.repo.create({
      clientId: dto.clientId ?? null,
      customerName: dto.customerName.trim(),
      telephone: dto.telephone?.trim() || null,
      email: dto.email?.trim().toLowerCase() || null,
      message: dto.message.trim(),
      status: 'new',
      readByUserId: null,
      readAt: null,
    });

    return this.repo.save(entity);
  }

  async updateStatus(
    id: number,
    dto: UpdateOnlineContactMessageStatusDto,
    actorUserId?: string,
  ): Promise<OnlineContactMessage> {
    const item = await this.findOne(id);

    item.status = dto.status;
    if (dto.status === 'read' || dto.status === 'closed') {
      item.readByUserId = actorUserId ?? null;
      item.readAt = new Date();
    }

    return this.repo.save(item);
  }
}
