import type { OnlineNotificationResponseDto } from '../dto/online-notification-response.dto';
import type { OnlineNotification } from '../entities/online-notification.entity';

export function toOnlineNotificationResponse(
  item: OnlineNotification,
): OnlineNotificationResponseDto {
  return {
    id: item.id,
    clientId: item.clientId ?? null,
    orderId: item.orderId ?? null,
    category: item.category,
    title: item.title,
    message: item.message ?? null,
    isRead: Boolean(item.isRead),
    readAt: item.readAt ?? null,
    meta: item.meta ?? null,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}
