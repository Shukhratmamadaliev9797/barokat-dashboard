export function formatOnlineCommentDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function renderOnlineCommentRatingStars(
  rating: number | null,
  size = 14,
) {
  const normalized = Math.max(0, Math.min(5, Math.round(rating ?? 0)));
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, index) => {
        const isFilled = index < normalized;
        return (
          <svg
            key={index}
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill={isFilled ? 'var(--color-warning, #f59e0b)' : 'none'}
            stroke="var(--color-warning, #f59e0b)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m12 3.6 2.6 5.2 5.8.8-4.2 4.1 1 5.8L12 17l-5.2 2.5 1-5.8-4.2-4.1 5.8-.8z" />
          </svg>
        );
      })}
    </span>
  );
}

export function getOnlineCommentBookTitle(args: {
  bookTitle?: string | null;
  bookId: number;
  bookVariantId?: number | null;
}) {
  const normalizedTitle = args.bookTitle?.trim();
  if (normalizedTitle) return normalizedTitle;
  if (args.bookId > 0) return `Kitob #${args.bookId}`;
  if ((args.bookVariantId ?? 0) > 0) return `Variant #${args.bookVariantId}`;
  return 'Kitob nomi topilmadi';
}
