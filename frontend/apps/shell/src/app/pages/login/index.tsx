import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Typography } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import { useLoginMutation } from '@frontend-nx2/api';
import { setAuth } from '@frontend-nx2/store';
import type { User } from '@frontend-nx2/interfaces';
import {
  loginSchema,
  loginDefaultValues,
  type LoginFormData,
} from '../../../schema';
import { LoginFormCard, LoginThemeToggle } from './components';
import { useLoginTheme } from './hooks';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [login, { isLoading, error }] = useLoginMutation();
  const { theme, toggleTheme } = useLoginTheme();

  const methods = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    defaultValues: loginDefaultValues,
    mode: 'onBlur',
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await login(data).unwrap();
      dispatch(setAuth({ user: response.user as User }));
      const fromPath =
        (location.state as { from?: { pathname?: string } } | null)?.from
          ?.pathname || '/';
      navigate(fromPath, { replace: true });
    } catch {
      /* Errors are shown via RTK Query */
    }
  };

  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: 'var(--login-bg)' }}
    >
      <div
        className="pointer-events-none absolute -left-20 -top-24 h-[430px] w-[430px] rounded-full blur-3xl"
        style={{ backgroundColor: 'var(--login-blob-1)' }}
      />
      <div
        className="pointer-events-none absolute right-0 top-16 h-[340px] w-[340px] rounded-full blur-3xl"
        style={{ backgroundColor: 'var(--login-blob-2)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ backgroundColor: 'var(--login-blob-3)' }}
      />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-5 py-12 md:px-8">
        <div className="absolute right-6 top-6">
          <LoginThemeToggle
            theme={theme}
            lightLabel={t('common.themeLight')}
            darkLabel={t('common.themeDark')}
            onToggle={toggleTheme}
          />
        </div>

        <div className="w-full max-w-[520px]">
          <Typography variant="h2" tone="titleBright" className="mb-4 text-center">
            {t('common.signIn')}
          </Typography>
          <LoginFormCard
            methods={methods}
            isLoading={isLoading}
            error={error}
            subtitle={t('app.login.subtitle')}
            usernameLabel={t('common.username')}
            passwordLabel={t('common.password')}
            signInLabel={t('common.signIn')}
            signingInLabel="Kirilmoqda..."
            loginFailedLabel={t('common.loginFailed')}
            authErrorLabel={t('common.authError')}
            onSubmit={onSubmit}
          />
        </div>
      </div>
    </main>
  );
}
