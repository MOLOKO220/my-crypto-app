"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface CryptoChartProps {
  data: { time: string; price: number }[];
}

export default function CryptoChart({ data }: CryptoChartProps) {
  return (
    <section className="w-[98vw] max-w-[1200px] h-[400px] rounded-[5px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ff0101ff" />

          <XAxis
            dataKey="time"
            tick={{ fontSize: 12, fill: "#eb2828ff" }}
            tickLine={false}
            axisLine={{ stroke: "#edededff" }}
          />

          <YAxis
            domain={["auto", "auto"]}
            tick={{ fontSize: 12, fill: "#ccc" }}
            tickLine={false}
            axisLine={{ stroke: "#555" }}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(49, 48, 48, 1)",
              border: "1px solid #d60f0fff",
              borderRadius: "8px",
              color: "#fff",
            }}
            labelStyle={{ color: "#ddd" }}
            itemStyle={{ color: "#25d319ff" }}
            formatter={(value: number) => `${value.toLocaleString()} $`}
          />

          <Line
            type="monotone"
            dataKey="price"
            stroke="#25d319ff"
            strokeWidth={1.5}
            dot={false}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
}
