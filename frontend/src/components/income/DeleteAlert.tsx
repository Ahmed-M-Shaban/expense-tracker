import React from "react";
import { useTranslation } from "react-i18next";

interface DeleteAlertProps {
  content: string;
  onDelete: () => void;
}

const DeleteAlert = ({
  content,
  onDelete,
}: DeleteAlertProps): React.ReactNode => {
  const { t } = useTranslation();

  return (
    <div>
      <p className="text-sm dark:text-white">{content}</p>

      <div className="flex justify-end mt-6">
        <button
          className="add-btn add-btn-fill"
          type="button"
          onClick={onDelete}
        >
          {t("delete")}
        </button>
      </div>
    </div>
  );
};

export default DeleteAlert;
