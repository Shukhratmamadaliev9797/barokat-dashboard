import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User } from '@common/entities/user.entity';
import { AuthBaseService } from './auth-base.service';

@Injectable()
export class AuthValidateService extends AuthBaseService {
  async validateUser(username: string, password: string): Promise<User | null> {
    const user = await this.usersRepo.findOne({
      where: { username, isActive: true, employmentStatus: 'active' },
    });
    if (!user) return null;

    const ok = await bcrypt.compare(password, user.password);
    return ok ? user : null;
  }
}
