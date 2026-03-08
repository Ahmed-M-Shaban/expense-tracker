import React, { useState } from "react";
import Input from "../inputs/Input";
import EmojiPickerPopup from "../EmojiPickerPopup";
import type { IncomeRequestType } from "../../features/income/incomeSlice";
import { useTranslation } from "react-i18next";

interface AddIncomeFormProps {
  onAddIncome: (income: IncomeRequestType) => void;
}

const AddIncomeForm = ({
  onAddIncome,
}: AddIncomeFormProps): React.ReactNode => {
  const { t } = useTranslation();

  const [income, setIncome] = useState<IncomeRequestType>({
    source: "",
    amount: "",
    date: "",
    icon: undefined,
  });

  const handleChange = (key: string, value: string | undefined) =>
    setIncome({ ...income, [key]: value });

  return (
    <div>
      <EmojiPickerPopup
        icon={income.icon}
        onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
      />

      <Input
        value={income.source}
        onChange={({ target }) => handleChange("source", target.value)}
        label={t("income-source")}
        placeholder={t("freelance-etc")}
        type="text"
      />

      <Input
        value={income.amount}
        onChange={({ target }) => handleChange("amount", target.value)}
        label={t("amount")}
        placeholder=""
        type="number"
      />

      <Input
        value={income.date}
        onChange={({ target }) => handleChange("date", target.value)}
        label={t("date")}
        placeholder=""
        type="date"
      />

      <div className="flex justify-end mt-6">
        <button
          className="add-btn add-btn-fill"
          type="button"
          onClick={() => onAddIncome(income)}
        >
          {t("add-income")}
        </button>
      </div>
    </div>
  );
};

export default AddIncomeForm;
