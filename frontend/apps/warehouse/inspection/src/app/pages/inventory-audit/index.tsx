import { PageHeader } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import { InventoryAuditInfoModalPreview } from './components/inventory-audit-info-modal-preview';

export function InventoryAuditPage() {
  const navigate = useNavigate();

  return (
    <section className="space-y-5">
      <PageHeader
        title="Reviziya tovar"
        description="Audit uchun 4 xil modal UI ko'rinishi."
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 5h16M4 12h16M4 19h10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        }
        breadcrumbItems={[
          {
            label: 'Inspeksiya',
            onClick: () => navigate('/main-warehouse/inspection'),
          },
          {
            label: 'Reviziya tovar',
            onClick: () => navigate('/main-warehouse/inspection/inventory-audit'),
          },
        ]}
      />

      <InventoryAuditInfoModalPreview
        label="1-variant (Info)"
        status="info"
        title="Ma'lumot"
        description="Audit jarayoni haqida umumiy ma'lumot."
        message="Jarayon davom etmoqda, yakunlashdan oldin satrlarni qayta tekshiring."
        buttonLabel="Tushunarli"
      />

      <InventoryAuditInfoModalPreview
        label="2-variant (Success)"
        status="success"
        title="Muvaffaqiyatli"
        description="Audit hujjati saqlandi."
        message="Hujjat tizimga muvaffaqiyatli yozildi."
        buttonLabel="Davom etish"
      />

      <InventoryAuditInfoModalPreview
        label="3-variant (Warning)"
        status="warning"
        title="Ogohlantirish"
        description="Ba'zi satrlarda farq aniqlandi."
        message="Tasdiqlashdan oldin farqli mahsulotlarni ko'rib chiqing."
        buttonLabel="Tekshirish"
      />

      <InventoryAuditInfoModalPreview
        label="4-variant (Danger)"
        status="danger"
        title="Xatolik"
        description="Tasdiqlashni bajarib bo'lmadi."
        message="Server bilan ulanishda muammo bo'ldi, qayta urinib ko'ring."
        buttonLabel="Qayta urinish"
      />
    </section>
  );
}
