import {
  createAppStore,
  createPersistor,
  createTypedHooks,
  authReducer,
} from '@frontend-nx2/store';
import { apiMiddleware, apiReducer, apiReducerPath } from '@frontend-nx2/api';
import appReducer from './slices/app-slice';

export const store = createAppStore({
  reducers: {
    app: appReducer,
    auth: authReducer,
    [apiReducerPath]: apiReducer,
  },
  persist: {
    key: 'smart-city-auth',
    whitelist: ['app'],
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(apiMiddleware),
});

export const persistor = createPersistor(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const { useAppDispatch, useAppSelector } = createTypedHooks<
  RootState,
  AppDispatch
>();
