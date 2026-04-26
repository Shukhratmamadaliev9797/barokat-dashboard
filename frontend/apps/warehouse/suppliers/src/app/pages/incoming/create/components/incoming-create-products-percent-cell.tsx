import { getPercentBadgeStyle } from '../utils/incoming-create-calculation';

type IncomingCreateProductsPercentCellProps = {
  value: string;
  minWidthClassName?: string;
};

export function IncomingCreateProductsPercentCell({
  value,
  minWidthClassName = 'min-w-[72px]',
}: IncomingCreateProductsPercentCellProps) {
  const style = getPercentBadgeStyle(value);

  return (
    <div
      className={`flex h-[68px] ${minWidthClassName} w-full items-center justify-center rounded-none px-2 text-sm font-semibold`}
      style={{ color: style.color }}
    >
      {value ? `${value}%` : ''}
    </div>
  );
}
