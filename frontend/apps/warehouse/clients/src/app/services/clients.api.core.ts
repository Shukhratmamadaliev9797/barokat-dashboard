export type { ClientMutationResult } from './core/clients.core.types';

export { clientsApiBase } from './clients.api.shared';

export {
  fetchClientById,
  fetchClientHardDeleteCheck,
  fetchClientsList,
} from './core/clients.core.queries';

export {
  createClient,
  createClientWithResult,
  hardDeleteClient,
  updateClient,
  updateClientWithResult,
} from './core/clients.core.mutations';

