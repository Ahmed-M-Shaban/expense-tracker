import React, { useEffect, useState } from "react";
import type { IncomeTransactionType } from "../../features/income/incomeSlice";
import {
  currentLanguage,
  prepareIncomeBarChartData,
  type IncomeChartItemType,
} from "../../utils/helper";
import { LuPlus } from "react-icons/lu";
import CustomBarChart from "../dashboard/CustomBarChart";
import { useTranslation } from "react-i18next";

interface IncomeOverviewProps {
  transactions: IncomeTransactionType[];
  onAddIncome: () => void;
}

const IncomeOverview = ({
  transactions,
  onAddIncome,
}: IncomeOverviewProps): React.ReactNode => {
  const { t } = useTranslation();
  const lang = currentLanguage();
  const [chartData, setChartData] = useState<IncomeChartItemType[] | []>([]);

  useEffect(() => {
    const result = prepareIncomeBarChartData(transactions, lang);
    setChartData(result);
  }, [lang, transactions]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="">
          <h5 className="text-lg">{t("income-overview")}</h5>
          <p className="text-xs text-gray-400 mt-0.5">
            {t("track-your-earnings")}
          </p>
        </div>

        <button className="add-btn" onClick={onAddIncome}>
          <LuPlus className="text-lg" /> {t("add-income")}
        </button>
      </div>

      {chartData && chartData.length ? (
        <div className="mt-10">
          <CustomBarChart data={chartData} />
        </div>
      ) : null}
    </div>
  );
};

export default IncomeOverview;
