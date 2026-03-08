import React from "react";
import { useTranslation } from "react-i18next";
import moment from "moment/min/moment-with-locales";
import {
  LuTrash2,
  LuTrendingDown,
  LuTrendingUp,
  LuUtensils,
} from "react-icons/lu";
import { convertToLocalDigits, currentLanguage } from "../../utils/helper";

interface TransitionInfoCardProps {
  title?: string;
  icon: string;
  date: string;
  amount: number | string;
  type?: "income" | "expense";
  hideDeleteBtn: boolean;
  onDelete?: () => void;
}

const TransitionInfoCard = ({
  title,
  icon,
  date,
  amount,
  type,
  hideDeleteBtn,
  onDelete,
}: TransitionInfoCardProps): React.ReactNode => {
  const { t } = useTranslation();
  const lang = currentLanguage();
  const getAmountStyles = (): string =>
    type === "income" ? "bg-green-50 text-green-500" : "bg-red-50 text-red-500";

  return (
    <div className="group relative flex items-center gap-4 mt-2 p-3 rounded-lg hover:bg-gray-100/60">
      <div className="w-12 h-12 flex items-center justify-center text-xl text-gray-800 bg-gray-100 rounded-full">
        {icon ? (
          // <span className="flex w-6 h-6 items-center justify-center text-xl">
          //   {icon}
          // </span>
          <img src={icon} alt="icon" className="w-8 h-w-8" />
        ) : (
          <LuUtensils />
        )}
      </div>

      <div className="flex flex-1 items-center justify-between">
        <div>
          <p className="text-sm text-gray-700 font-medium">{title}</p>
          <p className="text-xs text-gray-400 mt-1">
            {moment(date).locale(lang).format("dddd D - M - YYYY")}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!hideDeleteBtn && (
            <button
              className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              onClick={onDelete}
            >
              <LuTrash2 size={18} />
            </button>
          )}

          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${getAmountStyles()}`}
          >
            <h6 className="text-xs font-medium">
              {type === "income" ? "+" : "-"} {convertToLocalDigits(amount)}{" "}
              {t("le")}
            </h6>
            {type === "income" ? <LuTrendingUp /> : <LuTrendingDown />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransitionInfoCard;
