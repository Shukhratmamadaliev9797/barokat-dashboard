import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOnlineClientDto } from '../dto/create-online-client.dto';
import { RegisterOnlineClientDto } from '../dto/register-online-client.dto';
import { ResolveOnlineClientDto } from '../dto/resolve-online-client.dto';
import { SendOnlineClientCodeDto } from '../dto/send-online-client-code.dto';
import { UpdateOnlineClientDto } from '../dto/update-online-client.dto';
import { VerifyOnlineClientCodeDto } from '../dto/verify-online-client-code.dto';
import { OnlineClient } from '../entities/online-client.entity';
import { OnlineClientEmailService } from './online-client-email.service';
import { OnlineClientSmsService } from './online-client-sms.service';
import {
  createOnlineClient,
  findAllOnlineClients,
  findOneOnlineClient,
  registerOnlineClient,
  removeOnlineClient,
  resolveOnlineClient,
  updateOnlineClient,
} from './online-client.service-crud.helper';
import {
  generateVerificationCode,
  maskDestination,
  normalizeTelephone,
  resolveIdentityKey,
} from './online-client.service-normalization.helper';

@Injectable()
export class OnlineClientService {
  private readonly logger = new Logger(OnlineClientService.name);
  private readonly pendingVerificationCodes = new Map<
    string,
    { code: string; expiresAt: number }
  >();

  constructor(
    @InjectRepository(OnlineClient)
    private readonly repo: Repository<OnlineClient>,
    private readonly emailService: OnlineClientEmailService,
    private readonly smsService: OnlineClientSmsService,
  ) {}

  async findAll(): Promise<OnlineClient[]> {
    return findAllOnlineClients(this.repo);
  }

  async findOne(id: number): Promise<OnlineClient | null> {
    return findOneOnlineClient(this.repo, id);
  }

  async create(dto: CreateOnlineClientDto): Promise<OnlineClient> {
    return createOnlineClient(this.repo, dto);
  }

  async register(dto: RegisterOnlineClientDto): Promise<OnlineClient> {
    return registerOnlineClient(this.repo, dto);
  }

  async resolve(dto: ResolveOnlineClientDto): Promise<OnlineClient | null> {
    return resolveOnlineClient(this.repo, dto);
  }

  async sendLoginCode(dto: SendOnlineClientCodeDto): Promise<{
    exists: boolean;
    channel: 'phone' | 'email';
    destinationMasked: string;
    code?: string;
  }> {
    const client = await this.resolve(dto);
    const channel: 'phone' | 'email' = dto.telephone ? 'phone' : 'email';
    const destination =
      channel === 'phone'
        ? normalizeTelephone(dto.telephone || client?.telephone || '')
        : (dto.email || dto.google || client?.email || client?.google || '')
            .trim()
            .toLowerCase();

    const code = generateVerificationCode();
    const key = resolveIdentityKey(dto);

    if (client) {
      client.verificationCode = code;
      await this.repo.save(client);
      this.logger.log(
        `Login code generated for online client #${client.id} (${channel}:${destination})`,
      );
    } else {
      const ttlMs =
        Number(process.env.ONLINE_CLIENT_CODE_TTL_SEC ?? 300) * 1000;
      this.pendingVerificationCodes.set(key, {
        code,
        expiresAt: Date.now() + ttlMs,
      });
      this.logger.log(
        `Login code generated for new online client (${channel}:${destination})`,
      );
    }

    if (!destination) {
      throw new BadRequestException(
        channel === 'phone' ? 'Telefon raqam topilmadi' : 'Email manzil topilmadi',
      );
    }

    if (channel === 'email') {
      try {
        await this.emailService.sendVerificationCode({ to: destination, code });
      } catch (error) {
        if ((process.env.NODE_ENV ?? 'development') === 'production') {
          throw error;
        }
        this.logger.warn(
          `Dev rejim: email yuborish xatoligi e'tiborsiz qoldirildi (${String(error)})`,
        );
      }
    } else {
      try {
        await this.smsService.sendVerificationCode({ to: destination, code });
      } catch (error) {
        if ((process.env.NODE_ENV ?? 'development') === 'production') {
          throw error;
        }
        this.logger.warn(
          `Dev rejim: sms yuborish xatoligi e'tiborsiz qoldirildi (${String(error)})`,
        );
      }
    }

    return {
      exists: Boolean(client),
      channel,
      destinationMasked: maskDestination(destination, channel),
      code: process.env.NODE_ENV === 'production' ? undefined : code,
    };
  }

  async verifyLoginCode(
    dto: VerifyOnlineClientCodeDto,
  ): Promise<{ exists: boolean; client: OnlineClient | null }> {
    const client = await this.resolve(dto);
    const normalizedCode = dto.code.trim();

    if (!normalizedCode) {
      throw new BadRequestException('Tasdiqlash kodi kiritilishi shart');
    }

    if (!client) {
      const identityKey = resolveIdentityKey(dto);
      const pending = this.pendingVerificationCodes.get(identityKey);
      if (!pending) {
        throw new NotFoundException('Foydalanuvchi topilmadi');
      }
      if (pending.expiresAt < Date.now()) {
        this.pendingVerificationCodes.delete(identityKey);
        throw new BadRequestException('Tasdiqlash kodi muddati tugagan');
      }
      if (pending.code !== normalizedCode) {
        throw new BadRequestException('Tasdiqlash kodi noto`g`ri');
      }
      this.pendingVerificationCodes.delete(identityKey);
      return { exists: false, client: null };
    }

    if (
      !client.verificationCode ||
      client.verificationCode !== normalizedCode
    ) {
      throw new BadRequestException('Tasdiqlash kodi noto`g`ri');
    }

    client.verificationCode = null;
    const saved = await this.repo.save(client);
    return { exists: true, client: saved };
  }

  async update(id: number, dto: UpdateOnlineClientDto): Promise<OnlineClient> {
    return updateOnlineClient(this.repo, id, dto);
  }

  async remove(id: number): Promise<void> {
    return removeOnlineClient(this.repo, id);
  }
}
