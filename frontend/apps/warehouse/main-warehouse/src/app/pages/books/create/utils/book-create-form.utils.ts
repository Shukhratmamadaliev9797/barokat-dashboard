import type { BookCreateFormValues } from '../types/book-create-page.types';

export function parsePositiveInt(rawValue: FormDataEntryValue | null) {
  const digits = String(rawValue ?? '').replace(/\D/g, '');
  return digits ? Number(digits) : 0;
}

export function normalizeLanguageNameInput(value: string): string {
  const trimmed = value.trim().replace(/\s+/g, ' ');
  return trimmed;
}

export function buildLanguageDocument(value: string) {
  const normalized = String(value)
    .trim()
    .replace(/[ʻʼ‘’`´]/g, "'")
    .replace(/'/g, '')
    .replace(/\s+/g, '_')
    .replace(/[^A-Za-z0-9_]/g, '');
  return normalized.slice(0, 10) || 'LANG';
}

export function mapBookCreateFormValues(
  formData: FormData,
  input: { barcode: string; warningQuantity: string },
): BookCreateFormValues {
  const descriptionValue = String(formData.get('fullDescriptionUz') ?? '').trim();
  return {
    title: String(formData.get('titleUz') ?? '').trim(),
    mainCategoryName: String(formData.get('mainCategoryName') ?? '').trim(),
    descriptionValue,
    description: descriptionValue || undefined,
    authorName: String(formData.get('author') ?? '').trim() || undefined,
    publisherName: String(formData.get('publisher') ?? '').trim() || undefined,
    coverType: String(formData.get('coverType') ?? 'yumshoq').trim() || 'yumshoq',
    format: String(formData.get('format') ?? '').trim() || undefined,
    writtenLanguageName:
      normalizeLanguageNameInput(String(formData.get('writtenLanguage') ?? '')) || undefined,
    contentLanguageName:
      normalizeLanguageNameInput(String(formData.get('contentLanguage') ?? '')) || undefined,
    formBarcodeType: String(formData.get('barcodeType') ?? 'book_barcode'),
    barcodeValue: String(formData.get('barcode') ?? input.barcode).trim(),
    pageCountValue: parsePositiveInt(formData.get('pageCount')),
    isNewBookChecked: formData.get('isNewBook') === 'on',
    hideFromWebAppChecked: formData.get('hideFromWebApp') === 'on',
    isBestSellerChecked: formData.get('isBestSeller') === 'on',
    warningQuantityValue: Number(input.warningQuantity || '0'),
  };
}

export function validateBookCreateForm(
  input: BookCreateFormValues,
  categoryInput: { mainCategoryId: string },
) {
  const errors: Record<string, string> = {};

  if (!input.title) errors.titleUz = 'Kitob nomini kiriting';
  if (!input.authorName) errors.author = 'Muallifni kiriting';
  if (!input.descriptionValue) errors.fullDescriptionUz = 'Kitob haqida qisqacha kiriting';
  if (!input.publisherName) errors.publisher = 'Nashriyotni kiriting';
  if (input.pageCountValue <= 0) errors.pageCount = 'Sahifalar sonini kiriting';
  if (!input.writtenLanguageName) errors.writtenLanguage = 'Kitob yozilgan tilni kiriting';
  if (!input.contentLanguageName) errors.contentLanguage = 'Kitob tilini kiriting';
  if (!categoryInput.mainCategoryId && !input.mainCategoryName) {
    errors.mainCategoryName = 'Asosiy kategoriyani kiriting';
  }
  if (!input.barcodeValue) errors.barcode = 'Shtrixkodni kiriting';

  return errors;
}
