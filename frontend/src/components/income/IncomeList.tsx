import React from "react";
import type { IncomeTransactionType } from "../../features/income/incomeSlice";
import { LuDownload } from "react-icons/lu";
import TransitionInfoCard from "../cards/TransitionInfoCard";
import { useTranslation } from "react-i18next";

interface IncomeListProps {
  transactions?: IncomeTransactionType[];
  onDelete: (id: string) => void;
  onDownload: () => void;
}

const IncomeList = ({
  transactions,
  onDelete,
  onDownload,
}: IncomeListProps): React.ReactNode => {
  const { t } = useTranslation();

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">{t("income-sources")}</h5>
        <button className="card-btn" onClick={onDownload}>
          <LuDownload className="text-base" /> {t("download")}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {transactions?.map((item) => (
          <TransitionInfoCard
            key={item._id}
            title={item.source}
            icon={item.icon}
            date={item.date}
            amount={item.amount}
            type="income"
            hideDeleteBtn={false}
            onDelete={() => onDelete(item._id)}
          />
        ))}
      </div>
    </div>
  );
};

export default IncomeList;
