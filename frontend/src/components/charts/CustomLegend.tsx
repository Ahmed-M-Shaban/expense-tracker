import React from "react";
import type { LegendProps } from "recharts";

interface CustomLegendProps {
  payload?: LegendProps["payload"];
}

const CustomLegend = ({ payload }: CustomLegendProps): React.ReactNode => {
  if (!payload) return null;
  return (
    <div className="flex flex-wrap justify-center gap-2 mt-4 space-x-6">
      {payload.map((entry, index) => (
        <div key={`legend-${index}`} className="flex items-center space-x-2">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          ></div>
          <span className="text-xs text-gray-700 font-medium">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CustomLegend;
