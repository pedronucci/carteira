"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChartLine, NotebookPen, ShieldCheck } from "lucide-react";

import { type EvoCcy, type EvoPeriod } from "@bst/domain";
import { AllocationPanel, AssetPerfPanel, EvolutionPanel, FundingFeesPanel, HlSummaryPanel, IntegrationsPanel, LongShortPanel, MarginPanel, PerfAnalyticsCard, PerpsTable, RadarCard, useHub } from "./hub";

import { MarketQuotes, useIntegrations } from "@/components/nav";


export default function DashboardPage() {
  const [period,setPeriod] = useState<EvoPeriod>("30");
  const [hccy,setHccy] = useState<EvoCcy>("USD");
  const hub = useHub(period,hccy);
  const sources = useIntegrations();
  const connected = sources.filter(x=>x.state !== "none");
  const healthy = connected.length > 0 && connected.every(x=>x.state === "ok");
  const latest = Math.max(0,...connected.map(x=>x.at ?? 0));
  return (
    <div className="aurora-dashboard">
      <MarketQuotes />
      <div className="aurora-page-head">
        <div>
          <h1>Visão Geral</h1>
          <p>Patrimônio, posições perpétuas e mercado</p>
        </div>
        <Link href="/ajustes" className="aurora-sync">
          <span className={healthy ? "bg-gain" : "bg-warn"} />
          <span>{healthy ? "Fontes atualizadas" : "Verificar conexões"}{latest > 0 && <small>{new Date(latest).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</small>}</span>
        </Link>
      </div>

      <div className="aurora-overview">
        <EvolutionPanel h={hub} period={period} setPeriod={setPeriod} ccy={hccy} setCcy={setHccy} />
        <PerpsTable className="aurora-perps" />
        <div className="aurora-context">
          <AllocationPanel h={hub} />
          <RadarCard />
        </div>
      </div>
      <div className="aurora-shortcuts">
        {[{href:"/inteligencia",title:"Performance Analytics",icon:ChartLine},{href:"/diario",title:"Trading Journal",icon:NotebookPen},{href:"/risco",title:"Risk Center",icon:ShieldCheck}].map(x=>
          <Link key={x.href} href={x.href} className="aurora-shortcut"><x.icon className="size-5 text-accent" />{x.title}<ArrowUpRight className="ml-auto size-4 text-accent" /></Link>)}
      </div>
      <details className="aurora-extras">
        <summary>Análises complementares</summary>
        <div className="grid gap-4 lg:grid-cols-3">
          <AssetPerfPanel h={hub} period={period} className="lg:col-span-3" />
          <MarginPanel /><LongShortPanel /><FundingFeesPanel />
          <HlSummaryPanel /><IntegrationsPanel /><PerfAnalyticsCard />
        </div>
      </details>
    </div>
  );
}
