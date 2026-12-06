import { useId } from "react";
import { Area, AreaChart, CartesianGrid, ReferenceDot, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { C } from "@/components/charts";
import { chartHistory, chartTicks } from "@/lib/portfolio/chart-history";

const tooltipDate = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" });

interface SnapshotChartProps {
  history: ReturnType<typeof chartHistory>;
  from: number;
  to: number;
  hourly?: boolean;
  compact: (value: number) => string;
  format: (value: number) => string;
}

export function SnapshotChart({ history, from, to, hourly, compact, format }: SnapshotChartProps) {
  const gradient = useId();
  const { ticks, format: formatTick } = chartTicks(from, to, hourly);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={history.data} margin={{ top: 10, right: 23, left: 2, bottom: 0 }}>
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.accent} stopOpacity={0.30} />
            <stop offset="100%" stopColor={C.accent} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={C.grid} strokeDasharray="3 4" vertical={false} />
        <XAxis dataKey="t" type="number" scale="time" domain={[from, to]} ticks={ticks} interval="preserveStartEnd" minTickGap={12}
          stroke={C.muted} fontSize={11} tickLine={false} axisLine={false} tickFormatter={formatTick} allowDataOverflow />
        <YAxis stroke={C.muted} fontSize={11} tickLine={false} axisLine={false} width={53} domain={["auto", "auto"]} tickFormatter={compact} />
        <Tooltip contentStyle={{ background: "var(--color-surface-3)", border: "1px solid var(--color-line-strong)", borderRadius: 8, fontSize: 12 }}
          labelFormatter={(t) => tooltipDate.format(Number(t))} formatter={(value) => [format(Number(value)), "Patrimônio"]} />
        <Area dataKey="value" type="linear" stroke={C.accent} fill={`url(#${gradient})`} strokeWidth={2} connectNulls={false} isAnimationActive={false} />
        {history.isolated.map(({ t, value }) => value != null && <ReferenceDot key={t} x={t} y={value} r={3.5} fill={C.accent} stroke="var(--color-surface)" />)}
      </AreaChart>
    </ResponsiveContainer>
  );
}
