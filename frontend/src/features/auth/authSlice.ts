import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";

export interface TokenState {
  token: string | null;
}

const initialState: TokenState = {
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ accessToken: string | null }>
    ) => {
      const { accessToken } = action.payload;
      state.token = accessToken;
    },

    logOut: (state) => {
      state.token = null;
    },
  },
});

export default authSlice.reducer;
export const { setCredentials, logOut } = authSlice.actions;
export const selectCurrentToken = (state: RootState) => state.auth.token;
