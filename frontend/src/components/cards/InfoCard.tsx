import { type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { convertToLocalDigits } from "../../utils/helper";

interface InfoCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  color: string;
}

const InfoCard = ({ icon, label, value, color }: InfoCardProps): ReactNode => {
  const { t } = useTranslation();
  return (
    <div className="flex gap-6 bg-white p-6 rounded-2xl shadow-md shadow-gray-100 border border-gray-200/50">
      <div
        className={`w-14 h-14 flex items-center justify-center text-[26px] text-white ${color} rounded-full drop-shadow-xl`}
      >
        {icon}
      </div>
      <div>
        <h6 className="text-sm text-gray-500 mb-1">{label}</h6>
        <span className="text-[22px]">
          {convertToLocalDigits(value)} {t("le")}
        </span>
      </div>
    </div>
  );
};

export default InfoCard;
