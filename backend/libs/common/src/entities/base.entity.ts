import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export abstract class Extender {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @Column({ nullable: true, select: false })
  createdBy?: string;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updatedAt' })
  updatedAt: Date;

  @Column({ nullable: true, select: false })
  updatedBy?: string;

  @DeleteDateColumn({ type: 'timestamptz', nullable: true, select: false })
  deletedAt?: Date;

  @Column({ nullable: true, select: false })
  deletedBy?: string;

  @Column({ default: true, select: false })
  isActive: boolean;
}

export abstract class PaymentExtender extends Extender {
  @Column('numeric', { default: 0 })
  amount: number;
}
