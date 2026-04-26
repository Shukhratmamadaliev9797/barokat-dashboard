export type BasicOption = {
  id: number;
  name?: string;
};

export type SupplierOption = {
  id: number;
  name: string;
  telephone?: string | null;
  address?: string | null;
};

export type BookUnit = 'gram' | 'dona' | 'qadoq';

export type CreateBookExtra = {
  marking?: string;
  unit?: BookUnit;
  productName?: string;
};

export type CategoryOption = {
  id: number;
  name?: string;
  children?: CategoryOption[];
};

export type CreatedResource = {
  endpoint: string;
  id: number;
};
