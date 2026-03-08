import React from "react";
import type { ExpenseTransactionType } from "../../features/expense/expenseSlice";
import { LuDownload } from "react-icons/lu";
import TransitionInfoCard from "../cards/TransitionInfoCard";
import { useTranslation } from "react-i18next";

interface ExpenseListProps {
  transactions?: ExpenseTransactionType[];
  onDelete: (id: string) => void;
  onDownload: () => void;
}

const ExpenseList = ({
  transactions,
  onDelete,
  onDownload,
}: ExpenseListProps): React.ReactNode => {
  const { t } = useTranslation();

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">{t("expense-categories")}</h5>
        <button className="card-btn" onClick={onDownload}>
          <LuDownload className="text-base" /> {t("download")}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {transactions?.map((item) => (
          <TransitionInfoCard
            key={item._id}
            title={item.category}
            icon={item.icon}
            date={item.date}
            amount={item.amount}
            type="expense"
            hideDeleteBtn={false}
            onDelete={() => onDelete(item._id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;
