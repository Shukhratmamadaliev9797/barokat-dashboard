import { BadGatewayException, Injectable, Logger } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

type SmsProvider = 'auto' | 'none' | 'playmobile';
type AuthType = 'auto' | 'none' | 'bearer' | 'basic';
type PayloadMode = 'simple' | 'messages';

@Injectable()
export class OnlineClientSmsService {
  private readonly logger = new Logger(OnlineClientSmsService.name);
  private static readonly ORDER_ACCEPTED_TEXT =
    "Buyurtmangiz qabul qilindi. Tez orada siz bilan bog'lanamiz.";

  async sendVerificationCode(input: {
    to: string;
    code: string;
  }): Promise<void> {
    const text = this.resolveText(input.code);
    await this.sendText({ to: input.to, text });
  }

  async sendOrderAcceptedMessage(input: { to: string }): Promise<void> {
    await this.sendText({
      to: input.to,
      text: OnlineClientSmsService.ORDER_ACCEPTED_TEXT,
    });
  }

  async sendText(input: { to: string; text: string }): Promise<void> {
    const provider = this.resolveProvider();
    if (provider === 'none') return;

    if (provider === 'playmobile') {
      await this.sendViaPlaymobile(input);
      return;
    }

    if (this.isPlaymobileConfigured()) {
      await this.sendViaPlaymobile(input);
      return;
    }

    this.logger.warn(
      'SMS provider sozlanmagan (ONLINE_CLIENT_SMS_PROVIDER=none/auto). SMS yuborilmadi.',
    );
  }

  private resolveProvider(): SmsProvider {
    const rawProvider = (
      process.env.ONLINE_CLIENT_SMS_PROVIDER ??
      process.env.ONLINE_CLIENT_SMS_SERVICE ??
      'auto'
    )
      .trim()
      .toLowerCase();

    if (rawProvider === 'none' || rawProvider === 'off') return 'none';
    if (rawProvider === 'playmobile') return 'playmobile';
    return 'auto';
  }

  private resolveAuthType(): AuthType {
    const raw = (process.env.PLAYMOBILE_AUTH_TYPE ?? 'auto')
      .trim()
      .toLowerCase();
    if (raw === 'none') return 'none';
    if (raw === 'bearer' || raw === 'token') return 'bearer';
    if (raw === 'basic') return 'basic';
    return 'auto';
  }

  private resolvePayloadMode(): PayloadMode {
    const raw = (process.env.PLAYMOBILE_PAYLOAD_MODE ?? 'messages')
      .trim()
      .toLowerCase();
    return raw === 'simple' ? 'simple' : 'messages';
  }

  private isPlaymobileConfigured(): boolean {
    const url = this.resolveEndpoint();
    if (!url) return false;

    const authType = this.resolveAuthType();
    if (authType === 'none') return true;

    const token = (process.env.PLAYMOBILE_BEARER_TOKEN ?? '').trim();
    const login = (process.env.PLAYMOBILE_LOGIN ?? '').trim();
    const password = (process.env.PLAYMOBILE_PASSWORD ?? '').trim();

    if (authType === 'bearer') return Boolean(token);
    if (authType === 'basic') return Boolean(login && password);

    return Boolean(token || (login && password));
  }

  private resolveEndpoint(): string {
    const directUrl = (process.env.PLAYMOBILE_URL ?? '').trim();
    if (directUrl) return directUrl;

    const baseUrl = (process.env.PLAYMOBILE_BASE_URL ?? '').trim();
    if (!baseUrl) return '';

    const sendPath = (
      process.env.PLAYMOBILE_SEND_PATH ?? '/api/message/sms/send'
    ).trim();
    const normalizedBase = baseUrl.replace(/\/+$/, '');
    const normalizedPath = sendPath.startsWith('/') ? sendPath : `/${sendPath}`;
    return `${normalizedBase}${normalizedPath}`;
  }

  private resolveTimeoutMs(): number {
    const parsed = Number(process.env.PLAYMOBILE_TIMEOUT_MS ?? 10000);
    if (!Number.isFinite(parsed) || parsed <= 0) return 10000;
    return parsed;
  }

  private resolveSender(): string {
    return (process.env.PLAYMOBILE_ORIGINATOR ?? '3700').trim();
  }

  private resolveText(code: string): string {
    return `${code} - Barakot ilovasidan ro'yhatdan o'tish paroli.`;
  }

  private normalizePhone(telephone: string): string {
    return telephone.replace(/\s+/g, '').trim();
  }

  private buildHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    const authType = this.resolveAuthType();
    const token = (process.env.PLAYMOBILE_BEARER_TOKEN ?? '').trim();
    const login = (process.env.PLAYMOBILE_LOGIN ?? '').trim();
    const password = (process.env.PLAYMOBILE_PASSWORD ?? '').trim();

    if (authType === 'none') return headers;

    if (authType === 'bearer' || (authType === 'auto' && token)) {
      if (!token) {
        throw new BadGatewayException(
          'Playmobile Bearer token topilmadi (PLAYMOBILE_BEARER_TOKEN)',
        );
      }
      headers.Authorization = `Bearer ${token}`;
      return headers;
    }

    if (!login || !password) {
      throw new BadGatewayException(
        'Playmobile login/parol topilmadi (PLAYMOBILE_LOGIN/PLAYMOBILE_PASSWORD)',
      );
    }

    const encoded = Buffer.from(`${login}:${password}`).toString('base64');
    headers.Authorization = `Basic ${encoded}`;
    return headers;
  }

  private buildPayload(input: { to: string; text: string }): unknown {
    const to = this.normalizePhone(input.to);
    const sender = this.resolveSender();
    const payloadMode = this.resolvePayloadMode();

    if (payloadMode === 'simple') {
      return {
        phone: to,
        text: input.text,
        from: sender,
      };
    }

    return {
      messages: [
        {
          recipient: to,
          'message-id': randomUUID(),
          sms: {
            originator: sender,
            content: {
              text: input.text,
            },
          },
        },
      ],
    };
  }

  private async sendViaPlaymobile(input: {
    to: string;
    text: string;
  }): Promise<void> {
    const endpoint = this.resolveEndpoint();
    if (!endpoint) {
      this.logger.warn(
        'Playmobile endpoint sozlanmagan (PLAYMOBILE_URL yoki PLAYMOBILE_BASE_URL). SMS yuborilmadi.',
      );
      return;
    }

    if (!this.isPlaymobileConfigured()) {
      this.logger.warn(
        'Playmobile auth sozlanmagan. SMS yuborilmadi ' +
          '(PLAYMOBILE_BEARER_TOKEN yoki PLAYMOBILE_LOGIN/PLAYMOBILE_PASSWORD).',
      );
      return;
    }

    const timeoutMs = this.resolveTimeoutMs();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    let response: Response;
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: this.buildHeaders(),
        body: JSON.stringify(this.buildPayload(input)),
        signal: controller.signal,
      });
    } catch (error) {
      this.logger.error(`Playmobile ulanish xatoligi: ${String(error)}`);
      throw new BadGatewayException('Playmobile xizmatiga ulanib bo`lmadi');
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      const details = await response.text();
      this.logger.error(
        `Playmobile SMS yuborishda xatolik (${response.status}): ${details}`,
      );
      throw new BadGatewayException('SMS yuborib bo`lmadi');
    }
  }
}
