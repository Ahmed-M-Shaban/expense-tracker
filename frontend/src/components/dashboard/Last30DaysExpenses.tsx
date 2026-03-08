import React, { useEffect, useState } from "react";
import type { Transaction } from "../../features/dashboard/dashboardSlice";
import {
  currentLanguage,
  prepareExpenseBarChartData,
  type ChartDataItemType,
} from "../../utils/helper";
import CustomBarChart from "./CustomBarChart";
import { useTranslation } from "react-i18next";

interface Last30DaysExpensesProps {
  transactions: Transaction[];
}

const Last30DaysExpenses = ({
  transactions,
}: Last30DaysExpensesProps): React.ReactNode => {
  const { t } = useTranslation();
  const lang = currentLanguage();
  const [chartData, setChartData] = useState<ChartDataItemType[]>([]);

  useEffect(() => {
    const result = prepareExpenseBarChartData(transactions, lang);
    setChartData(result);
  }, [lang, transactions]);

  return (
    <div className="card col-span-1">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">{t("last-30-days-expense")}</h5>
      </div>

      <CustomBarChart data={chartData} />
    </div>
  );
};

export default Last30DaysExpenses;
