import type { ClientItem } from '../clients.api.types';

export type ClientMutationResult = {
  ok: boolean;
  item?: ClientItem;
  message?: string;
};

