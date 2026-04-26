import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Form,
  Input,
  PasswordInput,
  Typography,
  colors,
} from '@frontend-nx2/ui';
import type { UseFormReturn } from 'react-hook-form';
import type { LoginFormData } from '../../../schema';

type LoginErrorPayload = { message?: string };
type LoginFormCardProps = {
  methods: UseFormReturn<LoginFormData>;
  isLoading: boolean;
  error: unknown;
  subtitle: string;
  usernameLabel: string;
  passwordLabel: string;
  signInLabel: string;
  signingInLabel: string;
  loginFailedLabel: string;
  authErrorLabel: string;
  onSubmit: (data: LoginFormData) => Promise<void>;
};

function errorMessage(
  error: unknown,
  loginFailedLabel: string,
  authErrorLabel: string,
): string {
  if (error && typeof error === 'object' && 'data' in error) {
    return (
      (error.data as LoginErrorPayload)?.message || loginFailedLabel
    );
  }
  return authErrorLabel;
}

export function LoginFormCard({
  methods,
  isLoading,
  error,
  subtitle,
  usernameLabel,
  passwordLabel,
  signInLabel,
  signingInLabel,
  loginFailedLabel,
  authErrorLabel,
  onSubmit,
}: LoginFormCardProps) {
  return (
    <Card
      className="rounded-2xl border backdrop-blur"
      style={{
        borderColor: 'var(--login-border)',
        backgroundColor: 'var(--login-card-bg)',
      }}
    >
      <CardHeader>
        <Typography variant="p" tone="muted">
          {subtitle}
        </Typography>
      </CardHeader>

      <CardContent>
        <Form methods={methods} onSubmit={onSubmit}>
          <div className="flex flex-col gap-6">
            <Input
              name="username"
              label={usernameLabel}
              placeholder={usernameLabel}
              labelTone="title"
              required
              disabled={isLoading}
            />
            <PasswordInput
              name="password"
              label={passwordLabel}
              placeholder={passwordLabel}
              labelTone="title"
              required
              disabled={isLoading}
            />

            {error ? (
              <div
                className="rounded-lg p-3"
                style={{
                  backgroundColor: colors.rgba.peachSoft,
                  border: `1px solid ${colors.hex.orange}`,
                }}
              >
                <Typography variant="caption" tone="warning">
                  {errorMessage(error, loginFailedLabel, authErrorLabel)}
                </Typography>
              </div>
            ) : null}

            <Button
              type="submit"
              label={isLoading ? signingInLabel : signInLabel}
              tone="primary"
              size="lg"
              disabled={isLoading}
              className="w-full"
            />
          </div>
        </Form>
      </CardContent>
    </Card>
  );
}

