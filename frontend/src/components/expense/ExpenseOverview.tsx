import React, { useEffect, useState } from "react";
import type { ExpenseTransactionType } from "../../features/expense/expenseSlice";
import {
  currentLanguage,
  prepareExpenseLineChartData,
  type ExpenseLineChartItemType,
} from "../../utils/helper";
import { LuPlus } from "react-icons/lu";
import CustomLineChart from "../charts/CustomLineChart";
import { useTranslation } from "react-i18next";

interface ExpenseOverviewProps {
  transactions: ExpenseTransactionType[];
  onAddExpense: () => void;
}

const ExpenseOverview = ({
  transactions,
  onAddExpense,
}: ExpenseOverviewProps): React.ReactNode => {
  const { t } = useTranslation();
  const lang = currentLanguage();

  const [chartData, setChartData] = useState<ExpenseLineChartItemType[] | []>(
    []
  );

  useEffect(() => {
    const result = prepareExpenseLineChartData(transactions, lang);
    setChartData(result);
  }, [lang, transactions]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="">
          <h5 className="text-lg">{t("expense-overview")}</h5>
          <p className="text-xs text-gray-400 mt-0.5">
            {t("track-your-spendings")}
          </p>
        </div>

        <button className="add-btn" onClick={onAddExpense}>
          <LuPlus className="text-lg" /> {t("add-expense")}
        </button>
      </div>

      {chartData && chartData.length ? (
        <div className="mt-10">
          <CustomLineChart data={chartData} />
        </div>
      ) : null}
    </div>
  );
};

export default ExpenseOverview;
