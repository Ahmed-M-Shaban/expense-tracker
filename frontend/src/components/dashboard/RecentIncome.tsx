import React from "react";
import type { Transaction } from "../../features/dashboard/dashboardSlice";
import { LuArrowRight } from "react-icons/lu";
import TransitionInfoCard from "../cards/TransitionInfoCard";
import { useTranslation } from "react-i18next";

interface RecentIncomeProps {
  transactions: Transaction[] | undefined;
  onSeeMore: () => void;
}

const RecentIncome = ({
  transactions,
  onSeeMore,
}: RecentIncomeProps): React.ReactNode => {
  const { t } = useTranslation();

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">{t("recent-income")}</h5>

        <button className="card-btn" onClick={onSeeMore}>
          {t("see-all")} <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6">
        {transactions?.slice(0, 5)?.map((item) => (
          <TransitionInfoCard
            key={item._id}
            title={item.type === "expense" ? item.category : item.source}
            icon={item.icon}
            date={item.date}
            amount={item.amount}
            type="income"
            hideDeleteBtn
          />
        ))}
      </div>
    </div>
  );
};

export default RecentIncome;
