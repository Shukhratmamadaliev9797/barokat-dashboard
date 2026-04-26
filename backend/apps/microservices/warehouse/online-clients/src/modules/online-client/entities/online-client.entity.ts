import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const ONLINE_CLIENT_PRICE_TYPES = ['chakana', 'ulgurji'] as const;
export type OnlineClientPriceType = (typeof ONLINE_CLIENT_PRICE_TYPES)[number];

@Entity({ name: 'online_client' })
@Index('ux_online_client_telephone_active', ['telephone'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_online_client_email_active', ['email', 'isActive'])
@Index('ix_online_client_active_created', ['isActive', 'createdAt'])
export class OnlineClient extends Extender {
  @Column({ type: 'varchar', length: 50 })
  telephone: string;

  @Column({
    name: 'verification_code',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  verificationCode?: string | null;

  @Column({ name: 'customer_name', type: 'varchar', length: 255 })
  customerName: string;

  @Column({
    name: 'price_type',
    type: 'varchar',
    length: 20,
    default: 'chakana',
  })
  priceType: OnlineClientPriceType;

  @Column({ type: 'varchar', length: 120, nullable: true })
  district?: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  region?: string;

  @Column({ name: 'google_token', type: 'text', nullable: true })
  googleToken?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  google?: string;

  @Column({ name: 'store_user', type: 'boolean', default: false })
  storeUser: boolean;

  @Column({ name: 'registered_at', type: 'timestamptz', nullable: true })
  registeredAt?: Date;
}
