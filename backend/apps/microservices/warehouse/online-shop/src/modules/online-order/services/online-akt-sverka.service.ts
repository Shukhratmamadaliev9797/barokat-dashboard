import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

type OnlineAktSverkaClientRow = {
  id: number;
  customerName: string;
  phone: string | null;
  email: string | null;
  financialAccountId: number | null;
  balanceUzs: number;
  balanceUsd: number;
  balanceCard: number;
  txCount: number;
};

type OnlineAktSverkaTransactionRow = {
  id: number;
  type: string;
  direction: 'DEBIT' | 'CREDIT';
  currency: 'UZS' | 'USD' | 'CARD' | string;
  amount: number;
  transactionDate: string;
  referenceType: string | null;
  referenceId: number | null;
  notes: string | null;
};

@Injectable()
export class OnlineAktSverkaService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async getClients(search?: string): Promise<OnlineAktSverkaClientRow[]> {
    const normalizedSearch = String(search ?? '').trim();
    const sqlParams: Array<string> = [];
    let searchWhere = '';
    if (normalizedSearch) {
      sqlParams.push(`%${normalizedSearch}%`);
      searchWhere = `
        WHERE (
          oc.customer_name ILIKE $1
          OR COALESCE(oc.telephone, '') ILIKE $1
          OR COALESCE(oc.email, '') ILIKE $1
        )
      `;
    }

    const rows = await this.dataSource.manager.query<
      Array<{
        id: number | string;
        customerName: string | null;
        phone: string | null;
        email: string | null;
        financialAccountId: number | string | null;
        balanceUzs: string | number | null;
        balanceUsd: string | number | null;
        balanceCard: string | number | null;
        txCount: string | number | null;
      }>
    >(
      `
        SELECT
          oc.id,
          oc.customer_name AS "customerName",
          oc.telephone AS "phone",
          oc.email AS "email",
          fa.id AS "financialAccountId",
          COALESCE(
            SUM(
              CASE
                WHEN ft.currency = 'UZS' AND ft.direction = 'DEBIT' THEN ft.amount
                WHEN ft.currency = 'UZS' AND ft.direction = 'CREDIT' THEN -ft.amount
                ELSE 0
              END
            ),
            0
          ) AS "balanceUzs",
          COALESCE(
            SUM(
              CASE
                WHEN ft.currency = 'USD' AND ft.direction = 'DEBIT' THEN ft.amount
                WHEN ft.currency = 'USD' AND ft.direction = 'CREDIT' THEN -ft.amount
                ELSE 0
              END
            ),
            0
          ) AS "balanceUsd",
          COALESCE(
            SUM(
              CASE
                WHEN ft.currency = 'CARD' AND ft.direction = 'DEBIT' THEN ft.amount
                WHEN ft.currency = 'CARD' AND ft.direction = 'CREDIT' THEN -ft.amount
                ELSE 0
              END
            ),
            0
          ) AS "balanceCard",
          COALESCE(COUNT(ft.id), 0) AS "txCount"
        FROM online_client oc
        LEFT JOIN financial_account fa
          ON fa.owner_type = 'online_client'
          AND fa.owner_id = oc.id
          AND fa."isActive" = true
        LEFT JOIN financial_transaction ft
          ON ft.financial_account_id = fa.id
          AND ft."isActive" = true
        ${searchWhere}
        GROUP BY oc.id, oc.customer_name, oc.telephone, oc.email, fa.id
        ORDER BY oc.customer_name ASC, oc.id DESC
      `,
      sqlParams,
    );

