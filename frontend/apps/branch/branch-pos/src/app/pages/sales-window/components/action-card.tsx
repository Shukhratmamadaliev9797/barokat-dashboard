import { ActionIcon } from './action-card-icon';
import type { ActionCardProps } from './action-card.types';

function classNames({
  variant,
  fullWidth,
  isActive,
  withTopGap,
  withTopDivider,
  danger,
}: Pick<
  ActionCardProps,
  'variant' | 'fullWidth' | 'isActive' | 'withTopGap' | 'withTopDivider' | 'danger'
>) {
  return [
    'pos-action-card',
    variant === 'finish' ? 'pos-action-card-finish' : '',
    fullWidth ? 'pos-action-card-full' : '',
    isActive ? 'pos-action-card-active' : '',
    withTopGap ? 'pos-action-card-top-gap' : '',
    withTopDivider ? 'pos-action-card-top-divider' : '',
    danger ? 'pos-action-card-danger' : '',
  ]
    .filter(Boolean)
    .join(' ');
}

export function ActionCard({
  label,
  icon = 'default',
  variant = 'default',
  fullWidth = false,
  isActive = false,
  withTopGap = false,
  withTopDivider = false,
  danger = false,
  disabled = false,
  onClick,
}: ActionCardProps) {
  return (
    <button
      type="button"
      className={classNames({
        variant,
        fullWidth,
        isActive,
        withTopGap,
        withTopDivider,
        danger,
      })}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="pos-action-icon">
        <ActionIcon type={icon} />
      </span>
      <span>{label}</span>
    </button>
  );
}

