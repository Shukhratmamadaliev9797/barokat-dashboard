import {
  persistReducer,
  persistStore,
  type PersistConfig,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import type { Reducer } from 'redux';
import type { Store } from 'redux';

export type PersistSettings = Omit<
  PersistConfig<Record<string, unknown>>,
  'storage'
> & {
  key: string;
};

export function createPersistedReducer(
  reducer: Reducer<Record<string, unknown>>,
  settings: PersistSettings,
) {
  return persistReducer({ ...settings, storage }, reducer);
}

export function createPersistor(store: Store) {
  return persistStore(store);
}
