import { useEffect, useState } from 'react';
import {
  fetchClientBalance,
  fetchClientById,
  fetchClientReconciliation,
  fetchWorkersOptions,
  updateClient,
  type ClientItem,
  type WorkerOption,
} from '../../../../services/clients.api';

type ToastLike = {
  error: (message: string) => void;
  success: (message: string) => void;
};

export function useClientDetailPage(params: {
  apiBase: string;
  clientId: number;
  toast: ToastLike;
}) {
  const { apiBase, clientId, toast } = params;

  const [loading, setLoading] = useState(true);
  const [client, setClient] = useState<ClientItem | null>(null);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [workers, setWorkers] = useState<WorkerOption[]>([]);
  const [selectedWorkerId, setSelectedWorkerId] = useState('');
  const [assigning, setAssigning] = useState(false);
  const [balance, setBalance] =
    useState<Awaited<ReturnType<typeof fetchClientBalance>>>(null);
  const [aktSverka, setAktSverka] =
    useState<Awaited<ReturnType<typeof fetchClientReconciliation>>>(null);

  const loadClient = async () => {
    if (!clientId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const [item, clientBalance, clientAkt] = await Promise.all([
      fetchClientById(apiBase, clientId),
      fetchClientBalance(apiBase, clientId),
      fetchClientReconciliation(apiBase, clientId, {}),
    ]);

    if (!item) toast.error('Xaridor topilmadi');
    setClient(item);
    setBalance(clientBalance);
    setAktSverka(clientAkt);
    setLoading(false);
  };

  useEffect(() => {
    void loadClient();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiBase, clientId]);

  const openAssignModal = async () => {
    const data = await fetchWorkersOptions();
    setWorkers(data);
    setSelectedWorkerId(client?.assignedUserId ? String(client.assignedUserId) : '');
    setAssignModalOpen(true);
  };

  const saveAssignedWorker = async () => {
    if (!client) return;

    if (!selectedWorkerId) {
      toast.error('Hodim tanlang');
      return;
    }

    setAssigning(true);
    const updated = await updateClient(apiBase, client.id, {
      assignedUserId: Number(selectedWorkerId),
    });
    setAssigning(false);

    if (!updated) {
      toast.error('Hodimni biriktirishda xatolik yuz berdi');
      return;
    }

    toast.success('Hodim biriktirildi');
    setAssignModalOpen(false);
    await loadClient();
  };

  return {
    aktSverka,
    assignModalOpen,
    assigning,
    balance,
    client,
    loading,
    selectedWorkerId,
    workers,
    loadClient,
    openAssignModal,
    saveAssignedWorker,
    setAssignModalOpen,
    setSelectedWorkerId,
  };
}
