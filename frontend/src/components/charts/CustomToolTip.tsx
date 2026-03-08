import React from "react";
import { useTranslation } from "react-i18next";
import type { TooltipProps } from "recharts";
import { convertToLocalDigits } from "../../utils/helper";

interface CustomToolTipProps {
  active?: boolean;
  payload?: TooltipProps<string, string>["payload"];
}

const CustomToolTip = ({
  active,
  payload,
}: CustomToolTipProps): React.ReactNode => {
  const { t } = useTranslation();
  if (active && payload && payload.length) {
    return (
      <div className="bg-white shadow-md rounded-lg p-2 border border-gray-300">
        <p className="text-xs font-semibold text-purple-800 mb-1">
          {payload[0].name}
        </p>
        <p className="text-sm text-gray-600">
          {t("amount")}:{" "}
          <span className="text-sm font-medium text-gray-900">
            {convertToLocalDigits(payload[0].value || 0)} {t("le")}
          </span>
        </p>
      </div>
    );
  }

  return null;
};

export default CustomToolTip;
