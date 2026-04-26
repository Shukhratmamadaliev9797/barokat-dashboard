import type {
  ClientHardDeleteCheckResponse,
  ClientItem,
} from '../../../services/clients.api';

export type DeleteFlowState = {
  deleteTarget: ClientItem | null;
  deleteCheck: ClientHardDeleteCheckResponse | null;
  isDeleteCheckLoading: boolean;
  showDeleteBlockedModal: boolean;
  isDeleting: boolean;
};
