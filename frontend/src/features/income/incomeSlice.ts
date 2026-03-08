import toast from "react-hot-toast";
import { API_PATHS } from "../../utils/apiPaths";
import { apiSlice } from "../apiSlice";

export interface IncomeTransactionType {
  _id: string;
  userId: string;
  icon: string;
  source: string;
  amount: number;
  date: string; // ISO date string
}

interface ResponseType {
  length: number;
  pagination: {
    currentPage: number;
    limit: number;
    numberOfPages: number;
    next: number;
    previous: number;
  };
  data: IncomeTransactionType[];
}

export interface IncomeRequestType {
  source: string;
  amount: string;
  date: string;
  icon: string | undefined;
}

const incomeSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    fetchIncomeDetails: build.query<ResponseType, number>({
      query: (pageNumber) => ({
        url: API_PATHS.INCOME.GET_ALL_INCOMES(pageNumber),
        method: "GET",
      }),

      providesTags(_result, _error, _arg, _meta) {
        return ["INCOME_DETAILS"];
      },

      // serializeQueryArgs: ({ queryArgs }) => {
      //   return queryArgs;
      // },

      // merge: (cachedData, responseData) => {
      //   cachedData.length = responseData.length;
      //   cachedData.pagination = responseData.pagination;
      //   cachedData.data.push(...responseData.data);
      // },

      // forceRefetch: ({ currentArg, previousArg }) => {
      //   return (currentArg || 1) > (previousArg || 1);
      // },
    }),

    addIncome: build.mutation<IncomeTransactionType, IncomeRequestType>({
      query: (income) => ({
        url: API_PATHS.INCOME.ADD_INCOME,
        method: "POST",
        body: income,
      }),

      invalidatesTags: ["INCOME_DETAILS"],

      async onQueryStarted(_queryArgument, { queryFulfilled }) {
        try {
          await toast.promise(queryFulfilled, {
            loading: "please wait...",
            success: "Income added successfully.",
            error: (err) => {
              return (
                err.error?.data?.message ||
                "something went wrong, please try again."
              );
            },
          });
        } catch (err) {
          //
        }
      },
    }),

    deleteIncome: build.mutation<void, string>({
      query: (id) => ({
        url: API_PATHS.INCOME.DELETE_INCOME(id),
        method: "DELETE",
      }),

      invalidatesTags: ["INCOME_DETAILS"],

      async onQueryStarted(_queryArgument, { queryFulfilled }) {
        try {
          await toast.promise(queryFulfilled, {
            loading: "please wait...",
            success: "Income deleted successfully.",
            error: (err) => {
              return (
                err.error?.data?.message ||
                "something went wrong, please try again."
              );
            },
          });
        } catch (err) {
          //
        }
      },
    }),
  }),
});

export const {
  useFetchIncomeDetailsQuery,
  useAddIncomeMutation,
  useDeleteIncomeMutation,
} = incomeSlice;
