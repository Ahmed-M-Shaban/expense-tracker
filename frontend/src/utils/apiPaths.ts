import.meta.env;

// export const BASE_URL: string = "https://badly-valued-marmot.ngrok-free.app";
export const BASE_URL: string = import.meta.env.VITE_BACKEND_BASE_URL || "aaa";
console.log(BASE_URL);

export const API_PATHS = {
  AUTH: {
    LOGIN: "/api/v1/auth/login",
    SIGNUP: "/api/v1/auth/register",
    GET_USER_INFO: "/api/v1/auth/get-user-info",
    REFRESH: "/api/v1/auth/refresh",
    LOGOUT: "/api/v1/auth/logout",
  },
  DASHBOARD: {
    GET_DATA: "/api/v1/dashboard",
  },
  INCOME: {
    ADD_INCOME: "/api/v1/income",
    GET_ALL_INCOMES: (page = 1) =>
      `/api/v1/income?limit=2000000&page=${page}&sort=-date`,
    DELETE_INCOME: (incomeId: string) => `/api/v1/income/${incomeId}`,
    DOWNLOAD_INCOME: "/api/v1/income/downloadexcel",
  },
  EXPENSE: {
    ADD_EXPENSE: "/api/v1/expense",
    GET_ALL_EXPENSES: (page = 1) =>
      `/api/v1/expense?limit=2000000&page=${page}&sort=-date`,
    DELETE_EXPENSE: (expenseId: string) => `/api/v1/expense/${expenseId}`,
    DOWNLOAD_EXPENSE: "/api/v1/expense/downloadexcel",
  },
};
