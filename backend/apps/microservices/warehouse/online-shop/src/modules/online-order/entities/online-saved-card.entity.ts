import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'online_saved_card' })
@Index('ux_online_saved_card_client_number_active', ['clientId', 'cardNumber'], {
  unique: true,
  where: `"deletedAt" IS NULL AND "isActive" = true`,
})
@Index('ix_online_saved_card_client_default_updated', [
  'clientId',
  'isDefault',
  'updatedAt',
])
export class OnlineSavedCard extends Extender {
  @Column({ name: 'client_id', type: 'integer' })
  clientId: number;

  @Column({ name: 'card_number', type: 'varchar', length: 32 })
  cardNumber: string;

  @Column({ name: 'cardholder_name', type: 'varchar', length: 120 })
  cardholderName: string;

  @Column({ type: 'varchar', length: 10 })
  expiry: string;

  @Column({ name: 'last4', type: 'varchar', length: 4 })
  last4: string;

  @Column({ name: 'is_default', type: 'boolean', default: false })
  isDefault: boolean;
}
