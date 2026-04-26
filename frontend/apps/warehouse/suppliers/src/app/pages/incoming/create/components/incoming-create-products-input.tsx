import type { CSSProperties } from 'react';

type IncomingCreateProductsInputProps = {
  value: string;
  readOnly?: boolean;
  inputMode?: 'numeric' | 'decimal' | 'text';
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  onChange?: (value: string) => void;
  placeholder?: string;
};

export function IncomingCreateProductsInput({
  value,
  readOnly,
  inputMode = 'text',
  className,
  style,
  onClick,
  onChange,
  placeholder,
}: IncomingCreateProductsInputProps) {
  return (
    <input
      value={value}
      readOnly={readOnly}
      inputMode={inputMode}
      placeholder={placeholder}
      onClick={onClick}
      onChange={(event) => onChange?.(event.target.value)}
      className={className}
      style={style}
    />
  );
}

