import {
  DeleteIcon,
  EditIcon,
  FilterSelect,
  Form,
  IconOutlineButton,
  Input,
  ModalLayout,
  PhoneInput,
  SearchSelectInput,
  Typography,
  useToast,
} from '@frontend-nx2/ui';
import { useEffect, useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { buildGatewayApiUrl, buildPosApiUrl } from '../services';
import type { PartyOption, PartyType, SearchStatus } from '../types';

type Props = {
  isOpen: boolean;
  partyTab: PartyType;
  partyQuery: string;
  partyStatus: SearchStatus;
  isPartySearchPending: boolean;
  partyOptions: PartyOption[];
  selectedParty: PartyOption | null;
  onClose: () => void;
  setPartyTab: (value: PartyType) => void;
  setPartyQuery: (value: string) => void;
  setSelectedParty: (value: PartyOption | null) => void;
};

type PartySearchFormValues = {
  partyQuery: string;
};

type ClientCreateFormValues = {
  telephone: string;
  telephone2: string;
};

type WorkerOption = {
  id: number;
  label: string;
};

type AnyRecord = Record<string, unknown>;

function extractRows<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (!payload || typeof payload !== 'object') return [];
  const obj = payload as AnyRecord;
  if (Array.isArray(obj.data)) return obj.data as T[];
  if (obj.data && typeof obj.data === 'object') {
    const dataObj = obj.data as AnyRecord;
    if (Array.isArray(dataObj.items)) return dataObj.items as T[];
    if (Array.isArray(dataObj.results)) return dataObj.results as T[];
  }
  if (Array.isArray(obj.items)) return obj.items as T[];
  if (Array.isArray(obj.results)) return obj.results as T[];
  return [];
}

