import { SearchSelectInput, Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import type { CategoryOption } from './category-options';

type CategorySelectModel = {
  mainCategoryQuery: string;
  showMainOptions: boolean;
  subCategoryQuery: string;
  showSubOptions: boolean;
  canTypeSubCategory: boolean;
  filteredMainCategories: CategoryOption[];
  filteredSubCategories: CategoryOption[];
  setShowMainOptions: (value: boolean) => void;
  setShowSubOptions: (value: boolean) => void;
  handleMainCategoryChange: (value: string) => void;
  handleSubCategoryChange: (value: string) => void;
  selectMainCategory: (category: CategoryOption) => void;
  selectSubCategory: (category: CategoryOption) => void;
  removeMainCategory: (categoryId: string) => void;
  removeSubCategory: (subCategoryId: string) => void;
};

type CategorySelectFieldsProps = {
  t: (key: string) => string;
  dropdownStyle: CSSProperties;
  dropdownButtonStyle: CSSProperties;
  model: CategorySelectModel;
  requiredMainCategory?: boolean;
};

export function CategorySelectFields({
  t,
  dropdownStyle,
  dropdownButtonStyle,
  model,
  requiredMainCategory = false,
}: CategorySelectFieldsProps) {
  const requiredMarker = t('common.requiredMarker') === 'common.requiredMarker' ? '*' : t('common.requiredMarker');
  const {
    formState: { errors },
  } = useFormContext();
  const mainCategoryError = errors.mainCategoryName;
  const mainWrapRef = useRef<HTMLDivElement | null>(null);
  const subWrapRef = useRef<HTMLDivElement | null>(null);
  const [hoveredMainId, setHoveredMainId] = useState('');
  const [hoveredSubId, setHoveredSubId] = useState('');
  const showMainDropdown =
    model.showMainOptions && model.filteredMainCategories.length > 0;
  const showSubDropdown =
    model.canTypeSubCategory &&
    model.showSubOptions &&
    model.filteredSubCategories.length > 0;

  useEffect(() => {
    const onMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (mainWrapRef.current && !mainWrapRef.current.contains(target))
        model.setShowMainOptions(false);
      if (subWrapRef.current && !subWrapRef.current.contains(target))
        model.setShowSubOptions(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [model]);

  return (
    <>
      <div className="space-y-1" ref={mainWrapRef}>
        <Typography variant="caption" tone="muted">
          {t('app.inventoryAdd.mainCategory')}
          {requiredMainCategory ? (
            <Typography as="span" variant="caption" tone="warning">
              {' '}
              {requiredMarker}
            </Typography>
          ) : null}
        </Typography>
        <div className="relative">
          <SearchSelectInput
            name="mainCategoryName"
            required={requiredMainCategory}
            errorText={mainCategoryError?.message as string | undefined}
            value={model.mainCategoryQuery}
            onFocus={() => model.setShowMainOptions(true)}
            onChange={model.handleMainCategoryChange}
          />
          {showMainDropdown && (
            <div
              className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-56 overflow-y-auto rounded-lg border p-1 shadow-xl"
              style={{
                ...dropdownStyle,
                backgroundColor: 'var(--color-panel-strong)',
                backdropFilter: 'none',
                opacity: 1,
              }}
            >
              {model.filteredMainCategories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center rounded-md px-2 py-1 transition-colors"
                  style={{
                    ...dropdownButtonStyle,
                    backgroundColor:
                      hoveredMainId === category.id
                        ? 'var(--color-blue-fade-30)'
                        : 'transparent',
                  }}
                  onMouseEnter={() => setHoveredMainId(category.id)}
                  onMouseLeave={() => setHoveredMainId('')}
                >
                  <button
                    type="button"
                    onMouseDown={() => model.selectMainCategory(category)}
                    className="flex min-w-0 flex-1 px-1 py-1 text-left text-sm"
                  >
                    <Typography as="span" variant="caption" tone="title">
                      {category.name}
                    </Typography>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-1" ref={subWrapRef}>
        <Typography variant="caption" tone="muted">
          {t('app.inventoryAdd.subCategory')}
        </Typography>
        <div className="relative">
          <SearchSelectInput
            name="subCategoryName"
            value={model.subCategoryQuery}
            disabled={!model.canTypeSubCategory}
            onFocus={() => model.setShowSubOptions(true)}
            onChange={model.handleSubCategoryChange}
            inputClassName="disabled:cursor-not-allowed"
          />
          {showSubDropdown && (
            <div
              className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-56 overflow-y-auto rounded-lg border p-1 shadow-xl"
              style={{
                ...dropdownStyle,
                backgroundColor: 'var(--color-panel-strong)',
                backdropFilter: 'none',
                opacity: 1,
              }}
            >
              {model.filteredSubCategories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center rounded-md px-2 py-1 transition-colors"
                  style={{
                    ...dropdownButtonStyle,
                    backgroundColor:
                      hoveredSubId === category.id
                        ? 'var(--color-blue-fade-30)'
                        : 'transparent',
                  }}
                  onMouseEnter={() => setHoveredSubId(category.id)}
                  onMouseLeave={() => setHoveredSubId('')}
                >
                  <button
                    type="button"
                    onMouseDown={() => model.selectSubCategory(category)}
                    className="flex min-w-0 flex-1 px-1 py-1 text-left text-sm"
                  >
                    <Typography as="span" variant="caption" tone="title">
                      {category.name}
                    </Typography>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
