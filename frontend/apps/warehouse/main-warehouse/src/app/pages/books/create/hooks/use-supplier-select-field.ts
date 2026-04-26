import { useEffect, useRef, useState } from 'react';
import {
  createSupplierOption,
  fetchSuppliers,
  normalizeApiBaseUrl,
  type SupplierOption,
} from '../services/inventory-add-book.api';

type Params = {
  supplierId?: number;
  setSupplierId: (value: number | undefined) => void;
};

export function useSupplierSelectField({ supplierId, setSupplierId }: Params) {
  const apiBase = normalizeApiBaseUrl();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [suppliers, setSuppliers] = useState<SupplierOption[]>([]);
  const [showOptions, setShowOptions] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [newName, setNewName] = useState('');
  const [newTelephone, setNewTelephone] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const selectedSupplier = suppliers.find((item) => item.id === supplierId);

  useEffect(() => {
    const controller = new AbortController();
    const loadSuppliers = async () => {
      try {
        if (controller.signal.aborted) return;
        const items = await fetchSuppliers(apiBase);
        setSuppliers(items);
      } catch {
        setSuppliers([]);
      }
    };
    void loadSuppliers();
    return () => controller.abort();
  }, [apiBase]);

  useEffect(() => {
    const onMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (wrapRef.current && !wrapRef.current.contains(target)) {
        setShowOptions(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, []);

  const closeModal = () => {
    setShowModal(false);
    setNewName('');
    setNewTelephone('');
    setNewAddress('');
  };

  const saveSupplier = async () => {
    if (!newName.trim()) return;
    const created = await createSupplierOption(apiBase, {
      name: newName.trim(),
      telephone: newTelephone.trim() || undefined,
      address: newAddress.trim() || undefined,
    });
    if (!created?.id) return;
    setSuppliers((prev) => [...prev, created]);
    setSupplierId(Number(created.id));
    closeModal();
  };

  return {
    wrapRef,
    suppliers,
    showOptions,
    setShowOptions,
    showModal,
    setShowModal,
    hovered,
    setHovered,
    newName,
    setNewName,
    newTelephone,
    setNewTelephone,
    newAddress,
    setNewAddress,
    selectedSupplier,
    saveSupplier,
    closeModal,
  };
}
