import { apiSlice } from "../apiSlice";
import { API_PATHS } from "../../utils/apiPaths";
import { logOut, setCredentials } from "./authSlice";
import toast from "react-hot-toast";

interface LoginCredentials {
  email: string;
  password: string;
}

interface AuthResponse {
  token: string;
}

interface UserObject {
  _id: string;
  fullName: string;
  email: string;
  profileImage: string;
  role: string;
  active: boolean;
}

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginCredentials>({
      query: (credentials) => ({
        url: API_PATHS.AUTH.LOGIN,
        method: "POST",
        body: credentials,
      }),

      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await toast.promise(queryFulfilled, {
            loading: "please wait...",
            success: "welcome back",
            error: (err) => {
              return (
                err.error?.data?.message ||
                "something went wrong, please try again."
              );
            },
          });

          const { token: accessToken } = data;
          dispatch(setCredentials({ accessToken }));
        } catch (error) {
          // toast.error("");
        }
      },
    }),

    signup: builder.mutation<AuthResponse, FormData>({
      query: (credentials) => ({
        url: API_PATHS.AUTH.SIGNUP,
        method: "POST",
        body: credentials,
      }),

      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await toast.promise(queryFulfilled, {
            loading: "please wait...",
            success: "welcome back",
            error: (err) => {
              return (
                err.error?.data?.message ||
                "something went wrong, please try again."
              );
            },
          });
          const { token: accessToken } = data;
          dispatch(setCredentials({ accessToken }));
        } catch (error) {
          // toast.error()
        }
      },
    }),

    getUserInfo: builder.query<UserObject, string>({
      query: () => ({
        url: API_PATHS.AUTH.GET_USER_INFO,
        method: "GET",
      }),

      providesTags: ["USER"],
    }),

    refresh: builder.mutation<AuthResponse, void>({
      query: () => ({
        url: API_PATHS.AUTH.REFRESH,
        method: "GET",
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const { token: accessToken } = data;
          dispatch(setCredentials({ accessToken }));
        } catch (error) {
          // handleError(error);
        }
      },
    }),

    sendLogout: builder.mutation<void, void>({
      query: () => ({
        url: API_PATHS.AUTH.LOGOUT,
        method: "POST",
      }),

      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await toast.promise(queryFulfilled, {
            loading: "please wait...",
            success: "Logged out successfully",
            error: (err) => {
              return err.error?.data?.message || "something went wrong.";
            },
          });

          dispatch(logOut());
          setTimeout(() => {
            //  The resetApiState utility function clears all cached data, error states, and request statuses associated with the API slice
            dispatch(apiSlice.util.resetApiState());
            ///////////////////////////////////////////
            // dispatch(authApiSlice.util.invalidateTags(["USER"]));
            // dispatch(cartApiSlice.util.invalidateTags(["Cart"]));
            // dispatch(wishlistSlice.util.invalidateTags(["Wishlist"]));
          }, 1500);
        } catch (error) {
          //
        }
      },
    }),
  }),
});

export const {
  useLoginMutation,
  useSignupMutation,
  useGetUserInfoQuery,
  useRefreshMutation,
  useSendLogoutMutation,
} = authApiSlice;
