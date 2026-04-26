export type ActionCardProps = {
  label: string;
  icon?:
    | 'salesman'
    | 'customer'
    | 'discount'
    | 'currency'
    | 'usd'
    | 'uzs'
    | 'wholesale'
    | 'check'
    | 'noCheck'
    | 'clear'
    | 'cash'
    | 'terminal'
    | 'archive'
    | 'unarchive'
    | 'history'
    | 'return'
    | 'default';
  variant?: 'default' | 'finish';
  fullWidth?: boolean;
  isActive?: boolean;
  withTopGap?: boolean;
  withTopDivider?: boolean;
  danger?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

