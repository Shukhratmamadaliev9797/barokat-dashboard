// src/user/services/user-delete.service.ts
import { BadRequestException, Injectable } from '@nestjs/common';
import { UserBaseService } from './user-base.service';

@Injectable()
export class UserDeleteService extends UserBaseService {
  async remove(id: number): Promise<void> {
    await this.getActiveUserOrThrow(id);

    const reason = await this.findDeleteBlockReason(id);
    if (reason) {
      throw new BadRequestException(reason);
    }

    try {
      await this.usersRepository.manager.query(
        `DELETE FROM user_branch WHERE user_id = $1`,
        [id],
      );
      await this.usersRepository.manager.query(
        `DELETE FROM "user" WHERE id = $1`,
        [id],
      );
    } catch (error: unknown) {
      const code =
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        typeof (error as { code?: unknown }).code === 'string'
          ? (error as { code: string }).code
          : '';
      if (code === '23503') {
        throw new BadRequestException(
          "Hodimni o'chirib bo'lmadi: u boshqa yozuvlar bilan bog'langan",
        );
      }
      throw error;
    }
  }

  private async findDeleteBlockReason(userId: number): Promise<string | null> {
    const checks: Array<{ query: string; reason: string }> = [
      {
        query: `SELECT 1 FROM sale_document WHERE seller_id = $1 LIMIT 1`,
        reason: "Hodim savdo hujjatlarida qatnashgan",
      },
      {
        query: `SELECT 1 FROM branch_sale_document WHERE seller_id = $1 LIMIT 1`,
        reason: "Hodim fillial savdo hujjatlarida qatnashgan",
      },
      {
        query: `SELECT 1 FROM employee_advance_payment WHERE employee_id = $1 LIMIT 1`,
        reason: "Hodim bo'yicha avans/to'lov yozuvlari mavjud",
      },
      {
        query: `SELECT 1 FROM salary_payment_line WHERE employee_id = $1 LIMIT 1`,
        reason: "Hodim bo'yicha oylik to'lov yozuvlari mavjud",
      },
      {
        query: `SELECT 1 FROM employee_salary_cycle WHERE employee_id = $1 LIMIT 1`,
        reason: "Hodim bo'yicha oylik sikl yozuvlari mavjud",
      },
      {
        query: `SELECT 1 FROM financial_account WHERE owner_type = 'employee' AND owner_id = $1 LIMIT 1`,
        reason: "Hodim bo'yicha moliyaviy hisob yozuvi mavjud",
      },
    ];

    for (const check of checks) {
      const rows = await this.usersRepository.manager.query<Array<{ ok: number }>>(
        check.query,
        [userId],
      );
      if (rows.length > 0) {
        return check.reason;
      }
    }

    return null;
  }
}
