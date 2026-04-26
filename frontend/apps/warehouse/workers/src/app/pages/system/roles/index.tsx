import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '@frontend-nx2/i18n';
import {
  ArchiveConfirmModal,
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  IconOutlineButton,
  InfoModal,
  InfoListTable,
  PageHeader,
  ThreeDotsDropdown,
  type InfoListTableColumn,
  Typography,
  useToast,
} from '@frontend-nx2/ui';
import {
  deleteRole,
  fetchRoles,
  fetchUsers,
  type SystemRole,
  type SystemUser,
} from '../services/system-access.api';

export function SystemRolesPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const toast = useToast();
  const [rows, setRows] = useState<SystemRole[]>([]);
  const [users, setUsers] = useState<SystemUser[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<SystemRole | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteBlockedModal, setShowDeleteBlockedModal] = useState(false);
  const [deleteBlockedReasons, setDeleteBlockedReasons] = useState<string[]>([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const [roleRows, userRows] = await Promise.all([
          fetchRoles(),
          fetchUsers(),
        ]);
        setRows(roleRows);
        setUsers(userRows);
      } catch {
        setRows([]);
        setUsers([]);
        setError(t('common.error'));
      } finally {
        setLoading(false);
      }
    };
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const usersByRole = useMemo(() => {
    const map = new Map<number, number>();
    users.forEach((user) => {
      if (!user.role?.id) return;
      map.set(user.role.id, (map.get(user.role.id) ?? 0) + 1);
    });
    return map;
  }, [users]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => row.name.toLowerCase().includes(q));
  }, [query, rows]);

  const closeDeleteModals = () => {
    setDeleteTarget(null);
    setShowDeleteBlockedModal(false);
    setDeleteBlockedReasons([]);
    setIsDeleting(false);
  };

  const onDelete = async (role: SystemRole) => {
    const usedCount = usersByRole.get(role.id) ?? 0;
    setDeleteTarget(role);
    setShowDeleteBlockedModal(false);
    setDeleteBlockedReasons([]);
    if (usedCount > 0) {
      setShowDeleteBlockedModal(true);
      setDeleteBlockedReasons(["Rolga bog'langan foydalanuvchilar mavjud."]);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    const result = await deleteRole(deleteTarget.id);
    setIsDeleting(false);

    if (!result.ok) {
      setShowDeleteBlockedModal(true);
      setDeleteBlockedReasons(
        result.reasons.length > 0
          ? result.reasons
          : ["Rolni hozircha o'chirib bo'lmaydi."],
      );
      return;
    }

    setRows((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    toast.success("Rol o'chirildi");
    closeDeleteModals();
  };

  const columns = useMemo<InfoListTableColumn<SystemRole>[]>(
    () => [
      {
        key: 'role',
        header: t('app.systemUsers.columns.role'),
        renderCell: (role) => (
          <Typography as="span" variant="label" tone="title">
            {role.name}
          </Typography>
        ),
      },
      {
        key: 'usersCount',
        header: t('app.systemRoles.usersCount'),
        renderCell: (role) => (
          <Typography as="span" variant="label" tone="title">
            {usersByRole.get(role.id) ?? 0}
          </Typography>
        ),
      },
      {
        key: 'permissionCount',
        header: t('app.systemRoles.permissionCount'),
        renderCell: (role) => (
          <Typography as="span" variant="label" tone="title">
            {role.permissions?.length ?? 0}
          </Typography>
        ),
      },
      {
        key: 'createdAt',
        header: t('app.systemUsers.columns.createdAt'),
        renderCell: (role) => (
          <Typography as="span" variant="label" tone="title">
            {role.createdAt
              ? new Date(role.createdAt).toLocaleDateString('uz-UZ')
              : '-'}
          </Typography>
        ),
      },
      {
        key: 'actions',
        header: 'Amallar',
        align: 'center',
        renderCell: (role) => (
          <div className="flex items-center justify-center">
            <ThreeDotsDropdown
              triggerAriaLabel="Rol amallari"
              items={[
                {
                  key: 'delete',
                  label: "O'chirish",
                  tone: 'danger',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v6M14 11v6" />
                    </svg>
                  ),
                  onClick: () => void onDelete(role),
                },
              ]}
            />
          </div>
        ),
      },
    ],
    [t, usersByRole],
  );

  return (
    <section className="space-y-4">
      <PageHeader
        title="Rollar"
        description="Tizim rollarini ko'ring va boshqaring."
        breadcrumbItems={[
          { label: 'Hodimlar', onClick: () => navigate('/workers') },
          { label: 'Rollar' },
        ]}
        icon={
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              d="M12 3L4 7v6c0 5 3.4 8.8 8 9.9 4.6-1.1 8-4.9 8-9.9V7l-8-4Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 12l2 2 4-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        action={
          <IconOutlineButton
            label="Yangi rol"
            size="sm"
            icon={<RoleCreateIcon size={16} />}
            iconColor="var(--color-green)"
            onClick={() => navigate('/workers/roles/create')}
          />
        }
      />

      <FilterContainer>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: '12px',
          }}
        >
          <div style={{ flex: '1 1 auto', minWidth: '220px' }}>
            <FilterField label="Qidiruv">
              <FilterInput
                value={query}
                onChange={setQuery}
                placeholder="Rol nomi bo'yicha qidirish..."
              />
            </FilterField>
          </div>
          <FilterResetButton
            onClick={() => setQuery('')}
            ariaLabel="reset-roles-filter"
            title="Filterni tozalash"
          />
        </div>
      </FilterContainer>

      <InfoListTable
        columns={columns}
        rows={error ? [] : filtered}
        rowKey={(role) => role.id}
        isLoading={loading}
        emptyLabel={error || t('app.systemUsers.empty')}
        onRowClick={(role) => navigate(`/workers/roles/${role.id}`)}
        usePagination
        pageSize={12}
      />

      <ArchiveConfirmModal
        isOpen={deleteTarget !== null && !showDeleteBlockedModal}
        isLoading={isDeleting}
        title="Rolni o'chirish"
        message={
          deleteTarget
            ? `"${deleteTarget.name}" rolini o'chirmoqchimisiz?`
            : "Rolni o'chirmoqchimisiz?"
        }
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={closeDeleteModals}
        onConfirm={confirmDelete}
      />

      <InfoModal
        isOpen={deleteTarget !== null && showDeleteBlockedModal}
        onClose={closeDeleteModals}
        title="O'chirib bo'lmaydi"
        status="danger"
        message="Rolga bog'langan ma'lumotlar bor."
        buttonLabel="Tushunarli"
        onButtonClick={closeDeleteModals}
      >
        <div className="space-y-1">
          {deleteBlockedReasons.map((reason, index) => (
            <Typography key={`${reason}-${index}`} as="p" variant="caption" tone="muted">
              - {reason}
            </Typography>
          ))}
        </div>
      </InfoModal>
    </section>
  );
}

function RoleCreateIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3L4 7v6c0 5 3.4 8.8 8 9.9 4.6-1.1 8-4.9 8-9.9V7l-8-4Z" />
      <path d="M12 10v6M9 13h6" />
    </svg>
  );
}
