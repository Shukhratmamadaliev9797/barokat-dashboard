import { Input, SectionContainer, SelectInput } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { AuthorSelectField } from './author-select-field';
import { CategorySelectFields } from './category-select-fields';
import { LanguageSelectField } from './language-select-field';
import { PublisherCoverSelectFields } from './publisher-cover-select-fields';
import type { useCategorySelect } from '../hooks/use-category-select';

type Props = {
  t: (key: string) => string;
  cardStyle: CSSProperties;
  dropdownStyle: CSSProperties;
  dropdownButtonStyle: CSSProperties;
  categories: ReturnType<typeof useCategorySelect>;
  initialValues?: {
    title?: string;
    pageCount?: string;
    coverType?: 'yumshoq' | 'qattiq' | 'flexible';
    format?: string;
    author?: string;
    publisher?: string;
    writtenLanguage?: string;
    contentLanguage?: string;
  };
};

export function BasicDetailsSection({
  t,
  cardStyle,
  dropdownStyle,
  dropdownButtonStyle,
  categories,
  initialValues,
}: Props) {
  const [titleValue, setTitleValue] = useState('');
  const [pageCountValue, setPageCountValue] = useState('');
  const [coverTypeValue, setCoverTypeValue] = useState<
    'yumshoq' | 'qattiq' | 'flexible'
  >('yumshoq');
  const [formatValue, setFormatValue] = useState('');
  const computedProductName = useMemo(() => {
    const title = titleValue.trim();
    const parts = [
      title,
      coverTypeValue,
      pageCountValue ? `${pageCountValue} bet` : '',
    ].filter(Boolean);
    return parts.join(' ');
  }, [coverTypeValue, pageCountValue, titleValue]);
  const coverSoftLabel = t('app.inventoryAdd.coverSoft');
  const coverHardLabel = t('app.inventoryAdd.coverHard');
  const coverFlexibleLabel = t('app.inventoryAdd.coverFlexible');
  const writtenLanguageLabel = `${t('app.inventoryAdd.writtenLanguage')} (Harf)`;
  const contentLanguageLabel = t('app.inventoryAdd.contentLanguage');
  const productNameLabel = t('app.inventoryAdd.productName');

  useEffect(() => {
    setTitleValue(initialValues?.title ?? '');
  }, [initialValues?.title]);

  useEffect(() => {
    setPageCountValue(initialValues?.pageCount ?? '');
  }, [initialValues?.pageCount]);

  useEffect(() => {
    setCoverTypeValue(initialValues?.coverType ?? 'yumshoq');
  }, [initialValues?.coverType]);

  useEffect(() => {
    setFormatValue(initialValues?.format ?? '');
  }, [initialValues?.format]);

  return (
    <SectionContainer
      label={t('app.inventoryAdd.basic')}
      labelTone="muted"
      containerClassName="p-5"
      containerStyle={cardStyle}
    >
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1 md:col-span-2">
            <Input
              name="titleUz"
              label={t('app.inventoryAdd.titleUz')}
              required
              value={titleValue}
              onChange={(event) => setTitleValue(event.target.value)}
              className="w-full"
            />
          </div>
          <AuthorSelectField
            t={t}
            cardStyle={cardStyle}
            initialValue={initialValues?.author}
            required
          />
          <PublisherCoverSelectFields
            t={t}
            dropdownStyle={dropdownStyle}
            dropdownButtonStyle={dropdownButtonStyle}
            showCover={false}
            itemType="book"
            initialPublisher={initialValues?.publisher}
            required
          />
          <div className="space-y-1">
            <Input
              name="pageCount"
              label={t('app.inventoryAdd.pageCount')}
              required
              value={pageCountValue}
              onChange={(event) =>
                setPageCountValue(
                  event.target.value.replace(/\D/g, '').slice(0, 5),
                )
              }
              inputMode="numeric"
              className="w-full"
            />
          </div>
          <div className="space-y-1">
            <SelectInput
              name="coverType"
              label={t('app.inventoryAdd.cover')}
              required
              value={coverTypeValue}
              onValueChange={(value) =>
                setCoverTypeValue(value as 'yumshoq' | 'qattiq' | 'flexible')
              }
              options={[
                { value: 'yumshoq', label: coverSoftLabel },
                { value: 'qattiq', label: coverHardLabel },
                { value: 'flexible', label: coverFlexibleLabel },
              ]}
            />
          </div>
          <div className="space-y-1">
            <Input
              name="format"
              label={t('app.inventoryAdd.format')}
              value={formatValue}
              onChange={(event) => setFormatValue(event.target.value)}
              className="w-full"
            />
          </div>
          <LanguageSelectField
            dropdownStyle={dropdownStyle}
            dropdownButtonStyle={dropdownButtonStyle}
            name="writtenLanguage"
            label={writtenLanguageLabel}
            initialValue={initialValues?.writtenLanguage}
            required
          />
          <LanguageSelectField
            dropdownStyle={dropdownStyle}
            dropdownButtonStyle={dropdownButtonStyle}
            name="contentLanguage"
            label={contentLanguageLabel}
            initialValue={initialValues?.contentLanguage}
            required
          />
          <CategorySelectFields
            t={t}
            dropdownStyle={dropdownStyle}
            dropdownButtonStyle={dropdownButtonStyle}
            model={categories}
            requiredMainCategory
          />
          <div className="space-y-1 md:col-span-2">
            <Input
              name="productName"
              label={productNameLabel}
              readOnly
              value={computedProductName}
              className="w-full"
            />
          </div>
        </div>
    </SectionContainer>
  );
}
