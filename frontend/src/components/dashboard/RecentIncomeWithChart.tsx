import React, { useEffect, useState } from "react";
import type { Transaction } from "../../features/dashboard/dashboardSlice";
import CustomPieChart from "../charts/CustomPieChart";
import { prepareIncomeChartData } from "../../utils/helper";
import { useTranslation } from "react-i18next";

interface RecentIncomeWithChartProps {
  data: Transaction[];
  totalIncome: number;
}

const COLORS = ["#875CF5", "#FA2C37", "#FF6900", "#4F39F6"];

const RecentIncomeWithChart = ({
  data,
  totalIncome,
}: RecentIncomeWithChartProps): React.ReactNode => {
  const { t } = useTranslation();
  const [chartData, setChartData] = useState<
    { name: string | undefined; amount: number }[]
  >([]);

  useEffect(() => {
    const result = prepareIncomeChartData(data);
    setChartData(result);
  }, [data]);

  return (
    <div className="card">
      <div className="flex items-center justify-center">
        <h5 className="text-lg">{t("last-60-days-income")}</h5>
      </div>

      <CustomPieChart
        data={chartData}
        label="Total Income"
        totalAmount={totalIncome.toString()}
        colors={COLORS}
        showTextAnchor
      />
    </div>
  );
};

export default RecentIncomeWithChart;
