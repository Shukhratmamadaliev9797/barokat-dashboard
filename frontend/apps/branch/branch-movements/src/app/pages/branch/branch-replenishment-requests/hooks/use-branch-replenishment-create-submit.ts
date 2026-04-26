import { FormEvent, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { DraftLine, ReplenishmentRequestResponse } from '../types';
import { gatewayApiBase, readJson, toArray, toObject } from '../utils';

type Params = {
  sourceWarehouseId: number;
  primaryBranchId: number | null;
  draftLines: DraftLine[];
  setRequests: (updater: ReplenishmentRequestResponse[] | ((prev: ReplenishmentRequestResponse[]) => ReplenishmentRequestResponse[])) => void;
  onResetCreateForm: () => void;
  setFormError: (value: string) => void;
};

export function useBranchReplenishmentCreateSubmit({
  sourceWarehouseId,
  primaryBranchId,
  draftLines,
  setRequests,
  onResetCreateForm,
  setFormError,
}: Params) {
  const navigate = useNavigate();
  const location = useLocation();
  const [submitting, setSubmitting] = useState(false);
  const isCreateOpen = location.pathname.endsWith('/new');

  const closeCreate = () => {
    navigate('/branch/requests');
    onResetCreateForm();
  };

  const toggleCreate = () => {
    if (isCreateOpen) {
      closeCreate();
      return;
    }
    navigate('/branch/requests/new');
    setFormError('');
  };

  const submitRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!primaryBranchId) {
      setFormError('Filial biriktirilmagan user buyurtma yubora olmaydi');
      return;
    }
    if (draftLines.length === 0) {
      setFormError("Kamida bitta mahsulot qatori qo'shing");
      return;
    }
    setSubmitting(true);
    setFormError('');

    const createResponse = await fetch(`${gatewayApiBase()}/branch/replenishment-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        sourceWarehouseId,
        lines: draftLines.map((line) => ({
          bookVariantId: line.bookVariantId,
          requestedQuantity: line.requestedQuantity,
          transferUnitPrice: line.unitPrice,
          branchSaleUnitPrice: line.branchSaleUnitPrice,
        })),
      }),
    });
    if (!createResponse.ok) {
      setSubmitting(false);
      setFormError("Buyurtma yaratib bo'lmadi");
      return;
    }

    const createdPayload = await readJson(createResponse);
    const created = toObject<ReplenishmentRequestResponse>(createdPayload);
    const createdId = Number(created?.id);
    if (!Number.isInteger(createdId) || createdId <= 0) {
      setSubmitting(false);
      setFormError('Yaratilgan buyurtma ID topilmadi');
      return;
    }

    const refreshed = await fetch(`${gatewayApiBase()}/branch/replenishment-requests`, {
      credentials: 'include',
    });
    if (refreshed.ok) {
      const refreshedPayload = await readJson(refreshed);
      setRequests(toArray<ReplenishmentRequestResponse>(refreshedPayload));
    }

    setSubmitting(false);
    navigate('/branch/requests');
    onResetCreateForm();
  };

  return {
    closeCreate,
    isCreateOpen,
    submitting,
    submitRequest,
    toggleCreate,
  };
}
