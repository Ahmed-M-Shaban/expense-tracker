import React from "react";
import CustomPieChart from "../charts/CustomPieChart";
import { useTranslation } from "react-i18next";
import { convertToLocalDigits } from "../../utils/helper";

interface FinanceOverviewProps {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
}

const COLORS = ["#875CF5", "#FA2C37", "#FF6900"];

const FinanceOverview = ({
  totalBalance,
  totalIncome,
  totalExpense,
}: FinanceOverviewProps): React.ReactNode => {
  const { t } = useTranslation();
  const balanceData = [
    { name: t("total-balance"), amount: totalBalance },
    { name: t("total-income"), amount: totalIncome },
    { name: t("total-expense"), amount: totalExpense },
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-center">
        <h5 className="text-lg">{t("financial-overview")}</h5>
      </div>

      <CustomPieChart
        data={balanceData}
        label={t("total-balance")}
        totalAmount={convertToLocalDigits(totalBalance)}
        colors={COLORS}
        showTextAnchor
      />
    </div>
  );
};

export default FinanceOverview;
