import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '@common/entities/user.entity';
import { AuthResponseDto } from '../dto/auth-response.dto';
import { toUserResponse } from '@common/transformers/user-response.transformer';

import { AuthValidateService } from './auth-validate.service';
import { AuthRefreshService } from './auth-refresh.service';
import { AuthSigningService } from './auth-signing.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly signing: AuthSigningService,
    private readonly validator: AuthValidateService,
    private readonly refresher: AuthRefreshService,
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
  ) {}

  // -- original helpers, now delegated internally --

  async validateUser(username: string, password: string) {
    return this.validator.validateUser(username, password);
  }

  async login(user: User) {
    return this.signing.signTokens(user);
  }

  async refresh(refreshToken: string) {
    // Behavior unchanged
    return this.refresher.refresh(refreshToken);
  }

  async meFromToken(token: string): Promise<AuthResponseDto> {
    if (!token) throw new BadRequestException('auth.tokenRequired');

    let sub: number | undefined;

    // Try access
    try {
      const payload = await this.signing.verifyAccess(token);
      sub = payload?.sub;
    } catch {
      // Try refresh
      try {
        const payload = await this.signing.verifyRefresh(token);
        sub = payload?.sub;
      } catch {
        // Fallback to decode
        sub = this.signing.decodeSub(token);
        if (!sub) {
          throw new UnauthorizedException('auth.invalidToken');
        }
      }
    }

    const user = await this.usersRepo.findOne({
      where: { id: sub, isActive: true, employmentStatus: 'active' },
    });
    if (!user) {
      throw new UnauthorizedException('auth.userNotFound');
    }

    const tokens = await this.signing.signTokens(user);
    return { user: toUserResponse(user), auth: tokens };
  }

  logout() {
    return { message: 'auth.logoutSuccess' };
  }
}
