import { describe, expect, it } from "vitest";
import { chartHistory, chartTicks } from "./chart-history";

const day = (d: number, h = 0, m = 0) => new Date(2026, 11, d, h, m).getTime();

describe("eixo temporal do patrimônio", () => {
  it("interrompe a linha nos dias sem registros e preserva pontos isolados", () => {
    const observed = [{ t: day(2, 14), value: 100 }, { t: day(5, 10), value: 110 }];
    const result = chartHistory(observed, day(1), day(6, 12));
    expect(result.gaps).toEqual([
      { start: day(1), end: day(1) },
      { start: day(3), end: day(4) },
      { start: day(6), end: day(6) },
    ]);
    expect(result.data.map((p) => p.value)).toEqual([null, 100, null, 110, null]);
    expect(result.isolated).toEqual(observed);
  });

  it("preserva zero real, inclui a virada do dia e exclui a âncora fora da janela", () => {
    const result = chartHistory([
      { t: day(1, 7), value: 345 },
      { t: day(1, 23, 58), value: 0 },
      { t: day(2, 0, 5), value: 23 },
    ], day(1, 8), day(2, 9));
    expect(result.gaps).toEqual([]);
    expect(result.data.map((p) => p.value)).toEqual([0, 23]);
  });

  it("distingue registro sem conversão de um valor na moeda escolhida", () => {
    const result = chartHistory([{ t: day(2, 14), value: null }], day(2), day(2, 20));
    expect(result.gaps).toEqual([{ start: day(2), end: day(2) }]);
    expect(result.count).toBe(0);
  });

  it("não chama de ausente a data da âncora anterior ao horário inicial", () => {
    const result = chartHistory([
      { t: day(2, 9), value: 100 },
      { t: day(3, 16), value: 120 },
    ], day(2, 10), day(3, 17));
    expect(result.gaps).toEqual([]);
    expect(result.data).toEqual([{ t: day(3, 16), value: 120 }]);
  });

  it("inclui as datas extremas e não repete datas no eixo diário", () => {
    expect(chartTicks(day(2, 14), day(5, 14)).ticks.at(0)).toBe(day(2, 14));
    expect(chartTicks(day(2, 14), day(5, 14)).ticks.at(-1)).toBe(day(5, 14));
    expect(chartTicks(day(2, 14), day(2, 16)).ticks).toHaveLength(1);
    const hourly = chartTicks(day(2, 14), day(3, 14), true);
    expect(hourly.format(hourly.ticks[0]!)).toBe("02/12 14:00");
    expect(hourly.format(hourly.ticks.at(-1)!)).toBe("03/12 14:00");
  });
});
