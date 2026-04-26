import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'employee_action_log' })
@Index('ix_employee_action_log_actor_created', ['actorUserId', 'createdAt'])
@Index('ix_employee_action_log_entity_created', [
  'entityType',
  'entityId',
  'createdAt',
])
@Index('ix_employee_action_log_module_created', ['module', 'createdAt'])
export class EmployeeActionLog {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'actor_user_id', type: 'integer', nullable: true })
  actorUserId?: number | null;

  @Column({ name: 'actor_username', type: 'varchar', length: 160, nullable: true })
  actorUsername?: string | null;

  @Column({ type: 'varchar', length: 80 })
  service: string;

  @Column({ type: 'varchar', length: 80 })
  module: string;

  @Column({ type: 'varchar', length: 30 })
  action: string;

  @Column({ name: 'entity_type', type: 'varchar', length: 80 })
  entityType: string;

  @Column({ name: 'entity_id', type: 'varchar', length: 120 })
  entityId: string;

  @Column({ name: 'request_id', type: 'varchar', length: 120, nullable: true })
  requestId?: string | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  method?: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  path?: string | null;

  @Column({ type: 'varchar', length: 64, nullable: true })
  ip?: string | null;

  @Column({ name: 'user_agent', type: 'text', nullable: true })
  userAgent?: string | null;

  @Column({ type: 'boolean', default: true })
  success: boolean;

  @Column({ name: 'status_code', type: 'integer', nullable: true })
  statusCode?: number | null;

  @Column({ name: 'before_data', type: 'jsonb', nullable: true })
  beforeData?: Record<string, unknown> | null;

  @Column({ name: 'after_data', type: 'jsonb', nullable: true })
  afterData?: Record<string, unknown> | null;

  @Column({ type: 'jsonb', nullable: true })
  diff?: Record<string, unknown> | null;

  @Column({ type: 'jsonb', nullable: true })
  meta?: Record<string, unknown> | null;
}

