import React from "react";
import type { Transaction } from "../../features/dashboard/dashboardSlice";
import { LuArrowRight } from "react-icons/lu";
import TransitionInfoCard from "../cards/TransitionInfoCard";
import { useTranslation } from "react-i18next";
import { convertToLocalDigits } from "../../utils/helper";

interface ExpenseTransactions {
  transactions: Transaction[];
  onSeeMore: () => void;
}

const ExpenseTransactions = ({
  transactions,
  onSeeMore,
}: ExpenseTransactions): React.ReactNode => {
  const { t } = useTranslation();
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">{t("recent-expense")}</h5>

        <button className="card-btn" onClick={onSeeMore}>
          {t("see-all")} <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6">
        {transactions.slice(0, 5).map((expense) => (
          <TransitionInfoCard
            key={expense._id}
            title={expense.category}
            icon={expense.icon}
            date={expense.date}
            amount={convertToLocalDigits(expense.amount)}
            type="expense"
            hideDeleteBtn
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseTransactions;
