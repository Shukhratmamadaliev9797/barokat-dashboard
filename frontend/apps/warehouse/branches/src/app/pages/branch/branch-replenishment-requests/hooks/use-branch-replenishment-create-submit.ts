import { FormEvent, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import type {
  DraftLine,
  ReplenishmentRequestResponse,
} from '../types/branch-replenishment-requests.types';
import { gatewayApiBase, readJson, toArray, toObject } from '../utils';

type Params = {
  primaryBranchId: number | null;
  draftLines: DraftLine[];
  setRequests: Dispatch<SetStateAction<ReplenishmentRequestResponse[]>>;
  onResetCreateForm: () => void;
  clearFormError: () => void;
  setFormError: (value: string) => void;
};

export function useBranchReplenishmentCreateSubmit({
  primaryBranchId,
  draftLines,
  setRequests,
  onResetCreateForm,
  clearFormError,
  setFormError,
}: Params) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const sourceWarehouseId = 1;

  const openCreate = () => {
    setIsCreateOpen(true);
    clearFormError();
  };

  const closeCreate = () => {
    setIsCreateOpen(false);
    onResetCreateForm();
    clearFormError();
  };

  const toggleCreate = () => {
    if (isCreateOpen) {
      closeCreate();
      return;
    }
    openCreate();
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
    clearFormError();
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
    setIsCreateOpen(false);
    onResetCreateForm();
  };

  return {
    closeCreate,
    isCreateOpen,
    openCreate,
    setIsCreateOpen,
    submitting,
    submitRequest,
    toggleCreate,
  };
}
