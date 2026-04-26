import { ApiProperty } from '@nestjs/swagger';

export class SalesWindowPartyResponseDto {
  @ApiProperty({ enum: ['customer', 'supplier'], example: 'customer' })
  type: 'customer' | 'supplier';

  @ApiProperty({ example: 11 })
  id: number;

  @ApiProperty({ example: 'Ali Valiyev' })
  name: string;

  @ApiProperty({ example: '+998901112233', nullable: true })
  phone?: string | null;
}
