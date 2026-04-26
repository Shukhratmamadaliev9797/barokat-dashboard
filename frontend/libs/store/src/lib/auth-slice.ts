import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '@frontend-nx2/interfaces';
import { buildPermissionKeys, isSuperAdmin } from '@frontend-nx2/shared';

export type AuthState = {
  user: User | null;
  permissionKeys: string[];
  isSuperAdmin: boolean;
};

const initialState: AuthState = {
  user: null,
  permissionKeys: [],
  isSuperAdmin: false,
};

export type AuthPayload = {
  user: User;
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<AuthPayload>) {
      state.user = action.payload.user;
      state.permissionKeys = buildPermissionKeys(
        action.payload.user.permissions,
      );
      state.isSuperAdmin = isSuperAdmin(action.payload.user);
    },
    clearAuth(state) {
      state.user = null;
      state.permissionKeys = [];
      state.isSuperAdmin = false;
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export const authReducer = authSlice.reducer;
