import React, { useState } from "react";
import Input from "../inputs/Input";
import EmojiPickerPopup from "../EmojiPickerPopup";
import type { ExpenseRequestType } from "../../features/expense/expenseSlice";
import { useTranslation } from "react-i18next";

interface AddExpenseFormProps {
  onAddExpense: (expense: ExpenseRequestType) => void;
}

const AddExpenseForm = ({
  onAddExpense,
}: AddExpenseFormProps): React.ReactNode => {
  const { t } = useTranslation();
  const [expense, setExpense] = useState<ExpenseRequestType>({
    category: "",
    amount: "",
    date: "",
    icon: undefined,
  });

  const handleChange = (key: string, value: string | undefined) =>
    setExpense({ ...expense, [key]: value });

  return (
    <div>
      <EmojiPickerPopup
        icon={expense.icon}
        onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
      />

      <Input
        value={expense.category}
        onChange={({ target }) => handleChange("category", target.value)}
        label={t("expense-category")}
        placeholder={t("rent-etc")}
        type="text"
      />

      <Input
        value={expense.amount}
        onChange={({ target }) => handleChange("amount", target.value)}
        label={t("amount")}
        placeholder=""
        type="number"
      />

      <Input
        value={expense.date}
        onChange={({ target }) => handleChange("date", target.value)}
        label={t("date")}
        placeholder=""
        type="date"
      />

      <div className="flex justify-end mt-6">
        <button
          className="add-btn add-btn-fill"
          type="button"
          onClick={() => onAddExpense(expense)}
        >
          {t("add-expense")}
        </button>
      </div>
    </div>
  );
};

export default AddExpenseForm;
