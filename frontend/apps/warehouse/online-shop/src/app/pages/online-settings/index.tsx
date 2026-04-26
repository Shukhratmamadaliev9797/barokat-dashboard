import { useEffect, useMemo, useRef, useState } from 'react';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import {
  ArchiveConfirmModal,
  DeleteIcon,
  EyeIcon,
  EditIcon,
  IconOutlineButton,
  ModalLayout,
  PageHeader,
  SectionContainer,
  Typography,
  useToast,
} from '@frontend-nx2/ui';
import {
  createOnlineHeroBanner,
  deleteOnlineHeroBanner,
  fetchOnlineHeroBanners,
  resolveHeroBannerImageUrl,
  updateOnlineHeroBanner,
} from './services/online-hero-banners.api';

type SettingsTabKey = 'hero' | 'footer';
type HeroBannerDraft = {
  id: number;
  imageUrl: string;
  imagePreviewUrl: string;
  linkUrl: string;
};

export function OnlineSettingsPage() {
  const toast = useToast();
  const [activeTab, setActiveTab] = useState<SettingsTabKey>('hero');
  const [isHeroModalOpen, setIsHeroModalOpen] = useState(false);
  const [heroBanners, setHeroBanners] = useState<HeroBannerDraft[]>([]);
  const [isSavingHeroBanner, setIsSavingHeroBanner] = useState(false);
  const [isRemovingHeroBanner, setIsRemovingHeroBanner] = useState(false);
  const [heroImagePreviewUrl, setHeroImagePreviewUrl] = useState('');
  const [heroImageFile, setHeroImageFile] = useState<File | null>(null);
  const [heroLinkUrl, setHeroLinkUrl] = useState('');
  const [editingHeroBannerId, setEditingHeroBannerId] = useState<number | null>(
    null,
  );
  const [editingHeroBannerImageUrl, setEditingHeroBannerImageUrl] = useState('');
  const [deleteTargetBanner, setDeleteTargetBanner] =
    useState<HeroBannerDraft | null>(null);
  const heroImageInputRef = useRef<HTMLInputElement | null>(null);

  const activeBackgroundByTab: Record<SettingsTabKey, string> = {
    hero: 'color-mix(in srgb, #2563eb 18%, var(--color-panel))',
    footer: 'color-mix(in srgb, #22c55e 18%, var(--color-panel))',
  };

  const activeLineByTab: Record<SettingsTabKey, string> = {
    hero: '#2563eb',
    footer: '#22c55e',
  };

  const borderStyle = useMemo(
    () => ({ borderColor: 'var(--color-slate-border)' }) as const,
    [],
  );

  const HERO_CARD_WIDTH = 420;
  const HERO_CARD_HEIGHT = 280;

  useEffect(() => {
    return () => {
      if (heroImagePreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(heroImagePreviewUrl);
      }
    };
  }, [heroImagePreviewUrl]);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const rows = await fetchOnlineHeroBanners();
        if (cancelled) return;
        setHeroBanners(
          rows.map((row) => ({
            id: row.id,
            imageUrl: row.imageUrl,
            imagePreviewUrl: resolveHeroBannerImageUrl(row.imageUrl),
            linkUrl: row.linkUrl ?? '',
          })),
        );
      } catch {
        if (!cancelled) {
          toast.error("Hero bannerlarni yuklab bo'lmadi.");
        }
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [toast]);

  const resetHeroModal = () => {
    if (heroImagePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(heroImagePreviewUrl);
    }
    setHeroImagePreviewUrl('');
    setHeroImageFile(null);
    setHeroLinkUrl('');
    setEditingHeroBannerId(null);
    setEditingHeroBannerImageUrl('');
    setIsHeroModalOpen(false);
  };

  const openCreateHeroModal = () => {
    setEditingHeroBannerId(null);
    setEditingHeroBannerImageUrl('');
    setHeroLinkUrl('');
    setHeroImageFile(null);
    if (heroImagePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(heroImagePreviewUrl);
    }
    setHeroImagePreviewUrl('');
    setIsHeroModalOpen(true);
  };

  const openEditHeroModal = (banner: HeroBannerDraft) => {
    setEditingHeroBannerId(banner.id);
    setEditingHeroBannerImageUrl(banner.imageUrl);
    setHeroLinkUrl(banner.linkUrl);
    setHeroImageFile(null);
    if (heroImagePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(heroImagePreviewUrl);
    }
    setHeroImagePreviewUrl(banner.imagePreviewUrl);
    setIsHeroModalOpen(true);
  };

  const confirmRemoveHeroBanner = async () => {
    if (!deleteTargetBanner) return;
    setIsRemovingHeroBanner(true);
    try {
      await deleteOnlineHeroBanner(deleteTargetBanner.id);
      setHeroBanners((prev) =>
        prev.filter((item) => item.id !== deleteTargetBanner.id),
      );
      setDeleteTargetBanner(null);
      toast.success("Hero banner o'chirildi.");
    } catch {
      toast.error("Hero bannerni o'chirib bo'lmadi.");
    } finally {
      setIsRemovingHeroBanner(false);
    }
  };

  const saveHeroBanner = async () => {
    const isEditing = editingHeroBannerId !== null;
    if (isSavingHeroBanner) return;
    if (!isEditing && !heroImageFile) return;
    if (
      isEditing &&
      !heroImageFile &&
      !heroImagePreviewUrl &&
      !editingHeroBannerImageUrl
    ) {
      return;
    }

    setIsSavingHeroBanner(true);
    try {
      if (isEditing) {
        const updated = await updateOnlineHeroBanner({
          id: editingHeroBannerId as number,
          file: heroImageFile,
          imageUrl: editingHeroBannerImageUrl,
          linkUrl: heroLinkUrl,
        });
        setHeroBanners((prev) =>
          prev.map((item) =>
            item.id === updated.id
              ? {
                  id: updated.id,
                  imageUrl: updated.imageUrl,
                  imagePreviewUrl: resolveHeroBannerImageUrl(updated.imageUrl),
                  linkUrl: updated.linkUrl ?? '',
                }
              : item,
          ),
        );
        toast.success('Hero banner yangilandi.');
      } else {
        const created = await createOnlineHeroBanner({
          file: heroImageFile as File,
          linkUrl: heroLinkUrl,
          sortOrder: heroBanners.length,
        });
        setHeroBanners((prev) => [
          ...prev,
          {
            id: created.id,
            imageUrl: created.imageUrl,
            imagePreviewUrl: resolveHeroBannerImageUrl(created.imageUrl),
            linkUrl: created.linkUrl ?? '',
          },
        ]);
        toast.success('Hero banner saqlandi.');
      }
      resetHeroModal();
    } catch {
      toast.error("Hero bannerni saqlab bo'lmadi.");
    } finally {
      setIsSavingHeroBanner(false);
    }
  };

  return (
    <section className="space-y-4">
      <PageHeader
        title="Onlayn do'kon sozlamalari"
        description="Onlayn do'kon uchun asosiy sozlamalarni boshqaring."
        breadcrumbItems={[{ label: "Onlayn do'kon" }, { label: 'Sozlamalar' }]}
        icon={
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1 .6 1.65 1.65 0 0 0-.33 1V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-.33-1 1.65 1.65 0 0 0-1-.6 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-.6-1 1.65 1.65 0 0 0-1-.33H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1-.33 1.65 1.65 0 0 0 .6-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-.6 1.65 1.65 0 0 0 .33-1V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 .33 1 1.65 1.65 0 0 0 1 .6 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.24.3.43.65.6 1 .17.35.26.73.26 1.09s-.09.74-.26 1.09c-.17.35-.36.7-.6 1z" />
          </svg>
        }
      />

      <div
        className="inline-flex flex-wrap overflow-hidden rounded-xl border"
        style={{ borderColor: 'var(--color-slate-border)' }}
      >
        {(
          [
            { key: 'hero', label: 'Hero section' },
            { key: 'footer', label: 'Footer' },
          ] as const
        ).map((tab, index) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors first:rounded-l-xl last:rounded-r-xl"
              style={{
                backgroundColor: isActive
                  ? activeBackgroundByTab[tab.key]
                  : 'var(--color-panel)',
                color: 'var(--color-title)',
                borderLeft:
                  index > 0 ? '1px solid var(--color-slate-border)' : 'none',
                boxShadow: isActive
                  ? `inset 0 -2px 0 ${activeLineByTab[tab.key]}`
                  : 'none',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'hero' ? (
        <SectionContainer
          label="Carousel rasmlar"
          containerClassName="p-4"
          containerStyle={{
            borderColor: 'var(--color-slate-border)',
            backgroundColor: 'var(--color-panel-strong)',
          }}
        >
          <div className="grid grid-cols-3 gap-3">
            <PhotoProvider>
              {heroBanners.map((banner, index) => (
                <div
                  key={banner.id}
                  className="group relative overflow-hidden rounded-lg border"
                  style={{
                    ...borderStyle,
                    height: `${HERO_CARD_HEIGHT}px`,
                  }}
                >
                  <div
                    className="relative"
                    style={{ width: '100%', height: `${HERO_CARD_HEIGHT - 40}px` }}
                  >
                    <img
                      src={banner.imagePreviewUrl}
                      alt={`hero-banner-${index + 1}`}
                      className="object-cover"
                      style={{
                        width: '100%',
                        height: `${HERO_CARD_HEIGHT - 40}px`,
                        display: 'block',
                      }}
                    />
                    <div
                      className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100"
                      style={{ backgroundColor: 'var(--color-black-medium)' }}
                    >
                      <div className="flex items-center gap-2">
                        <PhotoView src={banner.imagePreviewUrl}>
                          <button
                            type="button"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-white transition-colors hover:bg-white/10"
                            style={{ borderColor: 'var(--color-white-faint)' }}
                            aria-label="hero-preview"
                          >
                            <EyeIcon size={16} />
                          </button>
                        </PhotoView>
                        <button
                          type="button"
                          onClick={() => openEditHeroModal(banner)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-white transition-colors hover:bg-white/10"
                          style={{ borderColor: 'var(--color-white-faint)' }}
                          aria-label="hero-edit"
                        >
                          <EditIcon size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTargetBanner(banner)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-white transition-colors hover:bg-white/10"
                          style={{ borderColor: 'var(--color-white-faint)' }}
                          aria-label="hero-delete"
                        >
                          <DeleteIcon size={16} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div
                    className="flex items-center truncate border-t px-2 text-[11px]"
                    style={{
                      ...borderStyle,
                      width: '100%',
                      height: '40px',
                    }}
                  >
                    {banner.linkUrl || '-'}
                  </div>
                </div>
              ))}
            </PhotoProvider>

            <div
              className="flex items-center justify-center rounded-lg border border-dashed"
              style={{
                ...borderStyle,
                height: `${HERO_CARD_HEIGHT}px`,
              }}
            >
              <button
                type="button"
                className="flex h-full w-full flex-col items-center justify-center gap-1 p-3"
                onClick={openCreateHeroModal}
                aria-label="hero-add-banner"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <line x1="12" y1="5" x2="12" y2="19" strokeWidth="2" />
                  <line x1="5" y1="12" x2="19" y2="12" strokeWidth="2" />
                </svg>
                <Typography variant="caption" tone="title">
                  Rasm yuklash
                </Typography>
              </button>
            </div>
          </div>
        </SectionContainer>
      ) : (
        <div className="text-sm text-muted-foreground">
          <div className="mb-1 text-foreground font-medium">
            Footer sozlamalari
          </div>
          Footer linklar, kontaktlar va pastki qism konfiguratsiyalari shu
          yerga joylanadi.
        </div>
      )}

      <ArchiveConfirmModal
        isOpen={deleteTargetBanner !== null}
        isLoading={isRemovingHeroBanner}
        status="danger"
        title="Bannerni o'chirish"
        message="Bu amal qaytarilmaydi. Banner ro'yxatdan olib tashlanadi."
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={() => setDeleteTargetBanner(null)}
        onConfirm={confirmRemoveHeroBanner}
      />

      <ModalLayout
        isOpen={isHeroModalOpen}
        onClose={resetHeroModal}
        title={
          editingHeroBannerId === null
            ? "Hero banner qo'shish"
            : 'Hero bannerni tahrirlash'
        }
        widthClassName="max-w-lg"
      >
        <div className="space-y-4">
          <div
            className="flex min-h-36 w-full flex-col items-center justify-center rounded-lg border border-dashed p-3 text-center"
            style={borderStyle}
          >
            {heroImagePreviewUrl ? (
              <div className="group relative h-32 w-full overflow-hidden rounded">
                <img
                  src={heroImagePreviewUrl}
                  alt="hero-banner-preview"
                  className="h-32 w-full object-cover"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ backgroundColor: 'var(--color-black-medium)' }}
                >
                  <button
                    type="button"
                    aria-label="hero-banner-remove-selected-image"
                    onClick={() => {
                      if (heroImagePreviewUrl.startsWith('blob:')) {
                        URL.revokeObjectURL(heroImagePreviewUrl);
                      }
                      setHeroImagePreviewUrl('');
                      setHeroImageFile(null);
                      setEditingHeroBannerImageUrl('');
                    }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-white transition-colors hover:bg-white/10"
                    style={{ borderColor: 'var(--color-white-faint)' }}
                  >
                    <DeleteIcon size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="flex flex-col items-center gap-1"
                onClick={() => heroImageInputRef.current?.click()}
                aria-label="hero-banner-upload"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <line x1="12" y1="5" x2="12" y2="19" strokeWidth="2" />
                  <line x1="5" y1="12" x2="19" y2="12" strokeWidth="2" />
                </svg>
                <Typography variant="caption" tone="title">
                  Rasm yuklash
                </Typography>
              </button>
            )}

            <input
              ref={heroImageInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                if (heroImagePreviewUrl.startsWith('blob:')) {
                  URL.revokeObjectURL(heroImagePreviewUrl);
                }
                setHeroImageFile(file);
                setHeroImagePreviewUrl(URL.createObjectURL(file));
                event.target.value = '';
              }}
            />
            <Typography variant="caption" tone="muted" className="mt-2">
              Recommended: 1024x768
            </Typography>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">
              URL (link)
            </label>
            <input
              value={heroLinkUrl}
              onChange={(event) => setHeroLinkUrl(event.target.value)}
              placeholder="https://example.com yoki /products/123"
              className="h-10 w-full rounded-lg border px-3 text-sm focus:outline-none"
              style={borderStyle}
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <IconOutlineButton
            type="button"
            size="sm"
            label="Bekor qilish"
            icon={<DeleteIcon size={16} />}
            iconColor="var(--color-red)"
            onClick={resetHeroModal}
            disabled={isSavingHeroBanner}
          />
          <IconOutlineButton
            type="button"
            size="sm"
            label={isSavingHeroBanner ? 'Saqlanmoqda...' : 'Saqlash'}
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            onClick={() => {
              void saveHeroBanner();
            }}
            disabled={
              (!heroImageFile && !heroImagePreviewUrl && !editingHeroBannerImageUrl) ||
              isSavingHeroBanner
            }
          />
        </div>
      </ModalLayout>
    </section>
  );
}
