import { BadGatewayException, Injectable, Logger } from '@nestjs/common';
import { createTransport } from 'nodemailer';

type EmailProvider = 'auto' | 'gmail' | 'resend';

@Injectable()
export class OnlineClientEmailService {
  private readonly logger = new Logger(OnlineClientEmailService.name);

  async sendVerificationCode(input: {
    to: string;
    code: string;
  }): Promise<void> {
    const provider = this.resolveProvider();

    if (provider === 'gmail') {
      await this.sendViaGmail(input);
      return;
    }

    if (provider === 'resend') {
      await this.sendViaResend(input);
      return;
    }

    if (this.isGmailConfigured()) {
      try {
        await this.sendViaGmail(input);
        return;
      } catch (error) {
        this.logger.warn(
          `Gmail SMTP yuborish ishlamadi, Resend fallback ishlatiladi: ${String(error)}`,
        );
      }
    }

    await this.sendViaResend(input);
  }

  private resolveProvider(): EmailProvider {
    const rawProvider = (
      process.env.ONLINE_CLIENT_EMAIL_PROVIDER ??
      process.env.ONLINE_CLIENT_EMAIL_SERVICE ??
      'auto'
    )
      .trim()
      .toLowerCase();

    if (rawProvider === 'gmail' || rawProvider === 'smtp') return 'gmail';
    if (rawProvider === 'resend') return 'resend';
    return 'auto';
  }

  private isGmailConfigured(): boolean {
    const user = (process.env.GMAIL_USER ?? '').trim();
    const appPassword = (process.env.GMAIL_APP_PASSWORD ?? '').trim();
    return Boolean(user && appPassword);
  }

  private parseBoolean(value: string | undefined, fallback: boolean): boolean {
    if (!value) return fallback;
    const normalized = value.trim().toLowerCase();
    if (!normalized) return fallback;
    if (['1', 'true', 'yes', 'y', 'on'].includes(normalized)) return true;
    if (['0', 'false', 'no', 'n', 'off'].includes(normalized)) return false;
    return fallback;
  }

  private async sendViaGmail(input: {
    to: string;
    code: string;
  }): Promise<void> {
    const user = (process.env.GMAIL_USER ?? '').trim();
    const appPassword = (process.env.GMAIL_APP_PASSWORD ?? '').trim();
    const from = (process.env.GMAIL_FROM_EMAIL ?? user).trim();
    const host = (process.env.GMAIL_SMTP_HOST ?? 'smtp.gmail.com').trim();
    const port = Number(process.env.GMAIL_SMTP_PORT ?? 465);
    const secure = this.parseBoolean(
      process.env.GMAIL_SMTP_SECURE,
      Number.isFinite(port) ? port === 465 : true,
    );

    if (!user || !appPassword || !from) {
      this.logger.warn(
        'Gmail SMTP sozlanmagan (GMAIL_USER yoki GMAIL_APP_PASSWORD yo`q). Email yuborilmadi.',
      );
      return;
    }

    try {
      const transporter = createTransport({
        host,
        port,
        secure,
        auth: {
          user,
          pass: appPassword,
        },
      });

      await transporter.sendMail({
        from,
        to: input.to,
        subject: 'Barakot tasdiqlash kodi',
        text: this.buildVerificationText(input.code),
        html: this.buildVerificationTemplate(input.code),
      });
    } catch (error) {
      this.logger.error(`Gmail SMTP ulanish xatoligi: ${String(error)}`);
      throw new BadGatewayException('Gmail SMTP xizmatiga ulanib bo`lmadi');
    }
  }

  private async sendViaResend(input: {
    to: string;
    code: string;
  }): Promise<void> {
    const apiKey = (process.env.RESEND_API_KEY ?? '').trim();
    const from = (process.env.RESEND_FROM_EMAIL ?? '').trim();

    if (!apiKey || !from) {
      this.logger.warn(
        'Resend sozlanmagan (RESEND_API_KEY yoki RESEND_FROM_EMAIL yo`q). Email yuborilmadi.',
      );
      return;
    }

    let response: Response;
    try {
      response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [input.to],
          subject: 'Barakot tasdiqlash kodi',
          text: this.buildVerificationText(input.code),
          html: this.buildVerificationTemplate(input.code),
        }),
      });
    } catch (error) {
      this.logger.error(`Resend ulanish xatoligi: ${String(error)}`);
      throw new BadGatewayException('Resend xizmatiga ulanib bo`lmadi');
    }

    if (!response.ok) {
      const details = await response.text();
      this.logger.error(
        `Resend email yuborishda xatolik (${response.status}): ${details}`,
      );
      throw new BadGatewayException('Verification email yuborib bo`lmadi');
    }
  }

  private buildVerificationText(code: string): string {
    return (
      `Barakot tasdiqlash kodi: ${code}. ` +
      `Agar bu so'rovni siz yubormagan bo'lsangiz, xabarni e'tiborsiz qoldiring.`
    );
  }

  private buildVerificationTemplate(code: string): string {
    const webUrl = 'https://barakot-online.vercel.app/';
    const logoUrl = `${webUrl.replace(/\/+$/, '')}/logo2.png`;

    const logoBlock = logoUrl
      ? `<img src="${logoUrl}" alt="Barakot" width="150" ` +
        `style="display:block;max-width:150px;width:150px;height:auto;border:0;outline:none;text-decoration:none;" />`
      : `<div style="font-size:26px;font-weight:700;color:#2c2f36;letter-spacing:0.3px;">` +
        `Barakot</div>`;

    return `<!doctype html>
<html lang="uz">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Barakot tasdiqlash kodi</title>
  </head>
  <body style="margin:0;padding:0;background:#f6f7fb;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
      style="background:#f6f7fb;padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
            style="max-width:560px;background:#ffffff;border:1px solid #eceff5;border-radius:18px;overflow:hidden;">
            <tr>
              <td style="padding:26px 28px 18px 28px;border-bottom:1px solid #f1f3f8;">
                ${logoBlock}
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <h1 style="margin:0 0 10px;font-size:24px;line-height:1.3;color:#111827;">Tasdiqlash kodi</h1>
                <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#4b5563;">
                  Hisobingizga kirishni davom ettirish uchun quyidagi bir martalik koddan foydalaning.
                </p>

                <div
                  style="margin:0 0 18px;padding:14px 16px;border:1px solid #e5e9f2;
                    border-radius:12px;background:#fafbff;text-align:center;">
                  <div
                    style="display:inline-block;font-size:36px;line-height:1;
                      font-weight:700;letter-spacing:8px;color:#d65f44;">
                    ${code}
                  </div>
                </div>

                <p style="margin:0 0 14px;font-size:13px;line-height:1.6;color:#6b7280;">
                  Kodni hech kimga bermang. Agar bu so'rovni siz yubormagan bo'lsangiz, xabarni e'tiborsiz qoldiring.
                </p>

                <a href="${webUrl}"
                  style="display:inline-block;padding:11px 18px;border-radius:10px;
                    background:#d65f44;color:#ffffff;text-decoration:none;
                    font-size:14px;font-weight:600;">
                  Barakot saytiga o'tish
                </a>
              </td>
            </tr>
            <tr>
              <td
                style="padding:16px 28px 24px 28px;font-size:12px;line-height:1.6;
                  color:#9aa3b2;background:#fbfcff;border-top:1px solid #f1f3f8;">
                Bu avtomatik yuborilgan xabar. Javob yozmang.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
  }
}
