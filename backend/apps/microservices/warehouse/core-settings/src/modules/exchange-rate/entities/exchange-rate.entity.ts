import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'exchange_rate' })
@Index('ix_exchange_rate_pair_effective', [
  'baseCurrency',
  'quoteCurrency',
  'effectiveAt',
])
@Index('ix_exchange_rate_active_effective', ['isActive', 'effectiveAt'])
export class ExchangeRate extends Extender {
  @Column({ name: 'base_currency', type: 'varchar', length: 3 })
  baseCurrency: string;

  @Column({ name: 'quote_currency', type: 'varchar', length: 3 })
  quoteCurrency: string;

  @Column({ type: 'numeric', precision: 12, scale: 4 })
  rate: string;

  @Column({
    name: 'effective_at',
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  effectiveAt: Date;

  @Column({ type: 'varchar', length: 60, nullable: true })
  source?: string;

  @Column({ type: 'text', nullable: true })
  note?: string;
}
