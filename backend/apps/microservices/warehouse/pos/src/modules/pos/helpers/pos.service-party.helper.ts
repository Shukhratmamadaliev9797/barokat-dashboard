import {
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { WorkersUserClientService } from '../../workers-client/services/workers-user-client.service';
import type { PosPartyBalanceQueryDto } from '../dto/pos-party-balance-query.dto';
import type { PosPartyBalanceResponseDto } from '../dto/pos-party-balance-response.dto';
import type { SalesWindowPartyQueryDto } from '../dto/sales-window-party-query.dto';
import type { SalesWindowPartyResponseDto } from '../dto/sales-window-party-response.dto';
import {
  findOrCreateFinancialAccount,
  getBalanceRows,
} from './pos.service.helper';

type PartyRow = {
  id: number | string;
  name: string;
  telephone?: string | null;
  financialAccountId: number | string | null;
};

type SalesWindowPartyRow = {
  id: number | string;
  name: string;
  telephone?: string | null;
  balanceUzs?: number | string | null;
  balanceUsd?: number | string | null;
};

type CustomerTableName = 'client' | 'customer';

export async function listSalesWindowPartiesFromRepo(params: {
  dataSource: DataSource;
  query: SalesWindowPartyQueryDto;
}): Promise<SalesWindowPartyResponseDto[]> {
  const { dataSource, query } = params;
  const q = String(query.q ?? '').trim();
  const pattern = `%${q}%`;
  const digits = q.replace(/\D/g, '');
  const phonePattern = `%${digits}%`;
  const limit = Math.min(50, Math.max(1, Number(query.limit ?? 20)));
  const includeCustomers = !query.types || query.types.includes('customer');
  const includeSuppliers = !query.types || query.types.includes('supplier');

  const customerTable = includeCustomers
    ? await resolveCustomerTableName(dataSource)
    : 'client';
  const result: SalesWindowPartyResponseDto[] = [];

  if (includeCustomers) {
    const rows = await dataSource.manager.query<SalesWindowPartyRow[]>(
      `
      SELECT
        c.id,
        c.name,
        c.telephone,
        COALESCE(bal.balance_uzs, 0) AS "balanceUzs",
        COALESCE(bal.balance_usd, 0) AS "balanceUsd"
      FROM ${customerTable} c
      LEFT JOIN financial_account fa_by_id
        ON fa_by_id.id = c.financial_account_id
       AND fa_by_id."isActive" = true
      LEFT JOIN financial_account fa_by_owner
        ON fa_by_owner.owner_type = 'customer'
       AND fa_by_owner.owner_id = c.id
       AND fa_by_owner."isActive" = true
      LEFT JOIN LATERAL (
        SELECT
          COALESCE(
            SUM(CASE WHEN ft.currency = 'UZS' AND ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END)
            - SUM(CASE WHEN ft.currency = 'UZS' AND ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END),
            0
          ) AS balance_uzs,
          COALESCE(
            SUM(CASE WHEN ft.currency = 'USD' AND ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END)
            - SUM(CASE WHEN ft.currency = 'USD' AND ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END),
            0
          ) AS balance_usd
        FROM financial_transaction ft
        WHERE ft.financial_account_id = COALESCE(fa_by_id.id, fa_by_owner.id)
          AND ft."isActive" = true
      ) bal ON true
      WHERE c."isActive" = true
        ${
          q
            ? digits
              ? "AND (c.name ILIKE $1 OR regexp_replace(COALESCE(c.telephone, ''), '\\D', '', 'g') ILIKE $2)"
              : 'AND c.name ILIKE $1'
            : ''
        }
      ORDER BY id DESC
      LIMIT ${limit}
      `,
      q ? (digits ? [pattern, phonePattern] : [pattern]) : [],
    );
    for (const row of rows) {
      result.push({
        type: 'customer',
        id: Number(row.id),
        name: row.name,
        phone: row.telephone ?? null,
        balanceUzs: Number(row.balanceUzs ?? 0),
        balanceUsd: Number(row.balanceUsd ?? 0),
      });
    }
  }

  if (includeSuppliers) {
    const rows = await dataSource.manager.query<SalesWindowPartyRow[]>(
      `
      SELECT
        s.id,
        s.name,
        s.telephone,
        COALESCE(bal.balance_uzs, 0) AS "balanceUzs",
        COALESCE(bal.balance_usd, 0) AS "balanceUsd"
      FROM supplier s
      LEFT JOIN financial_account fa_by_id
        ON fa_by_id.id = s.financial_account_id
       AND fa_by_id."isActive" = true
      LEFT JOIN financial_account fa_by_owner
        ON fa_by_owner.owner_type = 'supplier'
       AND fa_by_owner.owner_id = s.id
       AND fa_by_owner."isActive" = true
      LEFT JOIN LATERAL (
        SELECT
          COALESCE(
            SUM(CASE WHEN ft.currency = 'UZS' AND ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END)
            - SUM(CASE WHEN ft.currency = 'UZS' AND ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END),
            0
          ) AS balance_uzs,
          COALESCE(
            SUM(CASE WHEN ft.currency = 'USD' AND ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END)
            - SUM(CASE WHEN ft.currency = 'USD' AND ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END),
            0
          ) AS balance_usd
        FROM financial_transaction ft
        WHERE ft.financial_account_id = COALESCE(fa_by_id.id, fa_by_owner.id)
          AND ft."isActive" = true
      ) bal ON true
      WHERE s."isActive" = true
        ${
          q
            ? digits
              ? "AND (s.name ILIKE $1 OR regexp_replace(COALESCE(s.telephone, ''), '\\D', '', 'g') ILIKE $2)"
              : 'AND s.name ILIKE $1'
            : ''
        }
      ORDER BY id DESC
      LIMIT ${limit}
      `,
      q ? (digits ? [pattern, phonePattern] : [pattern]) : [],
    );
    for (const row of rows) {
      result.push({
        type: 'supplier',
        id: Number(row.id),
        name: row.name,
        phone: row.telephone ?? null,
        balanceUzs: Number(row.balanceUzs ?? 0),
        balanceUsd: Number(row.balanceUsd ?? 0),
      });
    }
  }

  return result.slice(0, limit);
}

export async function getPosPartyBalanceFromRepo(params: {
  dataSource: DataSource;
  query: PosPartyBalanceQueryDto;
  workersUsers: WorkersUserClientService;
}): Promise<PosPartyBalanceResponseDto> {
  const { dataSource, query, workersUsers } = params;
  if (!Number.isInteger(query.partyId) || query.partyId <= 0) {
    throw new BadRequestException('partyId must be a positive integer');
  }

  if (query.partyType === 'supplier' || query.partyType === 'customer') {
    const tableName =
      query.partyType === 'supplier'
        ? 'supplier'
        : await resolveCustomerTableName(dataSource);

    const updateSql =
      query.partyType === 'supplier'
        ? 'UPDATE supplier SET financial_account_id = $1, "updatedAt" = NOW() WHERE id = $2'
        : `UPDATE ${tableName} SET financial_account_id = $1, "updatedAt" = NOW() WHERE id = $2`;

    const rows = await dataSource.manager.query<PartyRow[]>(
      `
      SELECT
        id,
        name,
        telephone,
        financial_account_id AS "financialAccountId"
      FROM ${tableName}
      WHERE id = $1
        AND "isActive" = true
      LIMIT 1
      `,
      [query.partyId],
    );

    const party = rows[0];
    if (!party) {
      throw new NotFoundException(
        query.partyType === 'supplier'
          ? 'Ta`minotchi topilmadi'
          : 'Klient topilmadi',
      );
    }

    let financialAccountId = Number(party.financialAccountId ?? 0);
    if (!financialAccountId) {
      financialAccountId = await findOrCreateFinancialAccount(
        dataSource,
        query.partyType,
        Number(party.id),
      );
      await dataSource.manager.query(updateSql, [
        financialAccountId,
        Number(party.id),
      ]);
    }

    return {
      partyType: query.partyType,
      partyId: Number(party.id),
      financialAccountId,
      partyName: party.name,
      rows: await getBalanceRows(dataSource, financialAccountId),
    };
  }

  const user = await workersUsers.findActiveUserById(query.partyId);
  if (!user) {
    throw new NotFoundException('Hodim (user) topilmadi');
  }

  const financialAccountId = await findOrCreateFinancialAccount(
    dataSource,
    'employee',
    Number(user.id),
  );

  return {
    partyType: 'employee',
    partyId: Number(user.id),
    financialAccountId,
    partyName: user.username,
    rows: await getBalanceRows(dataSource, financialAccountId),
  };
}

export async function resolveCustomerTableName(
  dataSource: DataSource,
): Promise<CustomerTableName> {
  const rows = await dataSource.manager.query<
    Array<{ client: string | null; customer: string | null }>
  >(
    `
    SELECT
      to_regclass('public.client')::text AS client,
      to_regclass('public.customer')::text AS customer
    `,
  );
  const schema = rows[0];
  if (schema?.client) return 'client';
  if (schema?.customer) return 'customer';
  return 'client';
}
