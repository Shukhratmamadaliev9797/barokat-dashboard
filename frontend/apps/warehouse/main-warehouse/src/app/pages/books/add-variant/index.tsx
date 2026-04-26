import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { InventoryAddBookPage } from '../create';

export function InventoryAddVariantPage() {
  const { id } = useParams();
  const sourceVariantId = useMemo(() => {
    const numericId = Number(id);
    return Number.isInteger(numericId) && numericId > 0 ? numericId : null;
  }, [id]);

  return <InventoryAddBookPage variantMode sourceVariantId={sourceVariantId} />;
}

