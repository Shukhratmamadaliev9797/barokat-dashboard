export type CategoryApiRow = {
  id: number;
  name: string;
  slug: string;
  itemType: string;
  isHomeVisible?: boolean;
  parentId?: number | null;
  createdAt: string;
  children?: CategoryApiRow[];
};

export type CategoryRow = {
  id: number;
  name: string;
  slug: string;
  itemType: string;
  isHomeVisible: boolean;
  parentId?: number | null;
  parentName: string;
  linkedCount: number;
  childrenCount: number;
  createdAt: string;
  children?: CategoryRow[];
};

export type CategoryForm = {
  mainName: string;
  subNames: string[];
  itemType: 'book' | 'product';
};

export type CategoryEditForm = {
  mainName: string;
  itemType: 'book' | 'product';
  subItems: Array<{ id?: number; name: string }>;
};

export type VisibleCategoryRow = CategoryRow & {
  isChild: boolean;
  depth: number;
  hasChildren: boolean;
};
