import {
  configureStore,
  type ConfigureStoreOptions,
  type ReducersMapObject,
} from '@reduxjs/toolkit';
import { combineReducers, type Reducer } from 'redux';
import { createPersistedReducer, type PersistSettings } from './persist.js';

export type CreateAppStoreOptions = {
  reducers: ReducersMapObject;
  persist?: PersistSettings;
  middleware?: ConfigureStoreOptions['middleware'];
  preloadedState?: ConfigureStoreOptions['preloadedState'];
};

export function createAppStore({
  reducers,
  persist,
  middleware,
  preloadedState,
}: CreateAppStoreOptions) {
  const baseReducer = combineReducers(reducers);
  const reducer = persist
    ? createPersistedReducer(
        baseReducer as Reducer<Record<string, unknown>>,
        persist,
      )
    : (baseReducer as Reducer<Record<string, unknown>>);
  const defaultMiddleware: ConfigureStoreOptions['middleware'] = (
    getDefaultMiddleware,
  ) => getDefaultMiddleware({ serializableCheck: false });

  return configureStore({
    reducer,
    preloadedState,
    middleware: middleware ?? defaultMiddleware,
  });
}
