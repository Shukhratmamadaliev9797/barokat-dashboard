import type { ClientResponseDto } from '../dto/client-response.dto';
import type { Client } from '../entities/client.entity';

type ClientWithBalances = Client & {
  balanceUzs?: number;
  balanceUsd?: number;
  balanceCard?: number;
  assignedUserName?: string;
};

export function toClientResponse(client: Client): ClientResponseDto {
  const item = client as ClientWithBalances;
  return {
    id: item.id,
    name: item.name,
    surname: item.surname,
    telephone: item.telephone ?? null,
    telephone2: item.telephone2 ?? null,
    address: item.address ?? null,
    term: item.term ?? null,
    assignedUserId: item.assignedUserId ?? null,
    assignedUserName: item.assignedUserName ?? null,
    balances: {
      uzs: item.balanceUzs ?? 0,
      usd: item.balanceUsd ?? 0,
      card: item.balanceCard ?? 0,
    },
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}
