import type { chartHistory } from "@/lib/portfolio/chart-history";

const date = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });

export function HistoryGaps({ gaps, converted = false }: { gaps: ReturnType<typeof chartHistory>["gaps"]; converted?: boolean }) {
  if (!gaps.length) return null;
  return (
    <details className="history-gaps">
      <summary>{converted ? "Datas sem valor nesta moeda" : "Datas sem registro de patrimônio"}</summary>
      <ul>
        {gaps.map(({ start, end }) => <li key={start}>{date.format(start)}{start !== end && ` a ${date.format(end)}`}</li>)}
      </ul>
      <p>O terminal registra o patrimônio após uma sincronização completa, enquanto está aberto e visível.</p>
    </details>
  );
}
