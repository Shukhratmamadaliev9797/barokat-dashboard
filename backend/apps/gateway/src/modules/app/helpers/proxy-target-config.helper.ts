import type { ConfigService } from '@nestjs/config';
import type { ProxyTarget } from '../contracts/proxy-target.contract';

export type ProxyBaseUrls = Record<ProxyTarget, string>;

export function buildProxyBaseUrls(config: ConfigService): ProxyBaseUrls {
  const appBaseUrl = config.get<string>('APP_SERVICE_URL') ?? 'http://localhost:5000';
  const onlineShopBaseUrl =
    config.get<string>('ONLINE_SHOP_SERVICE_URL') ?? 'http://localhost:6011';

  return {
    app: appBaseUrl,
    branch: config.get<string>('BRANCH_SERVICE_URL') ?? 'http://localhost:6010',
    branchUser: config.get<string>('BRANCH_USER_SERVICE_URL') ?? 'http://localhost:6014',
    branchInventory:
      config.get<string>('BRANCH_INVENTORY_SERVICE_URL') ?? 'http://localhost:6017',
    branchInspection:
      config.get<string>('BRANCH_INSPECTION_SERVICE_URL') ?? 'http://localhost:6018',
    branchMovements:
      config.get<string>('BRANCH_MOVEMENTS_SERVICE_URL') ??
      config.get<string>('BRANCH_USER_SERVICE_URL') ??
      'http://localhost:6015',
    suppliers: config.get<string>('SUPPLIERS_SERVICE_URL') ?? 'http://localhost:6013',
    clients:
      config.get<string>('CLIENTS_SERVICE_URL') ??
      config.get<string>('CLIENTS_SUPPLIERS_SERVICE_URL') ??
      'http://localhost:6005',
    workers: config.get<string>('WORKERS_SERVICE_URL') ?? appBaseUrl,
    mainWarehouse:
      config.get<string>('MAIN_WAREHOUSE_SERVICE_URL') ?? 'http://localhost:6004',
    pos: config.get<string>('POS_SERVICE_URL') ?? 'http://localhost:6008',
    branchPos:
      config.get<string>('BRANCH_POS_SERVICE_URL') ??
      config.get<string>('POS_SERVICE_URL') ??
      'http://localhost:6016',
    coreSettings:
      config.get<string>('CORE_SETTINGS_SERVICE_URL') ?? 'http://localhost:6009',
    onlineShop: onlineShopBaseUrl,
    onlineOrders:
      config.get<string>('ONLINE_ORDERS_SERVICE_URL') ??
      onlineShopBaseUrl ??
      'http://localhost:6012',
    inspection: config.get<string>('INSPECTION_SERVICE_URL') ?? 'http://localhost:6012',
  };
}
