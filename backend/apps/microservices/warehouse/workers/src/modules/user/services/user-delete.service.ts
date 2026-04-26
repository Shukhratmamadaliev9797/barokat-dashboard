// src/user/services/user-delete.service.ts
import { BadRequestException, Injectable } from '@nestjs/common';
import { UserBaseService } from './user-base.service';

export type UserHardDeleteCheckResponse = {
  canDelete: boolean;
  references: Array<{ table: string; column: string; count: number }>;
  reasons: string[];
};

@Injectable()
export class UserDeleteService extends UserBaseService {
  async remove(id: number): Promise<void> {
    await this.getActiveUserOrThrow(id);

    const check = await this.hardDeleteCheck(id);
    if (!check.canDelete) {
      throw new BadRequestException(
        check.reasons[0] ??
          "Hodimni o'chirib bo'lmadi: u boshqa yozuvlar bilan bog'langan",
      );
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

  async hardDeleteCheck(userId: number): Promise<UserHardDeleteCheckResponse> {
    await this.getActiveUserOrThrow(userId);

    const checks: Array<{
      table: string;
      column: string;
      query: string;
      reason: string;
    }> = [
      {
        table: 'sale_document',
        column: 'seller_id',
        query: `SELECT COUNT(*)::int AS count FROM sale_document WHERE seller_id = $1`,
        reason: "Hodim savdo hujjatlarida qatnashgan",
      },
      {
        table: 'branch_sale_document',
        column: 'seller_id',
        query: `SELECT COUNT(*)::int AS count FROM branch_sale_document WHERE seller_id = $1`,
        reason: "Hodim fillial savdo hujjatlarida qatnashgan",
      },
      {
        table: 'employee_advance_payment',
        column: 'employee_id',
        query: `SELECT COUNT(*)::int AS count FROM employee_advance_payment WHERE employee_id = $1`,
        reason: "Hodim bo'yicha avans/to'lov yozuvlari mavjud",
      },
      {
        table: 'salary_payment_line',
        column: 'employee_id',
        query: `SELECT COUNT(*)::int AS count FROM salary_payment_line WHERE employee_id = $1`,
        reason: "Hodim bo'yicha oylik to'lov yozuvlari mavjud",
      },
      {
        table: 'employee_salary_cycle',
        column: 'employee_id',
        query: `SELECT COUNT(*)::int AS count
                FROM employee_salary_cycle
                WHERE employee_id = $1
                  AND (
                    COALESCE(advance_paid_total, 0) > 0
                    OR COALESCE(salary_paid_total, 0) > 0
                  )`,
        reason: "Hodim bo'yicha oylik siklda to'lov yozuvlari mavjud",
      },
      {
        table: 'financial_account',
        column: 'owner_id',
        query: `SELECT COUNT(*)::int AS count FROM financial_account WHERE owner_type = 'employee' AND owner_id = $1`,
        reason: "Hodim bo'yicha moliyaviy hisob yozuvi mavjud",
      },
    ];

    const references: Array<{ table: string; column: string; count: number }> =
      [];
    const reasons: string[] = [];

    for (const check of checks) {
      const rows = await this.usersRepository.manager.query<
        Array<{ count: number }>
      >(
        check.query,
        [userId],
      );
      const count = Number(rows[0]?.count ?? 0);
      if (count > 0) {
        references.push({
          table: check.table,
          column: check.column,
          count,
        });
        reasons.push(check.reason);
      }
    }

    return {
      canDelete: reasons.length === 0,
      references,
      reasons,
    };
  }
}
