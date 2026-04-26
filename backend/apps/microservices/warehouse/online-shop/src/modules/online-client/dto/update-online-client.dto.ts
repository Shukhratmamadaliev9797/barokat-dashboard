import { PartialType } from '@nestjs/swagger';
import { CreateOnlineClientDto } from './create-online-client.dto';

export class UpdateOnlineClientDto extends PartialType(CreateOnlineClientDto) {}
