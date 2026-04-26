export type OnlineShopUserRow = {
  id: number;
  code: string;
  name: string;
  phone: string;
  priceType: 'chakana' | 'ulgurji';
  district: string;
  region: string;
  email: string;
  storeUser: boolean;
  registeredAt: string;
};

export type UserFormState = {
  inactive: boolean;
  phone: string;
  code: string;
  customerName: string;
  priceType: string;
  district: string;
  region: string;
  googleToken: string;
  email: string;
  google: string;
  isShop: boolean;
  date: string;
};
