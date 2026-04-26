import { IconOutlineButton, PageHeader } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import type {
  SupplierPaymentsDirection,
  SupplierPaymentsTextKeyPrefix,
} from '../types';

type Props = {
  textKeyPrefix: SupplierPaymentsTextKeyPrefix;
  transactionDirection: SupplierPaymentsDirection;
  onOpenSuppliers: () => void;
  onOpenCurrent: () => void;
  onCreate: () => void;
};

export function SupplierPaymentsPageHeader({
  textKeyPrefix,
  transactionDirection,
  onOpenSuppliers,
  onOpenCurrent,
  onCreate,
}: Props) {
  const { t } = useTranslation();

  return (
    <PageHeader
      title={t(`${textKeyPrefix}.title`)}
      description={
        transactionDirection === 'DEBIT'
          ? "Ta'minotchidan kelgan to'lovlar ro'yxati va tarixi."
          : "Ta'minotchiga qilingan to'lovlar ro'yxati va tarixi."
      }
      icon={
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="M12 1v22M17 5H9a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8H6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      breadcrumbItems={[
        { label: "Ta'minotchilar", onClick: onOpenSuppliers },
        {
          label:
            transactionDirection === 'DEBIT'
              ? "Ta'minotchidan to'lovlar"
              : "Ta'minotchiga to'lovlar",
          onClick: onOpenCurrent,
        },
      ]}
      action={
        <IconOutlineButton
          label={t(`${textKeyPrefix}.add`).replace(/^\+\s*/, '')}
          size="sm"
          icon={<PaymentIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={onCreate}
        />
      }
    />
  );
}

function PaymentIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" />
      <path d="M2.5 10h19" />
      <circle cx="17.5" cy="14.5" r="1.5" />
    </svg>
  );
}
