import { Repository } from 'typeorm';
import { Client } from '../../../client/entities/client.entity';
import { CustomerPaymentQueryDto } from '../../dto/customer-payment-query.dto';
import { CustomerPaymentListResponseDto } from '../../dto/customer-payment-response.dto';
import { CustomerPayment } from '../../entities/customer-payment.entity';
import { toCustomerPaymentListItem } from '../../transformers/customer-payment.transformer';

export async function findAllCustomerPayments(
  repo: Repository<CustomerPayment>,
  clientRepo: Repository<Client>,
  query: CustomerPaymentQueryDto,
): Promise<CustomerPaymentListResponseDto> {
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
  const clientPhoneByClientId = new Map<number, string>();

  if (clientIds.length > 0) {
    const clients = await clientRepo.findBy(
      clientIds.map((id) => ({ id, isActive: true })),
    );
    for (const client of clients) {
      const fullName =
        `${String(client.name ?? '').trim()} ${String(client.surname ?? '').trim()}`.trim();
      clientNameByClientId.set(client.id, fullName || `#${client.id}`);
      const phone = String(client.telephone ?? client.telephone2 ?? '').trim();
      clientPhoneByClientId.set(client.id, phone);
    }
  }

  return {
    data: items.map((item) =>
      toCustomerPaymentListItem({
        ...item,
        clientName: clientNameByClientId.get(Number(item.clientId ?? 0)),
        clientPhone: clientPhoneByClientId.get(Number(item.clientId ?? 0)),
      }),
    ),
    total,
    page,
    limit,
  };
}

export async function findOneCustomerPayment(
  repo: Repository<CustomerPayment>,
  clientRepo: Repository<Client>,
  id: number,
): Promise<(CustomerPayment & { clientName?: string }) | null> {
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
