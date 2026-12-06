export interface ChartSnapshot {
  t: number;
  value: number | null;
}

const calendarDay = (t: number) => {
  const day = new Date(t);
  day.setHours(0, 0, 0, 0);
  return day.getTime();
};

const nextDay = (t: number) => {
  const day = new Date(t);
  day.setDate(day.getDate() + 1);
  return day.getTime();
};

/** Mantém as observações reais e interrompe a linha em dias sem valor exibível. */
export function chartHistory(points: readonly ChartSnapshot[], from: number, to: number) {
  const inRange = points.filter((p) => p.t >= from && p.t <= to);
  const observations = inRange.filter((p) => p.value != null);
  const days = new Set(points.filter((p) => p.value != null && p.t <= to).map((p) => calendarDay(p.t)));
  const gaps: { start: number; end: number }[] = [];
  let gap: (typeof gaps)[number] | undefined;
  for (let day = calendarDay(from); day <= calendarDay(to); day = nextDay(day)) {
    if (days.has(day)) {
      gap = undefined;
    } else if (gap) {
      gap.end = day;
    } else {
      gap = { start: day, end: day };
      gaps.push(gap);
    }
  }
  const data = [...inRange, ...gaps.map(({ start }) => ({ t: Math.max(start, from), value: null }))]
    .sort((a, b) => a.t - b.t);
  const isolated = data.filter((p, i) => p.value != null && data[i - 1]?.value == null && data[i + 1]?.value == null);
  return { data, gaps, isolated, count: observations.length };
}

const dateLabel = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" });
const hourLabel = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });
const shortDate = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" });

/** Os extremos são sempre candidatos a rótulo, mesmo com poucos registros. */
export function chartTicks(from: number, to: number, hourly = false) {
  const tickLabel = to - from >= 365 * 86400e3 ? shortDate : dateLabel;
  const format = (t: number) => hourly
    ? `${dateLabel.format(t)} ${hourLabel.format(t)}`
    : tickLabel.format(t);
  const ticks = new Map<string, number>();
  for (let i = 0; i < 5; i++) {
    const t = Math.round(from + (to - from) * i / 4);
    const label = format(t);
    if (!ticks.has(label) || (i === 4 && ticks.get(label) !== from)) ticks.set(label, t);
  }
  return { ticks: [...ticks.values()], format };
}
