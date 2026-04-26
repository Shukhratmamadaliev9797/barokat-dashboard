import { useEffect, type MutableRefObject } from 'react';

type Params = {
  locationSearch: string;
  navigate: (to: string, options: { replace: boolean }) => void;
  processedReturnSaleQueryRef: MutableRefObject<number | null>;
  handleReturnSale: (saleId: number) => Promise<void>;
};

export function useSalesWindowReturnQueryEffect({
  locationSearch,
  navigate,
  processedReturnSaleQueryRef,
  handleReturnSale,
}: Params) {
  useEffect(() => {
    const params = new URLSearchParams(locationSearch);
    const returnSaleId = Number(params.get('returnSaleId') ?? 0);
    if (!Number.isInteger(returnSaleId) || returnSaleId <= 0) {
      processedReturnSaleQueryRef.current = null;
      return;
    }
    if (processedReturnSaleQueryRef.current === returnSaleId) return;
    processedReturnSaleQueryRef.current = returnSaleId;
    void (async () => {
      await handleReturnSale(returnSaleId);
      navigate('/branch/pos/sales-window', { replace: true });
    })();
  }, [locationSearch, navigate, processedReturnSaleQueryRef, handleReturnSale]);
}
