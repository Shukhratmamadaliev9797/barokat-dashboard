import type { CSSProperties } from 'react';

type HeaderActionButtonProps = {
  text: string;
  onClick: () => void;
  style: CSSProperties;
};

export function HeaderActionButton({
  text,
  onClick,
  style,
}: HeaderActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:opacity-80"
      style={style}
    >
      {text}
    </button>
  );
}

