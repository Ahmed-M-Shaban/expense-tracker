import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";

import { BASE_URL } from "../utils/apiPaths";
import type { RootState } from "../app/store";
import { setCredentials } from "./auth/authSlice";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const token = state.auth.token;

    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result?.error?.status === 403 && api.endpoint !== "refresh") {
    const refreshTokenResult = await baseQuery(
      "/api/v1/auth/refresh",
      api,
      extraOptions,
    );

    if (
      refreshTokenResult?.data &&
      typeof refreshTokenResult.data === "object" &&
      "token" in refreshTokenResult.data
    ) {
      const token: string = (refreshTokenResult.data as { token: string })
        .token;

      api.dispatch(setCredentials({ accessToken: token }));

      result = await baseQuery(args, api, extraOptions);
    } else {
      if (refreshTokenResult?.error?.status === 403) {
        (refreshTokenResult.error.data as { message: string }).message =
          "Your session has expired.";
      }

      return refreshTokenResult;
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["USER", "INCOME_DETAILS", "EXPENSE_DETAILS"],

  endpoints: (_builder) => ({}),
});
