export type VariantPrefillValues = {
  title?: string;
  author?: string;
  mainCategoryName?: string;
  subCategoryName?: string;
};

export type InventoryAddBookPageProps = {
  sourceVariantId?: number | null;
  variantMode?: boolean;
};

export type BookCreateFormValues = {
  title: string;
  mainCategoryName: string;
  descriptionValue: string;
  description?: string;
  authorName?: string;
  publisherName?: string;
  coverType: string;
  format?: string;
  writtenLanguageName?: string;
  contentLanguageName?: string;
  formBarcodeType: string;
  barcodeValue: string;
  pageCountValue: number;
  isNewBookChecked: boolean;
  hideFromWebAppChecked: boolean;
  isBestSellerChecked: boolean;
  warningQuantityValue: number;
};
