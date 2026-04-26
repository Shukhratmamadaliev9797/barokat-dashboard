import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

@Entity({ name: 'language' })
@Index('ux_language_document_active', ['languageDocument'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_language_active_created', ['isActive', 'createdAt'])
export class Language extends Extender {
  @Column({ name: 'language_document', type: 'varchar', length: 10 })
  languageDocument: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;
}
