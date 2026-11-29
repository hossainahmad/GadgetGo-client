"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatPrice } from "@/lib/format";

const INK = "#0e1116";
const SIGNAL = "#ff4d1c";
const GRID = "#dfdcd4";
const STEEL = "#6b7178";

export interface MonthlyPoint {
  month: string;
  [key: string]: number | string;
}

function monthLabel(month: string) {
  const [year, index] = month.split("-").map(Number);
  if (!year || !index) return month;
  return new Date(year, index - 1, 1).toLocaleString("en-US", {
    month: "short",
  });
}

const axisTick = {
  fill: STEEL,
  fontSize: 10,
  fontFamily: "var(--font-jetbrains)",
};

const tooltipContentStyle = {
  background: "#ffffff",
  border: `1px solid ${GRID}`,
  borderRadius: 0,
  padding: "8px 10px",
  boxShadow: "none",
  fontFamily: "var(--font-jetbrains)",
  fontSize: 11,
};

const tooltipLabelStyle = {
  color: STEEL,
  textTransform: "uppercase" as const,
  letterSpacing: "0.1em",
  fontSize: 9,
};

export function AnalyticsChart({
  data,
  dataKey,
  seriesLabel,
  kind = "area",
  currency = false,
}: {
  data: MonthlyPoint[];
  dataKey: string;
  seriesLabel: string;
  kind?: "area" | "bar";
  currency?: boolean;
}) {
  const formatValue = (value: number) =>
    currency ? formatPrice(value) : value.toLocaleString("en-US");

  const yTickFormatter = (value: number) =>
    currency ? `$${Math.round(value).toLocaleString("en-US")}` : String(value);

  const shared = {
    data,
    margin: { top: 8, right: 8, bottom: 0, left: -8 },
  };

  const axes = (
    <>
      <CartesianGrid stroke={GRID} strokeDasharray="2 4" vertical={false} />
      <XAxis
        dataKey="month"
        tickFormatter={monthLabel}
        tick={axisTick}
        tickLine={false}
        axisLine={{ stroke: GRID }}
        interval="preserveStartEnd"
        minTickGap={12}
      />
      <YAxis
        tick={axisTick}
        tickLine={false}
        axisLine={false}
        width={52}
        allowDecimals={false}
        tickFormatter={yTickFormatter}
      />
      <Tooltip
        cursor={{ stroke: GRID, strokeWidth: 1 }}
        contentStyle={tooltipContentStyle}
        labelStyle={tooltipLabelStyle}
        labelFormatter={(value) => monthLabel(String(value))}
        formatter={(value) => [formatValue(Number(value)), seriesLabel]}
      />
    </>
  );

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        {kind === "bar" ? (
          <BarChart {...shared}>
            {axes}
            <Bar dataKey={dataKey} fill={INK} maxBarSize={22} radius={[2, 2, 0, 0]} />
          </BarChart>
        ) : (
          <AreaChart {...shared}>
            <defs>
              <linearGradient id={`gg-fill-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={SIGNAL} stopOpacity={0.22} />
                <stop offset="100%" stopColor={SIGNAL} stopOpacity={0} />
              </linearGradient>
            </defs>
            {axes}
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={SIGNAL}
              strokeWidth={1.5}
              fill={`url(#gg-fill-${dataKey})`}
              activeDot={{ r: 3, fill: SIGNAL, stroke: "#ffffff" }}
            />
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