    return rows.map((row) => ({
      id: Number(row.id),
      customerName: String(row.customerName ?? '').trim() || '-',
      phone: row.phone ? String(row.phone) : null,
      email: row.email ? String(row.email) : null,
      financialAccountId:
        row.financialAccountId == null ? null : Number(row.financialAccountId),
      balanceUzs: Number(row.balanceUzs ?? 0),
      balanceUsd: Number(row.balanceUsd ?? 0),
      balanceCard: Number(row.balanceCard ?? 0),
      txCount: Number(row.txCount ?? 0),
    }));
  }

  async getClientTransactions(
    clientId: number,
    dateFrom?: string,
    dateTo?: string,
  ): Promise<{
    client: {
      id: number;
      customerName: string;
      phone: string | null;
      email: string | null;
      financialAccountId: number | null;
    };
    transactions: OnlineAktSverkaTransactionRow[];
  }> {
    const clientRows = await this.dataSource.manager.query<
      Array<{
        id: number | string;
        customerName: string | null;
        phone: string | null;
        email: string | null;
        financialAccountId: number | string | null;
      }>
    >(
      `
        SELECT
          oc.id,
          oc.customer_name AS "customerName",
          oc.telephone AS "phone",
          oc.email AS "email",
          fa.id AS "financialAccountId"
        FROM online_client oc
        LEFT JOIN financial_account fa
          ON fa.owner_type = 'online_client'
          AND fa.owner_id = oc.id
          AND fa."isActive" = true
        WHERE oc.id = $1
          AND oc."isActive" = true
        ORDER BY fa.id DESC
        LIMIT 1
      `,
      [clientId],
    );

    const clientRow = clientRows[0];
    if (!clientRow) {
      return {
        client: {
          id: clientId,
          customerName: '-',
          phone: null,
          email: null,
          financialAccountId: null,
        },
        transactions: [],
      };
    }

    const financialAccountId =
      clientRow.financialAccountId == null
        ? null
        : Number(clientRow.financialAccountId);

    if (!financialAccountId || !Number.isInteger(financialAccountId)) {
      return {
        client: {
          id: Number(clientRow.id),
          customerName: String(clientRow.customerName ?? '').trim() || '-',
          phone: clientRow.phone ? String(clientRow.phone) : null,
          email: clientRow.email ? String(clientRow.email) : null,
          financialAccountId: null,
        },
        transactions: [],
      };
    }

    const sqlParams: Array<number | string> = [financialAccountId];
    const where: string[] = ['ft.financial_account_id = $1', 'ft."isActive" = true'];

    if (dateFrom) {
      sqlParams.push(`${dateFrom}T00:00:00.000Z`);
      where.push(`ft.transaction_date >= $${sqlParams.length}`);
    }
    if (dateTo) {
      sqlParams.push(`${dateTo}T23:59:59.999Z`);
      where.push(`ft.transaction_date <= $${sqlParams.length}`);
    }

    const txRows = await this.dataSource.manager.query<
      Array<{
        id: number | string;
        type: string | null;
        direction: string | null;
        currency: string | null;
        amount: string | number | null;
        transactionDate: string | null;
        referenceType: string | null;
        referenceId: number | string | null;
        notes: string | null;
      }>
    >(
      `
        SELECT
          ft.id,
          ft.type,
          ft.direction,
          ft.currency,
          ft.amount,
          ft.transaction_date AS "transactionDate",
          ft.reference_type AS "referenceType",
          ft.reference_id AS "referenceId",
          ft.notes
        FROM financial_transaction ft
        WHERE ${where.join(' AND ')}
        ORDER BY ft.transaction_date ASC, ft.id ASC
      `,
      sqlParams,
    );

    return {
      client: {
        id: Number(clientRow.id),
        customerName: String(clientRow.customerName ?? '').trim() || '-',
        phone: clientRow.phone ? String(clientRow.phone) : null,
        email: clientRow.email ? String(clientRow.email) : null,
        financialAccountId,
      },
      transactions: txRows.map((row) => ({
        id: Number(row.id),
        type: String(row.type ?? ''),
        direction:
          String(row.direction ?? '').toUpperCase() === 'CREDIT'
            ? 'CREDIT'
            : 'DEBIT',
        currency: String(row.currency ?? '').toUpperCase() || 'UZS',
        amount: Number(row.amount ?? 0),
        transactionDate: String(row.transactionDate ?? ''),
        referenceType: row.referenceType ? String(row.referenceType) : null,
        referenceId: row.referenceId == null ? null : Number(row.referenceId),
        notes: row.notes ? String(row.notes) : null,
      })),
    };
  }
}

