import type { OnlineContactMessageResponseDto } from '../dto/online-contact-message-response.dto';
import type { OnlineContactMessage } from '../entities/online-contact-message.entity';

export function toOnlineContactMessageResponse(
  entity: OnlineContactMessage,
): OnlineContactMessageResponseDto {
  return {
    id: entity.id,
    clientId: entity.clientId ?? null,
    customerName: entity.customerName,
    telephone: entity.telephone ?? null,
    email: entity.email ?? null,
    message: entity.message,
    status: entity.status,
    readByUserId: entity.readByUserId ?? null,
    readAt: entity.readAt ?? null,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  };
}
