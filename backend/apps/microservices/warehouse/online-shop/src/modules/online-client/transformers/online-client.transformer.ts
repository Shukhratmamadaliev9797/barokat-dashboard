import type { OnlineClientResponseDto } from '../dto/online-client-response.dto';
import type { OnlineClient } from '../entities/online-client.entity';

export function toOnlineClientResponse(
  item: OnlineClient,
): OnlineClientResponseDto {
  return {
    id: item.id,
    telephone: item.telephone,
    verificationCode: item.verificationCode ?? null,
    customerName: item.customerName,
    priceType: item.priceType,
    district: item.district ?? null,
    region: item.region ?? null,
    googleToken: item.googleToken ?? null,
    email: item.email ?? null,
    google: item.google ?? null,
    storeUser: item.storeUser,
    isActive: item.isActive,
    registeredAt: item.registeredAt ?? null,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}
