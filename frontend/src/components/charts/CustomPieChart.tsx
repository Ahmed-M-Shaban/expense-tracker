import React from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import CustomToolTip from "./CustomToolTip";
import CustomLegend from "./CustomLegend";
import { useTranslation } from "react-i18next";
import { convertToLocalDigits } from "../../utils/helper";

interface CustomPieChartProps {
  data: { name: string | undefined; amount: number }[];
  label: string;
  totalAmount: string;
  colors: string[];
  showTextAnchor: boolean;
}

const CustomPieChart = ({
  data,
  label,
  totalAmount,
  colors,
  showTextAnchor,
}: CustomPieChartProps): React.ReactNode => {
  const { t } = useTranslation();
  return (
    <ResponsiveContainer width="100%" height={380}>
      <PieChart>
        <Pie
          data={data}
          nameKey="name"
          dataKey="amount"
          cx="50%" // Center of the pie chart (X/Y axis) — "50%" centers it in the container.
          cy="50%"
          outerRadius={130} //  Defines the thickness of the ring. This creates a donut chart look.
          innerRadius={100}
          labelLine={false} //  Removes connecting lines between pie slices and labels.
        >
          {data.map((_entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip content={CustomToolTip} />
        <Legend content={CustomLegend} />

        {showTextAnchor && (
          <text
            x="50%"
            y="50%"
            dy={-25}
            textAnchor="middle"
            fill="#666"
            fontSize="14px"
          >
            {label}
          </text>
        )}
        {showTextAnchor && (
          <text
            x="50%"
            y="50%"
            dy={8}
            textAnchor="middle"
            fill="#333"
            fontSize="24px"
            fontWeight="semi-bold"
          >
            {convertToLocalDigits(totalAmount)} {t("le")}
          </text>
        )}
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CustomPieChart;
