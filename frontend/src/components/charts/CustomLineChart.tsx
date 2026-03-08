import React from "react";
import {
  convertToLocalDigits,
  type ChartDataItemType,
} from "../../utils/helper";
import {
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipProps,
  AreaChart,
  Area,
} from "recharts";
import { useTranslation } from "react-i18next";

interface CustomBarChartProps {
  data: ChartDataItemType[];
}

interface CustomToolTipProps {
  active?: boolean;
  payload?: TooltipProps<string, string>["payload"];
}

const CustomLineChart = ({ data }: CustomBarChartProps): React.ReactNode => {
  const { t } = useTranslation();
  const CustomToolTip = ({ active, payload }: CustomToolTipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white shadow-md rounded-lg p-2 border border-gray-300">
          <p className="text-xs font-semibold text-purple-800 mb-1">
            {payload[0].payload.category}
          </p>
          <p className="text-sm text-gray-600">
            {t("amount")}:{" "}
            <span className="text-sm font-medium text-gray-900">
              {convertToLocalDigits(payload[0].payload.amount)} {t("le")}
            </span>
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="bg-white mt-6">
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#875cf5" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#875cf5" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="none" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: "#555" }}
            stroke="none"
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#555" }}
            stroke="none"
            tickFormatter={(value) => convertToLocalDigits(value)}
            tickMargin={20}
          />
          <Tooltip content={CustomToolTip} />

          <Area
            type="monotone"
            dataKey="amount"
            stroke="#875cf5"
            fill="url(#incomeGradient)"
            strokeWidth={3}
            dot={{ r: 3, fill: "#ab8df8" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChart;
