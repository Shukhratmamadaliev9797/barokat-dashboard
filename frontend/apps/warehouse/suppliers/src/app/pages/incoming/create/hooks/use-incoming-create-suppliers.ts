import { useEffect, useMemo, useState } from 'react';
import { useToast } from '@frontend-nx2/ui';
import {
  fetchSuppliers,
  normalizeApiBaseUrl,
} from '../../services/incoming.api';
import { Te, Ve, XtUser } from '../utils';
import type { SupplierDraft, SupplierListItem } from '../types/incoming-create.types';

export function useIncomingCreateSuppliers() {
  const toast = useToast();
  const [suppliers, setSuppliers] = useState<SupplierListItem[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [supplierName, setSupplierName] = useState('');
  const [supplierId, setSupplierId] = useState<number | undefined>();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<'name' | 'phone'>('name');

  const [createOpen, setCreateOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [createErrors, setCreateErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState<SupplierDraft>({
    name: '',
    telephone: '+998',
    telephone2: '+998',
    address: '',
    term: '',
  });

  useEffect(() => {
    let isCancelled = false;
    void (async () => {
      setStatus('loading');
      try {
        const apiBase = normalizeApiBaseUrl();
        const rows = await fetchSuppliers(apiBase);
        if (isCancelled) return;
        setSuppliers(
          rows.map((row) => ({
            id: Number(row.id),
            name: String(row.name ?? ''),
            phone: row.telephone ?? '',
            address: row.address ?? '',
          })),
        );
        setStatus('success');
      } catch {
        if (isCancelled) return;
        setStatus('error');
        toast.error("Ta'minotchilar ro'yxatini yuklab bo'lmadi");
      }
    })();
    return () => {
      isCancelled = true;
    };
  }, []);

  const filteredSuppliers = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) return suppliers;
    return suppliers.filter((item) =>
      searchMode === 'phone'
        ? String(item.phone ?? '').toLowerCase().includes(normalized)
        : String(item.name ?? '').toLowerCase().includes(normalized),
    );
  }, [searchMode, searchQuery, suppliers]);

  const createSupplier = async () => {
    if (isCreating) return false;
    const name = draft.name.trim();
    const phone = Ve(draft.telephone);
    const phone2 = Ve(draft.telephone2);
    const errors: Record<string, string> = {};

    if (!name) errors.name = 'Nomi majburiy';
    if (!draft.address.trim()) errors.address = 'Manzil majburiy';
    if (phone === undefined) errors.telephone = 'Telefon raqami majburiy';
    if (phone === null) errors.telephone = 'Telefon formati: +998 94 171 14 38';
    if (phone2 === null) errors.telephone2 = "Qo'shimcha telefon formati: +998 94 171 14 38";

    if (Object.keys(errors).length > 0) {
      setCreateErrors(errors);
      toast.error(errors.telephone || errors.name || errors.address || "Majburiy maydonlarni to'ldiring");
      return false;
    }

    setIsCreating(true);
    try {
      const response = await fetch(`${normalizeApiBaseUrl()}/suppliers`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          telephone: phone,
          telephone2: phone2 ?? undefined,
          address: draft.address.trim(),
          term: draft.term || undefined,
        }),
      });
      if (!response.ok) {
        toast.error(await XtUser(response, "Ta'minotchini qo'shishda xatolik yuz berdi"));
        return false;
      }
      const payload = await response.json().catch(() => null);
      const id = Number(payload?.id ?? payload?.data?.id ?? 0);
      const createdName = String(payload?.name ?? payload?.data?.name ?? name).trim();
      if (id && createdName) {
        setSuppliers((prev) =>
          prev.some((item) => item.id === id)
            ? prev
            : [...prev, { id, name: createdName, phone: phone ?? '', address: draft.address.trim() }],
        );
        setSupplierId(id);
        setSupplierName(createdName);
      }
      toast.success("Ta'minotchi muvaffaqiyatli qo'shildi");
      setCreateOpen(false);
      setCreateErrors({});
      setDraft({ name: '', telephone: '+998', telephone2: '+998', address: '', term: '' });
      return true;
    } catch {
      toast.error("Ta'minotchini qo'shishda xatolik yuz berdi");
      return false;
    } finally {
      setIsCreating(false);
    }
  };

  return {
    suppliers,
    status,
    supplierName,
    supplierId,
    setSupplierName,
    setSupplierId,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    searchMode,
    setSearchMode,
    filteredSuppliers,
    createOpen,
    setCreateOpen,
    isCreating,
    createErrors,
    setCreateErrors,
    draft,
    setDraft,
    createSupplier,
    formatPhoneDraft: Te,
  };
}
