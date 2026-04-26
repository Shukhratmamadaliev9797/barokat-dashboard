import type { CSSProperties } from 'react';
import { IncomingCreateProductsInput } from './incoming-create-products-input';

type IncomingCreateProductsPriceStackProps = {
  topValue: string;
  bottomValue: string;
  onTopChange?: (value: string) => void;
  topInputMode?: 'numeric' | 'decimal' | 'text';
  readOnlyBottom?: boolean;
  cellStyle: CSSProperties;
  inputStyle: CSSProperties;
  minWidthClassName?: string;
};

export function IncomingCreateProductsPriceStack({
  topValue,
  bottomValue,
  onTopChange,
  topInputMode = 'numeric',
  readOnlyBottom = true,
  cellStyle,
  inputStyle,
  minWidthClassName = 'min-w-[92px]',
}: IncomingCreateProductsPriceStackProps) {
  return (
    <div className={`flex ${minWidthClassName} flex-col gap-0 py-0`}>
      <IncomingCreateProductsInput
        value={topValue}
        onChange={onTopChange}
        inputMode={topInputMode}
        className="h-8 w-full rounded-none pl-3 pr-2 text-left text-xs outline-none"
        style={inputStyle}
      />
      <IncomingCreateProductsInput
        value={bottomValue}
        readOnly={readOnlyBottom}
        className="h-8 w-full rounded-none border-t pl-3 pr-2 text-left text-xs outline-none"
        style={{
          ...cellStyle,
          borderTop: '1px solid var(--color-slate-border)',
        }}
      />
    </div>
  );
}