async function parseBody(response: Response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

function extractLocalDigits(value: string): string {
  const digits = String(value ?? '').replace(/\D/g, '');
  return digits.startsWith('998') ? digits.slice(3) : digits;
}

function formatUzPhone(value: string): string {
  const local = extractLocalDigits(value).slice(0, 9);
  return local ? `998${local}` : '';
}

function readErrorMessage(payload: unknown, fallback: string) {
  const obj = (payload && typeof payload === 'object' ? (payload as AnyRecord) : null) ?? null;
  if (!obj) return fallback;
  return String(
    obj.message ??
      obj.error ??
      obj.detail ??
      (obj.data && typeof obj.data === 'object' ? (obj.data as AnyRecord).message : '') ??
      fallback,
  ).trim() || fallback;
}

function findNestedRecord(payload: unknown): AnyRecord {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return {};
  const obj = payload as AnyRecord;
  const directData = obj.data;
  if (directData && typeof directData === 'object' && !Array.isArray(directData)) {
    const nested = directData as AnyRecord;
    if (nested.data && typeof nested.data === 'object' && !Array.isArray(nested.data)) {
      return nested.data as AnyRecord;
    }
    return nested;
  }
  return obj;
}

function readCreatedClient(payload: unknown): { id: number; name: string; phone: string | null } | null {
  const row = findNestedRecord(payload);
  const idRaw = row.id ?? row.clientId ?? row.client_id ?? 0;
  const id = Number(idRaw);
  if (!Number.isInteger(id) || id <= 0) return null;
  const firstName = String(row.name ?? '').trim();
  const lastName = String(row.surname ?? row.lastName ?? row.lastname ?? '').trim();
  const combined = `${firstName} ${lastName}`.trim();
  const name = combined || firstName || `#${id}`;
  const phoneRaw = row.telephone ?? row.phone ?? row.phoneNumber ?? null;
  const phone = phoneRaw == null ? null : String(phoneRaw).trim() || null;
  return { id, name, phone };
}

function formatPartyMoney(value: number | undefined, currency: 'UZS' | 'USD') {
  const numeric = Number(value ?? 0);
  if (!Number.isFinite(numeric) || numeric === 0) return '0';
  return numeric.toLocaleString('uz-UZ', {
    minimumFractionDigits: currency === 'USD' ? 2 : 0,
    maximumFractionDigits: currency === 'USD' ? 2 : 0,
  });
}

export function SalesWindowPartyModal({
  isOpen,
  partyTab,
  partyQuery,
  partyStatus,
  isPartySearchPending,
  partyOptions,
  selectedParty,
  onClose,
  setPartyTab,
  setPartyQuery,
  setSelectedParty,
}: Props) {
  const toast = useToast();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [workers, setWorkers] = useState<WorkerOption[]>([]);
  const [workersLoading, setWorkersLoading] = useState(false);
  const [creatingClient, setCreatingClient] = useState(false);
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [address, setAddress] = useState('');
  const [assignedUserId, setAssignedUserId] = useState('');

  const searchMethods = useForm<PartySearchFormValues>({
    defaultValues: { partyQuery },
  });
  const createMethods = useForm<ClientCreateFormValues>({
    defaultValues: { telephone: '998', telephone2: '998' },
  });

  const watchedQuery = searchMethods.watch('partyQuery');

  useEffect(() => {
    if (!isOpen) return;
    if (searchMethods.getValues('partyQuery') !== partyQuery) {
      searchMethods.setValue('partyQuery', partyQuery, { shouldDirty: false });
    }
  }, [isOpen, partyQuery, searchMethods]);

  useEffect(() => {
    if (!isOpen) return;
    if (watchedQuery !== partyQuery) {
      setPartyQuery(watchedQuery ?? '');
    }
  }, [isOpen, partyQuery, setPartyQuery, watchedQuery]);

  useEffect(() => {
    if (!isCreateOpen) return;
    let cancelled = false;
    setWorkersLoading(true);
    void (async () => {
      const requestInit: RequestInit = { method: 'GET', credentials: 'include' };
      try {
        const primary = await fetch(buildPosApiUrl('/users?page=1&take=100'), requestInit);
        const response = primary.ok
          ? primary
          : await fetch(buildGatewayApiUrl('/users?page=1&take=100'), requestInit);
        const payload = await parseBody(response);
        if (cancelled) return;
        if (!response.ok) {
          setWorkers([]);
          return;
        }
        const rows = extractRows<AnyRecord>(payload);
        const mapped = rows
          .map((row) => {
            const id = Number(row.id);
            if (!Number.isInteger(id) || id <= 0) return null;
            const fullName = String(
              row.fullName ??
                row.name ??
                row.displayName ??
                `${String(row.firstName ?? row.firstname ?? '').trim()} ${String(
                  row.lastName ?? row.lastname ?? row.surname ?? '',
                ).trim()}`.trim(),
            )
              .replace(/\s+/g, ' ')
              .trim();
            const username = String(row.username ?? '').trim();
            const label = fullName || username || `#${id}`;
            return { id, label } satisfies WorkerOption;
          })
          .filter((item): item is WorkerOption => Boolean(item));
        setWorkers(mapped);
      } catch {
        if (!cancelled) setWorkers([]);
      } finally {
        if (!cancelled) setWorkersLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isCreateOpen]);

  const workerOptions = useMemo(
    () => [
      { value: '', label: workersLoading ? 'Yuklanmoqda...' : 'Hodim tanlang (ixtiyoriy)' },
      ...workers.map((worker) => ({ value: String(worker.id), label: worker.label })),
    ],
    [workers, workersLoading],
  );

  const resetCreateForm = () => {
    setName('');
    setSurname('');
    setAddress('');
    setAssignedUserId('');
    createMethods.reset({ telephone: '998', telephone2: '998' });
  };

  const openCreateModal = () => {
    resetCreateForm();
    setIsCreateOpen(true);
  };

  const submitCreateClient = async (values: ClientCreateFormValues) => {
    if (creatingClient) return;

    if (!name.trim()) {
      toast.error("Ism maydoni majburiy");
      return;
    }
    if (!surname.trim()) {
      toast.error("Familiya maydoni majburiy");
      return;
    }
    if (!address.trim()) {
      toast.error("Manzil maydoni majburiy");
      return;
    }

    const phoneDigits = extractLocalDigits(values.telephone);
    if (phoneDigits.length !== 9) {
      toast.error("Telefon raqam noto'g'ri kiritilgan");
      return;
    }
    const phone2Digits = extractLocalDigits(values.telephone2);
    if (phone2Digits.length > 0 && phone2Digits.length !== 9) {
      toast.error("Qo'shimcha telefon raqam noto'g'ri kiritilgan");
      return;
    }

    const payload = {
      name: name.trim(),
      surname: surname.trim(),
      telephone: formatUzPhone(values.telephone),
      telephone2: phone2Digits.length === 9 ? formatUzPhone(values.telephone2) : undefined,
      address: address.trim(),
      assignedUserId: assignedUserId ? Number(assignedUserId) : undefined,
    };

    setCreatingClient(true);
    try {
      const requestInit: RequestInit = {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      };

      let response = await fetch(buildPosApiUrl('/clients'), requestInit);
      let body = await parseBody(response);
      if (!response.ok && response.status === 404) {
        response = await fetch(buildGatewayApiUrl('/clients'), requestInit);
        body = await parseBody(response);
      }

      if (!response.ok) {
        toast.error(readErrorMessage(body, 'Xaridorni saqlashda xatolik yuz berdi'));
        return;
      }

      const created = readCreatedClient(body);
      if (!created) {
        toast.error('Xaridor yaratildi, lekin qayta yuklash talab qilinadi.');
        return;
      }
      const fallbackName = `${payload.name} ${payload.surname}`.trim() || payload.name;
      const nextName = created.name || fallbackName;
      const nextPhone = created.phone ?? payload.telephone ?? null;

      setSelectedParty({
        id: created.id,
        type: 'customer',
        name: nextName,
        phone: nextPhone,
      });
      setPartyTab('customer');
      setPartyQuery(nextName);
      setIsCreateOpen(false);
      onClose();
      toast.success('Xaridor yaratildi');
    } catch {
      toast.error('Xaridorni saqlashda xatolik yuz berdi');
    } finally {
      setCreatingClient(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <ModalLayout
        isOpen={isOpen}
        onClose={onClose}
        title="Savdo uchun xaridor tanlash"
        width="1400px"
      >
        <div
          className="pos-party-modal flex h-[80vh] min-h-[680px] w-full max-w-none flex-col overflow-hidden px-2"
          style={{
            width: '100%',
            maxWidth: 'none',
            height: '80vh',
            minHeight: '680px',
            maxHeight: '80vh',
          }}
        >
          <div className="mb-2 flex items-center gap-2">
            <div
              className="pos-modal-mode pos-party-tab-grid flex-1"
              style={{ marginBottom: 0, height: '40px', padding: 0 }}
            >
              <button
                type="button"
                className={`pos-mode-btn ${partyTab === 'customer' ? 'is-active' : ''}`}
                style={{ height: 'calc(100% - 8px)', margin: '4px' }}
                onClick={() => setPartyTab('customer')}
              >
                Xaridor
              </button>
              <button
                type="button"
                className={`pos-mode-btn ${partyTab === 'supplier' ? 'is-active' : ''}`}
                style={{ height: 'calc(100% - 8px)', margin: '4px' }}
                onClick={() => setPartyTab('supplier')}
              >
                Taminotchi
              </button>
            </div>
            <button
              type="button"
              className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border text-lg font-semibold"
              style={{
                borderColor: 'var(--color-slate-border)',
                color: 'var(--color-title)',
                backgroundColor: 'var(--color-panel)',
              }}
              aria-label="create-new-customer"
              onClick={openCreateModal}
            >
              +
            </button>
          </div>

          <FormProvider {...searchMethods}>
            <Input
              name="partyQuery"
              type="text"
              label="Xaridor qidirish"
              placeholder={
                partyTab === 'supplier'
                  ? 'Yetkazib beruvchini qidiring...'
                  : 'Xaridorni qidiring...'
              }
              className="mb-2"
            />
          </FormProvider>

          <div
            className="mt-3 min-h-0 flex-1 overflow-auto rounded-lg border"
            style={{ borderColor: 'var(--color-slate-border)' }}
          >
            <table className="w-full text-sm">
              <thead style={{ backgroundColor: 'var(--color-background)' }}>
                <tr>
                  {['Ismi', 'Telefon', "So'm balans", 'Dollar balans'].map((header) => (
                    <th
                      key={header}
                      className={`border-b px-3 py-2 text-xs font-semibold ${
                        header.includes('balans') ? 'text-right' : 'text-left'
                      }`}
                      style={{
                        borderColor: 'var(--color-slate-border)',
                        color: 'var(--color-muted)',
                      }}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {partyOptions.length > 0 ? (
                  <>
                    {partyOptions.map((item) => {
                      const isSelected =
                        selectedParty?.id === item.id && selectedParty?.type === item.type;
                      return (
                        <tr
                          key={`${item.type}-${item.id}`}
                          className={`cursor-pointer transition-colors hover:bg-black/10 ${isSelected ? 'bg-black/10' : ''}`}
                          onClick={() => {
                            setSelectedParty(item);
                            onClose();
                          }}
                        >
                          <PartyDataCell tone="title">{item.name}</PartyDataCell>
                          <PartyDataCell>{item.phone ?? '-'}</PartyDataCell>
                          <PartyDataCell align="right">
                            {formatPartyMoney(item.balanceUzs, 'UZS')}
                          </PartyDataCell>
                          <PartyDataCell align="right">
                            {formatPartyMoney(item.balanceUsd, 'USD')}
                          </PartyDataCell>
                        </tr>
                      );
                    })}
                    {isPartySearchPending || partyStatus === 'loading' ? (
                      <PartyStateRow label="Yuklanmoqda..." />
                    ) : null}
                  </>
                ) : isPartySearchPending || partyStatus === 'loading' ? (
                  <PartyStateRow label="Yuklanmoqda..." />
                ) : partyStatus === 'error' ? (
                  <PartyStateRow label="Qidiruvda xato. Qayta urinib ko&apos;ring." />
                ) : partyOptions.length === 0 ? (
                  <PartyStateRow
                    label={partyTab === 'supplier' ? 'Yetkazib beruvchi topilmadi' : 'Xaridor topilmadi'}
                  />
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      </ModalLayout>

      <ModalLayout
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Yangi xaridor qo'shish"
        width="900px"
        footer={
          <>
            <IconOutlineButton
              label="Bekor qilish"
              size="sm"
              type="button"
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={() => setIsCreateOpen(false)}
              disabled={creatingClient}
            />
            <IconOutlineButton
              label={creatingClient ? 'Saqlanmoqda...' : 'Saqlash'}
              size="sm"
              type="button"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              onClick={() => {
                void createMethods.handleSubmit(submitCreateClient)();
              }}
              disabled={creatingClient}
            />
          </>
        }
      >
        <Form
          methods={createMethods}
          onSubmit={submitCreateClient}
          className="space-y-4 px-2 min-h-[500px]"
          noValidate
        >
          <div className="grid gap-4 md:grid-cols-2">
            <SearchSelectInput
              name="name"
              required
              label="Ism"
              value={name}
              onChange={setName}
            />
            <SearchSelectInput
              name="surname"
              required
              label="Familiya"
              value={surname}
              onChange={setSurname}
            />
            <PhoneInput name="telephone" required label="Telefon raqam" />
            <PhoneInput name="telephone2" label="Qo'shimcha telefon raqam" />
            <SearchSelectInput
              name="address"
              required
              label="Manzil"
              value={address}
              onChange={setAddress}
              className="md:col-span-2"
            />
            <FilterSelect
              value={assignedUserId}
              onChange={setAssignedUserId}
              label="Biriktirilgan hodim"
              options={workerOptions}
              className="md:col-span-2"
            />
          </div>
        </Form>
      </ModalLayout>
    </>
  );
}

function PartyStateRow({ label }: { label: string }) {
  return (
    <tr>
      <td
        colSpan={4}
        className="border-b px-3 py-3"
        style={{ borderColor: 'var(--color-slate-border)' }}
      >
        <Typography variant="caption" tone="muted">
          {label}
        </Typography>
      </td>
    </tr>
  );
}

function PartyDataCell({
  children,
  tone = 'muted',
  align = 'left',
}: {
  children: string | number;
  tone?: 'title' | 'muted';
  align?: 'left' | 'right';
}) {
  return (
    <td
      className={`border-b px-3 py-2 align-top ${align === 'right' ? 'text-right' : ''}`}
      style={{
        borderColor: 'var(--color-slate-border)',
        color: tone === 'title' ? 'var(--color-title)' : 'var(--color-muted)',
      }}
    >
      <Typography variant={tone === 'title' ? 'label' : 'caption'} tone={tone}>
        {children}
      </Typography>
    </td>
  );
}
