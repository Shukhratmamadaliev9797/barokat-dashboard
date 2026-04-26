import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import type { SupplierDetailController } from '../types';
import { SupplierDetailInfoCard } from './supplier-detail-info-card';

type Props = {
  controller: SupplierDetailController;
};

export function SupplierDetailMainInfo({ controller }: Props) {
  const { t } = useTranslation();
  return (
    <SectionContainer label={t('app.suppliers.mainInfoTitle')} labelTone="title">
      <div className="space-y-4">
        <ContainerCard
          className="rounded-xl p-4"
          style={{
            borderColor: 'var(--color-slate-border)',
            backgroundColor: 'var(--color-panel)',
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                {t('app.suppliers.form.name')}
              </Typography>
              <Typography variant="label" tone="title" className="mt-1">
                {controller.supplierName || '-'}
              </Typography>
            </div>
          </div>
        </ContainerCard>

        <div className="grid gap-3 md:grid-cols-2">
          <SupplierDetailInfoCard label={t('app.suppliers.form.telephone')} value={controller.telephone} />
          <SupplierDetailInfoCard label={t('app.suppliers.form.telephone2')} value={controller.telephone2} />
          <SupplierDetailInfoCard label={t('app.suppliers.form.term')} value={controller.term} />
          <SupplierDetailInfoCard label={t('app.suppliers.form.address')} value={controller.address} />
        </div>
      </div>
    </SectionContainer>
  );
}
