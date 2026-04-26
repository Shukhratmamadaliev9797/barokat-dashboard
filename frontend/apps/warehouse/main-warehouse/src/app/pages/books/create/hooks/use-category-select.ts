import { useEffect, useMemo, useRef, useState } from 'react';
import type { CategoryOption } from '../components/category-options';
import { normalizeApiBaseUrl } from '../services/inventory-add-book.api';
import type { CategoryInitialValues } from '../types/use-category-select.types';
import {
  filterCategoriesByQuery,
  findCategoryByName,
  mapApiCategories,
} from '../utils/use-category-select.utils';

export function useCategorySelect(
  itemType: 'book' | 'product' = 'book',
  initialValues?: CategoryInitialValues,
) {
  const [categoryOptions, setCategoryOptions] = useState<CategoryOption[]>([]);
  const [mainCategoryId, setMainCategoryId] = useState('');
  const [mainCategoryQuery, setMainCategoryQuery] = useState('');
  const [showMainOptions, setShowMainOptions] = useState(false);
  const [subCategoryId, setSubCategoryId] = useState('');
  const [subCategoryQuery, setSubCategoryQuery] = useState('');
  const [showSubOptions, setShowSubOptions] = useState(false);
  const initializedFromInitialRef = useRef(false);

  useEffect(() => {
    const apiBase = normalizeApiBaseUrl();

    const loadCategories = async () => {
      try {
        const response = await fetch(
          `${apiBase}/categories?itemType=${itemType}`,
          { credentials: 'include' },
        );
        if (!response.ok) return;
        const json = await response.json().catch(() => []);
        setCategoryOptions(mapApiCategories(json));
      } catch {
        setCategoryOptions([]);
      }
    };

    void loadCategories();
  }, [itemType]);

  useEffect(() => {
    if (initializedFromInitialRef.current) return;
    if (categoryOptions.length === 0) return;
    const mainName = initialValues?.mainCategoryName?.trim();
    const subName = initialValues?.subCategoryName?.trim();

    if (!mainName && !subName) return;

    if (mainName) {
      const existingMain = findCategoryByName(categoryOptions, mainName);
      if (existingMain) {
        setMainCategoryId(existingMain.id);
        setMainCategoryQuery(existingMain.name);
        if (subName) {
          const existingSub = findCategoryByName(
            existingMain.children ?? [],
            subName,
          );
          if (existingSub) {
            setSubCategoryId(existingSub.id);
            setSubCategoryQuery(existingSub.name);
          } else {
            setSubCategoryQuery(subName);
          }
        }
        initializedFromInitialRef.current = true;
        return;
      }
      setMainCategoryQuery(mainName);
      if (subName) setSubCategoryQuery(subName);
    }

    initializedFromInitialRef.current = true;
  }, [
    categoryOptions,
    initialValues?.mainCategoryName,
    initialValues?.subCategoryName,
  ]);

  const selectedMainCategory = useMemo(
    () => categoryOptions.find((category) => category.id === mainCategoryId),
    [categoryOptions, mainCategoryId],
  );

  const subCategories = useMemo(
    () => selectedMainCategory?.children ?? [],
    [selectedMainCategory],
  );

  const filteredMainCategories = useMemo(() => {
    return filterCategoriesByQuery(categoryOptions, mainCategoryQuery);
  }, [categoryOptions, mainCategoryQuery]);

  const filteredSubCategories = useMemo(() => {
    return filterCategoriesByQuery(subCategories, subCategoryQuery);
  }, [subCategories, subCategoryQuery]);

  const canTypeSubCategory = mainCategoryQuery.trim().length > 0;

  const selectMainCategory = (category: CategoryOption) => {
    setMainCategoryId(category.id);
    setMainCategoryQuery(category.name);
    setSubCategoryId('');
    setSubCategoryQuery('');
    setShowMainOptions(false);
  };

  const selectSubCategory = (category: CategoryOption) => {
    setSubCategoryId(category.id);
    setSubCategoryQuery(category.name);
    setShowSubOptions(false);
  };

  const removeMainCategory = (categoryId: string) => {
    setCategoryOptions((prev) =>
      prev.filter((category) => category.id !== categoryId),
    );
    if (mainCategoryId === categoryId) {
      setMainCategoryId('');
      setMainCategoryQuery('');
      setSubCategoryId('');
      setSubCategoryQuery('');
    }
  };

  const removeSubCategory = (subCategoryToRemoveId: string) => {
    setCategoryOptions((prev) =>
      prev.map((category) => ({
        ...category,
        children: (category.children ?? []).filter(
          (child) => child.id !== subCategoryToRemoveId,
        ),
      })),
    );
    if (subCategoryId === subCategoryToRemoveId) {
      setSubCategoryId('');
      setSubCategoryQuery('');
    }
  };

  const handleMainCategoryChange = (value: string) => {
    setMainCategoryQuery(value);
    setShowMainOptions(true);

    const exactMatch = findCategoryByName(categoryOptions, value);
    if (exactMatch) {
      setMainCategoryId(exactMatch.id);
      setSubCategoryId('');
      setSubCategoryQuery('');
      return;
    }

    setMainCategoryId('');
    setSubCategoryId('');
    setSubCategoryQuery('');
  };

  const handleSubCategoryChange = (value: string) => {
    setSubCategoryQuery(value);
    setShowSubOptions(true);

    const exactMatch = findCategoryByName(subCategories, value);
    setSubCategoryId(exactMatch ? exactMatch.id : '');
  };

  return {
    mainCategoryId,
    mainCategoryQuery,
    showMainOptions,
    subCategoryId,
    subCategoryQuery,
    showSubOptions,
    filteredMainCategories,
    filteredSubCategories,
    canTypeSubCategory,
    setShowMainOptions,
    setShowSubOptions,
    handleMainCategoryChange,
    handleSubCategoryChange,
    selectMainCategory,
    selectSubCategory,
    removeMainCategory,
    removeSubCategory,
  };
}
