import { Checkbox, ContainerCard, Typography } from '@frontend-nx2/ui';
import type { InventoryDetail } from '../../services/inventory-data.api';

type InventoryDetailColumnsProps = {
  item: InventoryDetail;
  updatingToggle: 'isNewBook' | 'hideFromWebApp' | 'isBestSeller' | null;
  onToggleFlag: (
    field: 'isNewBook' | 'hideFromWebApp' | 'isBestSeller',
    checked: boolean,
  ) => void | Promise<void>;
};

export function InventoryDetailColumns({
  item,
  updatingToggle,
  onToggleFlag,
}: InventoryDetailColumnsProps) {
  const isProduct = item.itemType === 'product';
  const publisherLabel = isProduct ? 'Ishlab chiqarilgan joy' : 'Nashriyot';
  const barcodeTypeLabel =
    item.barcodeType === 'no_barcode'
      ? "Shtrixkod yo'q"
      : item.barcodeType === 'book_barcode'
        ? 'Kitob shtrixkod'
        : item.barcodeType || '-';
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      <ContainerCard>
        <Typography variant="caption" tone="muted">
          {isProduct ? 'Yangi tovar' : 'Yangi kitob'}
        </Typography>
        <div className="flex items-center gap-2">
          <Checkbox
            checked={Boolean(item.isNewBook)}
            disabled={updatingToggle !== null}
            onChange={(checked) => onToggleFlag('isNewBook', checked)}
          />
          <Typography as="span" variant="caption" tone="title">
            Faol
          </Typography>
        </div>
      </ContainerCard>
      <ContainerCard>
        <Typography variant="caption" tone="muted">
          Website, ilova dan o&apos;chirish
        </Typography>
        <div className="flex items-center gap-2">
          <Checkbox
            checked={Boolean(item.hideFromWebApp)}
            disabled={updatingToggle !== null}
            onChange={(checked) => onToggleFlag('hideFromWebApp', checked)}
          />
          <Typography as="span" variant="caption" tone="title">
            Faol
          </Typography>
        </div>
      </ContainerCard>
      <ContainerCard>
        <Typography variant="caption" tone="muted">
          Ko&apos;p sotilgan
        </Typography>
        <div className="flex items-center gap-2">
          <Checkbox
            checked={Boolean(item.isBestSeller)}
            disabled={updatingToggle !== null}
            onChange={(checked) => onToggleFlag('isBestSeller', checked)}
          />
          <Typography as="span" variant="caption" tone="title">
            Faol
          </Typography>
        </div>
      </ContainerCard>
      <ContainerCard>
        <Typography variant="caption" tone="muted">
          Code
        </Typography>
        <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
          {item.code || '-'}
        </Typography>
      </ContainerCard>
      {!isProduct ? (
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Muqova
          </Typography>
          <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
            {item.coverType || '-'}
          </Typography>
        </ContainerCard>
      ) : null}
      {!isProduct ? (
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Format
          </Typography>
          <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
            {item.format || '-'}
          </Typography>
        </ContainerCard>
      ) : null}
      {!isProduct ? (
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Betlar soni
          </Typography>
          <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
            {item.pageCount || '-'}
          </Typography>
        </ContainerCard>
      ) : null}
      <ContainerCard>
        <Typography variant="caption" tone="muted">
          Shtrixkod
        </Typography>
        <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
          {item.barcode || '-'}
        </Typography>
      </ContainerCard>
      {!isProduct ? (
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Muallif
          </Typography>
          <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
            {item.author || '-'}
          </Typography>
        </ContainerCard>
      ) : null}
      {!isProduct ? (
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Kitob yozilgan til
          </Typography>
          <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
            {item.writtenLanguage || '-'}
          </Typography>
        </ContainerCard>
      ) : null}
      <ContainerCard>
        <Typography variant="caption" tone="muted">
          Asosiy kategoriya
        </Typography>
        <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
          {item.mainCategory || '-'}
        </Typography>
      </ContainerCard>
      <ContainerCard>
        <Typography variant="caption" tone="muted">
          Shtrixkod turi
        </Typography>
        <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
          {barcodeTypeLabel}
        </Typography>
      </ContainerCard>
      <ContainerCard>
        <Typography variant="caption" tone="muted">
          {publisherLabel}
        </Typography>
        <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
          {item.publisher || '-'}
        </Typography>
      </ContainerCard>
      {!isProduct ? (
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Kitob content tili
          </Typography>
          <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
            {item.contentLanguage || '-'}
          </Typography>
        </ContainerCard>
      ) : null}
      <ContainerCard>
        <Typography variant="caption" tone="muted">
          {isProduct ? 'Belgisi' : 'Sub kategoriya'}
        </Typography>
        <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
          {isProduct ? item.marking || '-' : item.subCategory || '-'}
        </Typography>
      </ContainerCard>
    </div>
  );
}
