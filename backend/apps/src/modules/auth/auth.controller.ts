// src/auth/auth.controller.ts
import {
  Body,
  Controller,
  Get,
  Headers,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Public } from '@access-control/decorators/public.decorator';
import { ModulePermissions } from '@access-control/decorators/module-permission.decorator';
import { AuthResponseDto } from './dto/auth-response.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { RefreshAuthDto } from './dto/refresh-auth.dto';
import { AuthService } from './services/auth.service';
import { toUserResponse } from '@common/transformers/user-response.transformer';
import { getRequestLocale, translateMessage } from '@common/utils';
import type { Request, Response, CookieOptions } from 'express';
import { randomBytes } from 'crypto';

@ApiTags('Auth')
@Controller('api/auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  private getCookieOptions(): CookieOptions {
    const isProd = (process.env.NODE_ENV ?? 'development') === 'production';
    const secureOverride = (process.env.AUTH_COOKIE_SECURE ?? '').trim().toLowerCase();
    const secureFromEnv =
      secureOverride === 'true'
        ? true
        : secureOverride === 'false'
          ? false
          : undefined;
    const sameSite: 'lax' | 'strict' =
      (process.env.AUTH_COOKIE_SAMESITE ?? 'lax') === 'strict'
        ? 'strict'
        : 'lax';
    const domain = process.env.AUTH_COOKIE_DOMAIN ?? undefined;

    return {
      httpOnly: true,
      secure: secureFromEnv ?? isProd,
      sameSite,
      path: '/',
      domain,
    };
  }

  private createCsrfToken(): string {
    return randomBytes(32).toString('hex');
  }

  private setAuthCookies(
    res: Response,
    accessToken: string,
    refreshToken: string,
  ) {
    const baseOptions = this.getCookieOptions();
    const readableCookieOptions: CookieOptions = {
      httpOnly: false,
      secure: baseOptions.secure,
      sameSite: baseOptions.sameSite,
      path: baseOptions.path,
      domain: baseOptions.domain,
    };
    const csrfToken = this.createCsrfToken();
    // Keep auth cookies compact to avoid oversized Cookie headers.
    res.cookie('access_token', accessToken, baseOptions);
    res.cookie('refresh_token', refreshToken, baseOptions);
    res.cookie('csrf_token', csrfToken, readableCookieOptions);
    // Remove legacy cookie from old sessions.
    res.clearCookie('user_info', readableCookieOptions);
  }

  private clearAuthCookies(res: Response) {
    const baseOptions = this.getCookieOptions();
    const readableCookieOptions: CookieOptions = {
      httpOnly: false,
      secure: baseOptions.secure,
      sameSite: baseOptions.sameSite,
      path: baseOptions.path,
      domain: baseOptions.domain,
    };
    res.clearCookie('access_token', baseOptions);
    res.clearCookie('refresh_token', baseOptions);
    res.clearCookie('csrf_token', readableCookieOptions);
    res.clearCookie('user_info', readableCookieOptions);
  }

  @Public()
  @Post('login')
  @ApiBody({ type: LoginAuthDto })
  @ApiOkResponse({ type: AuthResponseDto })
  async login(
    @Body() dto: LoginAuthDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponseDto> {
    const user = await this.auth.validateUser(dto.username, dto.password);
    if (!user) throw new UnauthorizedException('auth.invalidCredentials');

    const tokens = await this.auth.login(user);
    const response = { user: toUserResponse(user), auth: tokens };
    this.setAuthCookies(
      res,
      tokens.access_token,
      tokens.refresh_token,
    );
    return response;
  }

  @Public()
  @Post('refresh')
  @ApiBody({ type: RefreshAuthDto })
  @ApiOkResponse({ type: AuthResponseDto })
  async refresh(
    @Body() dto: RefreshAuthDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponseDto> {
    const refreshFromBody = dto.refresh_token?.trim();
    const refreshFromCookie = (
      req.cookies?.refresh_token as string | undefined
    )?.trim();
    const refreshToken = refreshFromBody || refreshFromCookie;
    if (!refreshToken) {
      throw new UnauthorizedException('auth.refreshTokenMissing');
    }
    const { user, tokens } = await this.auth.refresh(refreshToken);
    const response = { user: toUserResponse(user), auth: tokens };
    this.setAuthCookies(
      res,
      tokens.access_token,
      tokens.refresh_token,
    );
    return response;
  }

  @Public()
  @Post('logout')
  @ApiOkResponse({ description: 'Logged out' })
  logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    this.clearAuthCookies(res);
    const locale = getRequestLocale(req);
    return { message: translateMessage(locale, 'auth.logoutSuccess') };
  }

  @Get('me')
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ type: AuthResponseDto })
  @ModulePermissions({ module: 'auth', action: 'read' })
  async me(
    @Headers() headers: Record<string, string | string[] | undefined>,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponseDto> {
    const cookieToken = (req.cookies?.access_token as string | undefined)?.trim();
    const rawAuth = (headers['authorization'] ??
      headers['Authorization'] ??
      headers['AUTHORIZATION']) as string | undefined;

    const xToken = (headers['x-access-token'] ??
      headers['X-Access-Token'] ??
      headers['xAccessToken']) as string | undefined;

    const fromAuthHeader =
      typeof rawAuth === 'string' && rawAuth.trim().length > 0
        ? rawAuth.trim()
        : undefined;

    const headerToken =
      typeof xToken === 'string' && xToken.trim().length > 0
        ? xToken.trim()
        : undefined;

    if (!fromAuthHeader && !headerToken && !cookieToken) {
      throw new UnauthorizedException('auth.tokenMissing');
    }

    const tokenSource = cookieToken ?? fromAuthHeader ?? headerToken!;
    const parts = tokenSource.split(/\s+/);
    const token = parts.length === 1 ? parts[0] : parts[parts.length - 1];

    if (!token) throw new UnauthorizedException('auth.tokenEmpty');

    const response = await this.auth.meFromToken(token);
    this.setAuthCookies(
      res,
      response.auth.access_token,
      response.auth.refresh_token,
    );
    return response;
  }
}
