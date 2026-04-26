import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { SearchSelectInput, Typography } from '@frontend-nx2/ui';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from '@frontend-nx2/i18n';
import { normalizeApiBaseUrl } from '../services/inventory-add-book.api';

type LanguageOption = {
  id: number;
  name: string;
};

type LanguageSelectFieldProps = {
  dropdownStyle: CSSProperties;
  dropdownButtonStyle: CSSProperties;
  name: string;
  label: string;
  initialValue?: string;
  required?: boolean;
};

export function LanguageSelectField({
  dropdownStyle,
  dropdownButtonStyle,
  name,
  label,
  initialValue,
  required = false,
}: LanguageSelectFieldProps) {
  const { t } = useTranslation();
  const requiredMarker = t('common.requiredMarker') === 'common.requiredMarker' ? '*' : t('common.requiredMarker');
  const {
    formState: { errors },
  } = useFormContext();
  const fieldError = errors[name];
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [options, setOptions] = useState<LanguageOption[]>([]);
  const [language, setLanguage] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const [hovered, setHovered] = useState('');

  const filteredOptions = useMemo(() => {
    const query = language.trim().toLowerCase();
    if (!query) return options;
    return options.filter((item) => item.name.toLowerCase().includes(query));
  }, [language, options]);
  const showLanguageDropdown = showOptions && filteredOptions.length > 0;

  useEffect(() => {
    const apiBase = normalizeApiBaseUrl();

    const loadOptions = async () => {
      try {
        const response = await fetch(`${apiBase}/languages`, {
          credentials: 'include',
        });
        if (!response.ok) return;

        const payload = await response.json().catch(() => []);
        const source = Array.isArray(payload)
          ? payload
          : payload &&
              typeof payload === 'object' &&
              Array.isArray((payload as { data?: unknown }).data)
            ? (payload as { data: unknown[] }).data
            : [];

        const names = source
          .map((item) => {
            if (!item || typeof item !== 'object') return null;
            const id = Number((item as { id?: unknown }).id);
            const name = String((item as { name?: unknown }).name ?? '').trim();
            if (!id || !name) return null;
            return { id, name };
          })
          .filter((item): item is LanguageOption => Boolean(item));

        setOptions(names);
      } catch {
        setOptions([]);
      }
    };

    void loadOptions();
  }, []);

  useEffect(() => {
    setLanguage((initialValue ?? '').trim());
  }, [initialValue]);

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

  return (
    <div className="space-y-1" ref={wrapRef}>
      <Typography variant="caption" tone="muted">
        {label}
        {required ? (
          <Typography as="span" variant="caption" tone="warning">
            {' '}
            {requiredMarker}
          </Typography>
        ) : null}
      </Typography>
      <div className="relative">
        <SearchSelectInput
          name={name}
          required={required}
          errorText={fieldError?.message as string | undefined}
          value={language}
          onFocus={() => setShowOptions(true)}
          onChange={setLanguage}
        />

        {showLanguageDropdown ? (
          <div
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-56 overflow-y-auto rounded-lg border p-1 shadow-xl"
            style={{
              ...dropdownStyle,
              backgroundColor: 'var(--color-panel-strong)',
              backdropFilter: 'none',
              opacity: 1,
            }}
          >
            {filteredOptions.map((item) => (
              <div
                key={item.id}
                className="flex items-center rounded-md px-2 py-1 transition-colors"
                style={{
                  ...dropdownButtonStyle,
                  backgroundColor:
                    hovered === item.name
                      ? 'var(--color-blue-fade-30)'
                      : 'transparent',
                }}
                onMouseEnter={() => setHovered(item.name)}
                onMouseLeave={() => setHovered('')}
              >
                <button
                  type="button"
                  onMouseDown={() => {
                    setLanguage(item.name);
                    setShowOptions(false);
                  }}
                  className="flex min-w-0 flex-1 px-1 py-1 text-left text-sm"
                >
                  <Typography as="span" variant="caption" tone="title">
                    {item.name}
                  </Typography>
                </button>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
