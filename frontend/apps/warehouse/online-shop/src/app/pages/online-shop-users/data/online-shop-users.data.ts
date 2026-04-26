import type { UserFormState } from '../types/online-shop-users.types';

export const INITIAL_FORM: UserFormState = {
  inactive: false,
  phone: '',
  code: '0',
  customerName: '',
  priceType: 'Chakana',
  district: '',
  region: '',
  googleToken: '',
  email: '',
  google: '',
  isShop: false,
  date: '',
};
