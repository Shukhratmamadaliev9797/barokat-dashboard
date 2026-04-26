import { ONLINE_ORDER_ROWS_A } from './rows-a';
import { ONLINE_ORDER_ROWS_B } from './rows-b';

export type { OnlineOrderRow, OrderLine, OrderStatusTab } from './types';

export { ORDER_TABS, REGION_DISTRICTS } from './constants';

export {
  createNewOrderTemplate,
  formatDate,
  formatMoney,
  lineTotal,
} from './utils';

export const ONLINE_ORDER_ROWS = [
  ...ONLINE_ORDER_ROWS_A,
  ...ONLINE_ORDER_ROWS_B,
];
