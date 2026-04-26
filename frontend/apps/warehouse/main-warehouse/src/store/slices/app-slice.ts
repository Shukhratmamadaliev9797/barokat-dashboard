import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type AppState = {
  appName: string;
  ready: boolean;
};

const initialState: AppState = {
  appName: 'main-warehouse',
  ready: false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setReady(state, action: PayloadAction<boolean>) {
      state.ready = action.payload;
    },
  },
});

export const { setReady } = appSlice.actions;
export default appSlice.reducer;
