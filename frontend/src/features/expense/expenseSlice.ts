import toast from "react-hot-toast";
import { API_PATHS } from "../../utils/apiPaths";
import { apiSlice } from "../apiSlice";

export interface ExpenseTransactionType {
  _id: string;
  userId: string;
  icon: string;
  category: string;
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
  data: ExpenseTransactionType[];
}

export interface ExpenseRequestType {
  category: string;
  amount: string;
  date: string;
  icon: string | undefined;
}

const expenseSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    fetchExpenseDetails: build.query<ResponseType, number>({
      query: (pageNumber) => ({
        url: API_PATHS.EXPENSE.GET_ALL_EXPENSES(pageNumber),
        method: "GET",
      }),

      providesTags(_result, _error, _arg, _meta) {
        return ["EXPENSE_DETAILS"];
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

    addExpense: build.mutation<ExpenseTransactionType, ExpenseRequestType>({
      query: (expense) => ({
        url: API_PATHS.EXPENSE.ADD_EXPENSE,
        method: "POST",
        body: expense,
      }),

      invalidatesTags: ["EXPENSE_DETAILS"],

      async onQueryStarted(_queryArgument, { queryFulfilled }) {
        try {
          await toast.promise(queryFulfilled, {
            loading: "please wait...",
            success: "Expense added successfully.",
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

    deleteExpense: build.mutation<void, string>({
      query: (id) => ({
        url: API_PATHS.EXPENSE.DELETE_EXPENSE(id),
        method: "DELETE",
      }),

      invalidatesTags: ["EXPENSE_DETAILS"],

      async onQueryStarted(_queryArgument, { queryFulfilled }) {
        try {
          await toast.promise(queryFulfilled, {
            loading: "please wait...",
            success: "Expense deleted successfully.",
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

    // downloadExpense: build.mutation<Blob, void>({
    //   query: () => ({
    //     url: API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,
    //     method: "GET",
    //     // 👇 This tells RTK Query to treat the response as a Blob
    //     responseHandler: (response) => response.blob(),
    //   }),

    //   async onQueryStarted(_queryArgument, { queryFulfilled }) {
    //     try {
    //       const blob = await toast.promise(queryFulfilled, {
    //         loading: "please wait...",
    //         success: "Expense excel downloaded successfully.",
    //         error: (err) => {
    //           return (
    //             err.error?.data?.message ||
    //             "something went wrong, please try again."
    //           );
    //         },
    //       });

    //       const url = window.URL.createObjectURL(blob);
    //       const link = document.createElement("a");
    //       link.href = url;
    //       link.setAttribute("download", "expense_details.xlsx");
    //       document.body.appendChild(link);
    //       link.click();
    //       link.parentNode?.removeChild(link);
    //       window.URL.revokeObjectURL(url);
    //     } catch (err) {
    //       //
    //     }
    //   },
    // }),
  }),
});

export const {
  useFetchExpenseDetailsQuery,
  useAddExpenseMutation,
  useDeleteExpenseMutation,
  // useDownloadExpenseMutation,
} = expenseSlice;
