"use client";

import type { BrandAnalysis } from "@/lib/analyzer";
import { ScoreGauge } from "./ScoreGauge";

interface Props {
  analysis: BrandAnalysis;
  brandName: string;
  onReset: () => void;
}

function Badge({ label, variant }: { label: string; variant: "high" | "mid" | "low" }) {
  const styles = {
    high: "border-white text-white",
    mid: "border-white/40 text-white/60",
    low: "border-white/20 text-white/30",
  };
  return (
    <span className={`border px-3 py-1 text-[10px] uppercase tracking-[0.15em] font-medium ${styles[variant]}`}>
      {label}
    </span>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-[2px] w-full bg-white/10">
      <div
        className="h-[2px] bg-white transition-all duration-1000 ease-out"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function SectionHeader({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-12">
      <p className="mb-2 text-xs uppercase tracking-[0.3em] text-white/40">{number}</p>
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-white/40">{subtitle}</p>}
    </div>
  );
}

function opportunityVariant(v: string): "high" | "mid" | "low" {
  if (v === "alta") return "high";
  if (v === "media") return "mid";
  return "low";
}

function alignmentVariant(v: string): "high" | "mid" | "low" {
  if (v === "positiva") return "high";
  if (v === "neutra") return "mid";
  return "low";
}

function priorityVariant(v: string): "high" | "mid" | "low" {
  if (v === "crítica") return "high";
  if (v === "alta") return "mid";
  return "low";
}

function trendIcon(trend: string) {
  if (trend === "ascendente") return "↗";
  if (trend === "descendente") return "↘";
  return "→";
}

export function ResultsDashboard({ analysis, brandName, onReset }: Props) {
  const {
    reputation,
    territories,
    narratives,
    audienceInsights,
    competitorMap,
    contentAnalysis,
    brandHealth,
    recommendations,
  } = analysis;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-8 pb-16 pt-8 md:px-16">
        <nav className="mb-20 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight">BRANDPULSE</span>
          <button
            onClick={onReset}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/40 transition hover:text-white"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Nuevo análisis
          </button>
        </nav>

        <div className="animate-fade-up">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40">
            Diagnóstico estratégico de marca
          </p>
          <h1 className="text-[clamp(2.5rem,6vw,6rem)] font-bold leading-[0.9] tracking-tighter">
            {brandName.toUpperCase()}
          </h1>
        </div>
      </header>

      <div className="px-8 md:px-16">

        {/* Brand Health Summary */}
        {brandHealth && (
          <section className="animate-fade-up-delay-1 border-b border-white/10 py-20">
            <SectionHeader number="00" title="SALUD DE MARCA" subtitle="Visión ejecutiva del estado actual" />
            <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
              <div className="flex flex-col items-center gap-4">
                <ScoreGauge value={brandHealth.score} label="Health Score" size="lg" />
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <span className="text-2xl">{trendIcon(brandHealth.trend)}</span>
                  <span className="uppercase tracking-wider">{brandHealth.trend}</span>
                </div>
              </div>
              <div>
                <p className="mb-8 text-lg leading-relaxed text-white/60">
                  {brandHealth.summary}
                </p>
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-white/40">Riesgos</p>
                    <ul className="space-y-2">
                      {brandHealth.risks?.map((risk, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-white/50">
                          <span className="mt-1 block h-1.5 w-1.5 shrink-0 bg-white/30" />
                          {risk}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-white/40">Oportunidades</p>
                    <ul className="space-y-2">
                      {brandHealth.opportunities?.map((opp, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-white/50">
                          <span className="mt-1 block h-1.5 w-1.5 shrink-0 bg-white" />
                          {opp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Reputation */}
        <section className="animate-fade-up-delay-2 border-b border-white/10 py-20">
          <SectionHeader number="01" title="REPUTACIÓN" subtitle="Índices de percepción de marca" />
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-14">
            <ScoreGauge value={reputation.overall} label="Global" size="lg" />
            <div className="flex flex-wrap justify-center gap-8">
              <ScoreGauge value={reputation.trust} label="Confianza" />
              <ScoreGauge value={reputation.visibility} label="Visibilidad" />
              <ScoreGauge value={reputation.sentiment} label="Sentimiento" />
              <ScoreGauge value={reputation.consistency} label="Consistencia" />
              <ScoreGauge value={reputation.authority} label="Autoridad" />
              <ScoreGauge value={reputation.differentiation} label="Diferenciación" />
            </div>
          </div>
        </section>

        {/* Territories */}
        <section className="border-b border-white/10 py-20">
          <SectionHeader number="02" title="TERRITORIOS" subtitle="Espacios de significado que tu marca ocupa o puede conquistar" />
          <div className="space-y-0 divide-y divide-white/10">
            {territories?.map((territory) => (
              <div
                key={territory.name}
                className="group py-8 transition hover:bg-white/[0.02] hover:px-4"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold">{territory.name}</h3>
                  <Badge label={`Oportunidad ${territory.opportunity}`} variant={opportunityVariant(territory.opportunity)} />
                </div>
                <p className="mb-4 text-sm leading-relaxed text-white/50">{territory.description}</p>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-white/40">Dominio</span>
                  <span className="font-semibold">{territory.ownership}%</span>
                </div>
                <ProgressBar value={territory.ownership} />
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="text-xs text-white/30">
                    vs {territory.competitors?.join(", ")}
                  </span>
                </div>
                {territory.actions?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {territory.actions.map((action, i) => (
                      <span key={i} className="border border-white/10 px-3 py-1.5 text-xs text-white/40">
                        {action}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Narratives */}
        <section className="border-b border-white/10 py-20">
          <SectionHeader number="03" title="NARRATIVAS" subtitle="Las historias que el mercado cuenta sobre tu marca" />
          <div className="space-y-0 divide-y divide-white/10">
            {narratives?.map((narrative) => (
              <div
                key={narrative.title}
                className="group py-8 transition hover:bg-white/[0.02] hover:px-4"
              >
                <div className="mb-3 flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold">{narrative.title}</h3>
                  <Badge label={narrative.alignment} variant={alignmentVariant(narrative.alignment)} />
                </div>
                <p className="mb-4 text-sm leading-relaxed text-white/50">{narrative.description}</p>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-white/40">Fuerza</span>
                  <span className="font-semibold">{narrative.strength}%</span>
                </div>
                <ProgressBar value={narrative.strength} />
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs">
                  {narrative.sources?.length > 0 && (
                    <span className="text-white/30">
                      Fuentes: {narrative.sources.join(", ")}
                    </span>
                  )}
                </div>
                {narrative.risk && (
                  <p className="mt-2 text-xs text-white/25 italic">
                    Riesgo: {narrative.risk}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Audience Insights */}
        {audienceInsights?.length > 0 && (
          <section className="border-b border-white/10 py-20">
            <SectionHeader number="04" title="AUDIENCIA" subtitle="Cómo te perciben tus segmentos clave" />
            <div className="grid gap-px bg-white/10 md:grid-cols-2">
              {audienceInsights.map((insight) => (
                <div key={insight.segment} className="bg-black p-8">
                  <div className="mb-4 flex items-start justify-between">
                    <h3 className="text-lg font-semibold">{insight.segment}</h3>
                    <span className="text-2xl font-bold text-white/20">{insight.affinity}</span>
                  </div>
                  <p className="mb-4 text-sm text-white/50">{insight.perception}</p>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-white/40">Afinidad</span>
                    <span className="font-semibold">{insight.affinity}%</span>
                  </div>
                  <ProgressBar value={insight.affinity} />
                  <div className="mt-4 flex flex-wrap gap-2">
                    {insight.channels?.map((ch) => (
                      <span key={ch} className="border border-white/10 px-2 py-1 text-[10px] uppercase tracking-wider text-white/30">
                        {ch}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-white/30">{insight.opportunity}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Competitor Map */}
        {competitorMap?.length > 0 && (
          <section className="border-b border-white/10 py-20">
            <SectionHeader number="05" title="MAPA COMPETITIVO" subtitle="Tu posición relativa frente a la competencia" />
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-[0.2em] text-white/40">
                    <th className="pb-4 pr-8 font-medium">Competidor</th>
                    <th className="pb-4 pr-8 font-medium">Reputación</th>
                    <th className="pb-4 pr-8 font-medium">Territorio principal</th>
                    <th className="pb-4 pr-8 font-medium">Fortaleza</th>
                    <th className="pb-4 font-medium">Debilidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {competitorMap.map((comp) => (
                    <tr key={comp.name} className="transition hover:bg-white/[0.02]">
                      <td className="py-5 pr-8 font-semibold">{comp.name}</td>
                      <td className="py-5 pr-8">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold">{comp.reputationScore}</span>
                          <div className="h-[2px] w-16 bg-white/10">
                            <div className="h-[2px] bg-white/40" style={{ width: `${comp.reputationScore}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="py-5 pr-8 text-white/60">{comp.mainTerritory}</td>
                      <td className="py-5 pr-8 text-white/50">{comp.strength}</td>
                      <td className="py-5 text-white/30">{comp.weakness}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Content Analysis */}
        {contentAnalysis?.length > 0 && (
          <section className="border-b border-white/10 py-20">
            <SectionHeader number="06" title="ANÁLISIS DE CANALES" subtitle="Efectividad y coherencia por punto de contacto" />
            <div className="grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
              {contentAnalysis.map((content) => (
                <div key={content.channel} className="bg-black p-8">
                  <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider">{content.channel}</h3>
                  <div className="mb-4 space-y-3">
                    <div>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-white/40">Efectividad</span>
                        <span>{content.effectiveness}%</span>
                      </div>
                      <ProgressBar value={content.effectiveness} />
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-white/40">Coherencia de tono</span>
                        <span>{content.toneMatch}%</span>
                      </div>
                      <ProgressBar value={content.toneMatch} />
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-white/40">{content.recommendation}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recommendations */}
        <section className="border-b border-white/10 py-20">
          <SectionHeader number="07" title="PLAN DE ACCIÓN" subtitle="Recomendaciones priorizadas con KPIs medibles" />
          <div className="space-y-0 divide-y divide-white/10">
            {recommendations?.map((rec, i) => (
              <div key={i} className="flex gap-8 py-8">
                <span className="text-5xl font-bold text-white/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-semibold">{rec.title}</h3>
                    <Badge label={rec.priority} variant={priorityVariant(rec.priority)} />
                    <span className="text-[10px] uppercase tracking-[0.15em] text-white/30">
                      {rec.timeframe}
                    </span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-white/50">{rec.description}</p>
                  {rec.kpis?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {rec.kpis.map((kpi, j) => (
                        <span key={j} className="border border-white/10 px-3 py-1.5 text-xs text-white/40">
                          KPI: {kpi}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-32 text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-5xl">
            ¿QUIERES IR
            <br />
            <span className="text-white/20">MÁS PROFUNDO?</span>
          </h2>
          <p className="mx-auto mb-10 max-w-md text-white/40">
            Nuestro equipo de estrategia realiza estudios completos con datos
            reales de mercado, competencia y audiencia.
          </p>
          <a
            href="mailto:contacto@brandpulse.com"
            className="group inline-flex items-center gap-3 border border-white px-10 py-5 text-sm font-semibold uppercase tracking-[0.2em] transition-all hover:bg-white hover:text-black"
          >
            Solicitar análisis premium
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-xs uppercase tracking-[0.2em] text-white/20">
          BrandPulse &copy; {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}
