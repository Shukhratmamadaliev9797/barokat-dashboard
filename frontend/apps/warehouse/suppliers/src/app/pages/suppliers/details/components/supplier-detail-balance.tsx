import { SectionContainer } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import { SupplierBalancePanel } from '../../components/supplier-balance-panel';
import type { SupplierDetailController } from '../types';

type Props = {
  controller: SupplierDetailController;
};

export function SupplierDetailBalance({ controller }: Props) {
  const { t } = useTranslation();
  return (
    <SectionContainer label={t('app.suppliers.balanceTitle')} labelTone="title">
      <SupplierBalancePanel
        title={t('app.suppliers.balanceTitle')}
        subtitle={t('app.suppliers.balanceSubtitle')}
        emptyText={t('app.suppliers.balanceEmpty')}
        balance={controller.balance}
        aktSverka={controller.aktSverka}
        showHeader={false}
        wrapInCard={false}
      />
    </SectionContainer>
  );
}
