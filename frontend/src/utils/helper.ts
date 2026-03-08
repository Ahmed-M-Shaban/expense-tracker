import type { ReactNode } from "react";
import type { Transaction } from "../features/dashboard/dashboardSlice";
import moment from "moment/min/moment-with-locales";

export const LANGUAGES = [
  { label: "عربي", code: "ar" },
  { label: "English", code: "en" },
];

export const currentLanguage = (): string =>
  localStorage.getItem("i18nextLng") || "ar";

export const validateEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const getInitials = (name: string): ReactNode => {
  if (!name) return "";

  const words = name.split(" ");
  let initials = "";

  for (let i = 0; i < Math.min(words.length, 2); i++) {
    initials += words[i][0];
  }

  return initials.toUpperCase();
};

export const addThousandsSeparator = (num: number): string => {
  if (num === null || isNaN(num)) return "";

  const [integerPart, fractionalPart] = num.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return fractionalPart
    ? `${formattedInteger}.${fractionalPart}`
    : `${formattedInteger}`;
};

export interface ChartDataItemType {
  category?: string;
  amount: number;
}

export const prepareExpenseBarChartData = (
  transactions: Transaction[],
  lang: string
): ChartDataItemType[] => {
  const chartData = transactions.map((item) => ({
    category: item.category,
    amount: item.amount,
    month: moment(item.date).locale(lang).format("Do MMM"),
  }));

  return chartData;
};

export const prepareIncomeChartData = (
  transactions: Transaction[]
): { name: string | undefined; amount: number }[] => {
  const chartData = transactions?.map((item) => ({
    name: item?.source,
    amount: item?.amount,
  }));

  return chartData;
};

export interface IncomeChartItemType {
  name?: string;
  amount: number;
}
export const prepareIncomeBarChartData = (
  transactions: Transaction[],
  lang: string
) => {
  const sortedData = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const chartData = sortedData.map((item) => ({
    month: moment(item.date).locale(lang).format("Do MMM"),
    amount: item.amount,
    source: item.source,
  }));

  return chartData;
};

export interface ExpenseLineChartItemType {
  name?: string;
  amount: number;
}
export const prepareExpenseLineChartData = (
  transactions: Transaction[],
  lang: string
) => {
  const sortedData = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const chartData = sortedData.map((item) => ({
    month: moment(item.date).locale(lang).format("Do MMM"),
    amount: item.amount,
    category: item.category,
  }));

  return chartData;
};

export const convertToLocalDigits = (input: string | number): string => {
  const lang: string = currentLanguage() || "ar";

  const arabicDigits: string[] = [
    "٠",
    "١",
    "٢",
    "٣",
    "٤",
    "٥",
    "٦",
    "٧",
    "٨",
    "٩",
  ];

  return input.toString().replace(/\d/g, (digit: string): string => {
    if (lang === "ar") {
      return arabicDigits[Number(digit)];
    }
    return digit;
  });
};
