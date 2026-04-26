import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from '@frontend-nx2/i18n';
import { useToast } from '@frontend-nx2/ui';
import {
  loadInventoryDetail,
  updateInventoryVariant,
  type InventoryDetail,
} from '../../services/inventory-data.api';
import { normalizeApiBaseUrl } from '../../create/services/inventory-add-book.api';

type DetailLocationState = {
  backTo?: string;
};

type LoadError = {
  type: 'network' | 'unknown';
  message: string;
};

function isNetworkErrorMessage(message: string) {
  const normalized = message.toLowerCase();
  return (
    normalized.includes('failed to fetch') ||
    normalized.includes('network') ||
    normalized.includes('load failed') ||
    normalized.includes('connection') ||
    normalized.includes('timeout')
  );
}

export function useInventoryDetailController() {
  const { t } = useTranslation();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams<{ id: string }>();
  const [isLoading, setIsLoading] = useState(true);
  const [item, setItem] = useState<InventoryDetail | null>(null);
  const [loadError, setLoadError] = useState<LoadError | null>(null);
  const [updatingToggle, setUpdatingToggle] = useState<
    'isNewBook' | 'hideFromWebApp' | 'isBestSeller' | null
  >(null);

  const reload = async (withLoading = false) => {
    if (withLoading) setIsLoading(true);
    setLoadError(null);
    const id = Number(params.id);
    if (!id) {
      setItem(null);
      setLoadError({ type: 'unknown', message: "Noto'g'ri identifikator" });
      setIsLoading(false);
      return;
    }
    try {
      const loaded = await loadInventoryDetail(id);
      if (!loaded) {
        setItem(null);
        setLoadError({
          type: 'unknown',
          message: t('common.error'),
        });
      } else {
        setItem(loaded);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : t('common.error');
      setItem(null);
      setLoadError({
        type: isNetworkErrorMessage(message) ? 'network' : 'unknown',
        message,
      });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    void reload(true);
  }, [params.id]);

  const mainWarehouseApiBase = normalizeApiBaseUrl();
  const mainWarehouseOrigin = mainWarehouseApiBase.replace(/\/api\/?$/, '');

  const imageCandidates = (url: string) => {
    if (!url) return [];
    if (url.startsWith('http://') || url.startsWith('https://')) return [url];
    const normalized = url.startsWith('/') ? url : `/${url}`;
    return [
      `${mainWarehouseApiBase}${normalized}`,
      `${mainWarehouseOrigin}${normalized}`,
      normalized,
    ];
  };

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const target = event.currentTarget;
    const fallbacks = JSON.parse(target.dataset.fallbacks || '[]') as string[];
    const next = fallbacks.shift();
    if (!next) return;
    target.dataset.fallbacks = JSON.stringify(fallbacks);
    target.src = next;
  };

  const state = location.state as DetailLocationState | null;
  const fallbackListPath =
    item?.itemType === 'product' || location.pathname.includes('/tovarlar/')
      ? '/main-warehouse/products'
      : '/main-warehouse/inventory';

  const goBack = () => {
    if (state?.backTo) {
      navigate(state.backTo);
      return;
    }
    navigate(fallbackListPath);
  };

  const toggleFlag = async (
    field: 'isNewBook' | 'hideFromWebApp' | 'isBestSeller',
    checked: boolean,
  ) => {
    if (!item) return;
    const previous = item;
    setUpdatingToggle(field);
    setItem({ ...item, [field]: checked });
    const ok = await updateInventoryVariant(item.id, { [field]: checked });
    setUpdatingToggle(null);
    if (!ok) {
      setItem(previous);
      toast.error("Saqlab bo'lmadi");
      return;
    }
    toast.success('Saqlandi');
  };

  return {
    t,
    navigate,
    goBack,
    isLoading,
    loadError,
    item,
    updatingToggle,
    toggleFlag,
    imageCandidates,
    handleImageError,
    retryLoad: () => void reload(true),
  };
}
