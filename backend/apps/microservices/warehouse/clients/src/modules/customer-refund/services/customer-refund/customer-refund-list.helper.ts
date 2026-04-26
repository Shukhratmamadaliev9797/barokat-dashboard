import { Repository } from 'typeorm';
import { Client } from '../../../client/entities/client.entity';
import { CustomerRefundQueryDto } from '../../dto/customer-refund-query.dto';
import { CustomerRefundListResponseDto } from '../../dto/customer-refund-response.dto';
import { CustomerRefund } from '../../entities/customer-refund.entity';
import { toCustomerRefundListItem } from '../../transformers/customer-refund.transformer';

export async function findAllCustomerRefunds(
  repo: Repository<CustomerRefund>,
  clientRepo: Repository<Client>,
  query: CustomerRefundQueryDto,
): Promise<CustomerRefundListResponseDto> {
  const page = Math.max(1, Number(query.page ?? 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit ?? 20)));
  const qb = repo.createQueryBuilder('d').where('d."isActive" = true');

  if (query.clientId)
    qb.andWhere('d.client_id = :clientId', { clientId: query.clientId });
  if (query.status) qb.andWhere('d.status = :status', { status: query.status });

  qb.orderBy('d."createdAt"', 'DESC')
    .skip((page - 1) * limit)
    .take(limit);
  const [items, total] = await qb.getManyAndCount();

  const clientIds = [
    ...new Set(
      items.map((item) => Number(item.clientId ?? 0)).filter((id) => id > 0),
    ),
  ];
  const clientNameByClientId = new Map<number, string>();

  if (clientIds.length > 0) {
    const clients = await clientRepo.findBy(
      clientIds.map((id) => ({ id, isActive: true })),
    );
    for (const client of clients) {
      const fullName =
        `${String(client.name ?? '').trim()} ${String(client.surname ?? '').trim()}`.trim();
      clientNameByClientId.set(client.id, fullName || `#${client.id}`);
    }
  }

  return {
    data: items.map((item) =>
      toCustomerRefundListItem({
        ...item,
        clientName: clientNameByClientId.get(Number(item.clientId ?? 0)),
      }),
    ),
    total,
    page,
    limit,
  };
}

export async function findOneCustomerRefund(
  repo: Repository<CustomerRefund>,
  clientRepo: Repository<Client>,
  id: number,
): Promise<(CustomerRefund & { clientName?: string }) | null> {
  const item = await repo.findOne({ where: { id, isActive: true } });
  if (!item) return null;

  const client = await clientRepo.findOne({
    where: { id: item.clientId, isActive: true },
  });
  const clientName = client
    ? `${String(client.name ?? '').trim()} ${String(client.surname ?? '').trim()}`.trim()
    : undefined;

  return { ...item, clientName };
}
