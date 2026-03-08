import toast from "react-hot-toast";
import { API_PATHS } from "../../utils/apiPaths";
import { apiSlice } from "../apiSlice";

export interface Transaction {
  _id: string;
  userId: string;
  icon: string;
  source?: string;
  category?: string;
  amount: number;
  date: string; // ISO date string
  type?: "income" | "expense"; // only present in recentTransactions
}

export interface IncomeExpenseData {
  total: number;
  transactions: Transaction[];
}

export interface DashboardData {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  last60DaysIncome: IncomeExpenseData;
  last30DaysExpense: IncomeExpenseData;
  recentTransactions: Transaction[];
}

export const dashbordSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getDashboardData: build.query<DashboardData, void>({
      query: () => ({
        url: API_PATHS.DASHBOARD.GET_DATA,
        method: "GET",
      }),

      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch (err) {
          const error = err as { error?: { data?: { message?: string } } };
          toast.error(
            error.error?.data?.message ||
              "something went wrong, please try again."
          );
        }
      },
    }),
  }),
});

export const { useGetDashboardDataQuery } = dashbordSlice;
