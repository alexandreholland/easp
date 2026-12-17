import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  CalendarDays,
  GripVertical,
  RotateCcw,
  Tablet,
} from 'lucide-react';
import { WebSidebar } from '../components/WebSidebar';
import { useEasp } from '../context/EaspContext';

type SortCriterion = 'urgencia' | 'audiencia' | 'proximidade';

export const Tela6Roteirizacao: React.FC = () => {
  const {
    visits,
    reorderVisits,
    toggleVisitInRoute,
    markRouteSentToMobile,
    setMode,
  } = useEasp();
  const navigate = useNavigate();

  const [criterion, setCriterion] = useState<SortCriterion>('proximidade');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const activeRouteVisits = visits.filter((v) => v.inRoute);
  const removedVisits = visits.filter((v) => !v.inRoute);

  const applySort = (crit: SortCriterion) => {
    setCriterion(crit);
    const sorted = [...visits].sort((a, b) => {
      if (crit === 'urgencia') return a.daysRemaining - b.daysRemaining;
      if (crit === 'audiencia') return (a.audienceDays ?? 99) - (b.audienceDays ?? 99);
      // Proximidade geográfica por bairro (norte -> sul)
      return a.mapY - b.mapY;
    });
    reorderVisits(sorted);
  };

  const moveRouteItem = (routeIdx: number, delta: -1 | 1) => {
    const targetIdx = routeIdx + delta;
    if (targetIdx < 0 || targetIdx >= activeRouteVisits.length) return;
    const idA = activeRouteVisits[routeIdx].id;
    const idB = activeRouteVisits[targetIdx].id;
    const next = [...visits];
    const idxA = next.findIndex((v) => v.id === idA);
    const idxB = next.findIndex((v) => v.id === idB);
    [next[idxA], next[idxB]] = [next[idxB], next[idxA]];
    reorderVisits(next);
  };

  const handleSendToMobile = () => {
    markRouteSentToMobile();
    setMode('mobile');
    navigate('/mobile');
  };

  // Dynamic distance & time calculation
  const estimatedKm = (activeRouteVisits.length * 4.92).toFixed(1).replace('.', ',');
  const estimatedMin = Math.max(12, activeRouteVisits.length * 10 + 2);
  const polylinePoints = activeRouteVisits.map((v) => `${v.mapX},${v.mapY}`).join(' ');

  return (
    <div className="min-h-full flex bg-surface">
      <WebSidebar variant="tecnico" />

      <main className="flex-1 min-w-0 flex flex-col">
        {/* Cabeçalho */}
        <header className="bg-surface-container-lowest border-b border-outline-variant px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-lg flex-wrap">
          <div>
            <h1 className="font-headline text-headline-lg text-on-surface">
              Planejamento de Visitas em Campo
            </h1>
            <div className="flex items-center gap-gutter-md mt-1 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-surface-container font-label text-label-sm text-on-surface tabular-nums">
                <CalendarDays className="w-4 h-4" />
                Quinta-feira, 17/12/2026
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Apoio de planejamento — você pode reordenar ou remover visitas livremente.
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSendToMobile}
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors"
          >
            <Tablet className="w-5 h-5" />
            <span>Enviar Rota para o App TJMS Mobile (Offline)</span>
          </button>
        </header>

        {/* Layout em 2 Colunas (5 / 7) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg p-gutter-xl items-start">
          {/* Coluna Esquerda (5 cols): Lista Reordenável */}
          <section aria-label="Lista de Visitas Sugeridas" className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <button
                type="button"
                onClick={() => applySort('urgencia')}
                className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors ${
                  criterion === 'urgencia'
                    ? 'bg-error text-on-error'
                    : 'bg-error-container text-on-error-container hover:opacity-90'
                }`}
              >
                Urgência (≤ 5 dias)
              </button>
              <button
                type="button"
                onClick={() => applySort('audiencia')}
                className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors ${
                  criterion === 'audiencia'
                    ? 'bg-tertiary text-on-tertiary'
                    : 'bg-info-container text-on-info-container hover:opacity-90'
                }`}
              >
                Audiência Próxima
              </button>
              <button
                type="button"
                onClick={() => applySort('proximidade')}
                className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors ${
                  criterion === 'proximidade'
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                Proximidade por Bairro
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {activeRouteVisits.map((v, idx) => (
                <article
                  key={v.id}
                  onMouseEnter={() => setHighlightedId(v.id)}
                  onMouseLeave={() => setHighlightedId(null)}
                  className={`bg-surface-container-lowest rounded-md p-gutter-md shadow-sm flex items-start gap-gutter-md transition-colors ${
                    highlightedId === v.id
                      ? 'border-2 border-tertiary'
                      : 'border border-outline-variant'
                  }`}
                >
                  <div className="flex flex-col items-center gap-1 pt-0.5 text-on-surface-variant">
                    <div className="flex items-center gap-1">
                      <GripVertical className="w-4 h-4" />
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-label text-label-sm tabular-nums ${
                          v.kind === 'prisao_domiciliar'
                            ? 'bg-warning text-on-warning'
                            : 'bg-primary text-on-primary'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 mt-1">
                      <button
                        type="button"
                        onClick={() => moveRouteItem(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Subir visita na rota"
                        className="p-0.5 rounded hover:bg-surface-container disabled:opacity-30"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveRouteItem(idx, 1)}
                        disabled={idx === activeRouteVisits.length - 1}
                        aria-label="Descer visita na rota"
                        className="p-0.5 rounded hover:bg-surface-container disabled:opacity-30"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                      <span className="font-mono text-mono-md text-on-surface tabular-nums">
                        {v.cnj}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-label text-label-sm tabular-nums ${
                          v.badgeTone === 'error'
                            ? 'bg-error-container text-on-error-container'
                            : v.badgeTone === 'warning'
                            ? 'bg-warning-container text-on-warning-container'
                            : v.badgeTone === 'info'
                            ? 'bg-info-container text-on-info-container'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {v.badgeText}
                      </span>
                    </div>
                    <p className="font-label text-label-md text-primary mt-0.5">{v.title}</p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {v.address} • {v.neighborhood}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleVisitInRoute(v.id, false)}
                    className="text-on-surface-variant hover:text-error font-label text-label-sm shrink-0 transition-colors"
                  >
                    Remover da rota
                  </button>
                </article>
              ))}
            </div>

            {removedVisits.length > 0 && (
              <div className="p-gutter-md rounded-md border border-dashed border-outline-variant bg-surface-container-low flex flex-col gap-2">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Removidas desta rota ({removedVisits.length}):
                </span>
                <div className="flex flex-wrap gap-2">
                  {removedVisits.map((rv) => (
                    <button
                      key={rv.id}
                      type="button"
                      onClick={() => toggleVisitInRoute(rv.id, true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-primary hover:bg-info-container"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Restaurar: {rv.neighborhood}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Coluna Direita (7 cols): Mapa Vetorial Interativo de Campo Grande - MS */}
          <section
            aria-label="Mapa da Rota em Campo Grande"
            className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
          >
            <header className="flex items-center justify-between flex-wrap gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Mapa de Campo Grande - MS (Rota Otimizada)
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  {activeRouteVisits.length} parada(s) • Distância estimada: {estimatedKm} km • Tempo com veículo oficial: ~{estimatedMin} min
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                Veículo Oficial TJMS
              </span>
            </header>

            <div className="w-full h-[520px] rounded-md border border-outline-variant bg-surface-container-low overflow-hidden relative">
              <svg
                viewBox="0 0 700 480"
                className="w-full h-full"
                role="img"
                aria-label="Mapa esquemático de Campo Grande com pontos de visita numerados"
              >
                <rect width="700" height="480" fill="#F1F5F9" />

                {/* Parque das Nações */}
                <rect x="460" y="60" width="120" height="75" rx="12" fill="#DCFCE7" stroke="#86EFAC" />
                <text
                  x="520"
                  y="102"
                  textAnchor="middle"
                  fill="#14532D"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                  fontWeight="600"
                >
                  Parque das Nações
                </text>

                {/* Vias principais de Campo Grande */}
                <path d="M 60 210 L 650 180" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
                <text x="150" y="196" fill="#475569" fontSize="10" fontFamily="Inter, sans-serif">
                  Av. Afonso Pena
                </text>
                <path d="M 280 40 L 295 440" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
                <text x="303" y="340" fill="#475569" fontSize="10" fontFamily="Inter, sans-serif">
                  Av. Calógeras / Ceará
                </text>
                <path d="M 110 120 L 600 120" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
                <text x="140" y="112" fill="#475569" fontSize="10" fontFamily="Inter, sans-serif">
                  Av. Mato Grosso
                </text>
                <path d="M 120 320 L 580 290" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
                <text x="390" y="285" fill="#475569" fontSize="10" fontFamily="Inter, sans-serif">
                  Av. Eduardo Elias Zahran
                </text>

                {/* Linha da Rota Institucional (#10325B) */}
                {activeRouteVisits.length > 0 && (
                  <polyline
                    points={`210,165 ${polylinePoints}`}
                    fill="none"
                    stroke="#10325B"
                    strokeWidth="3.5"
                    strokeDasharray="8 5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {/* Marcador Fórum (Origem) */}
                <g transform="translate(210,165)">
                  <rect x="-26" y="-12" width="52" height="22" rx="11" fill="#1A6B35" />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="10"
                    fontFamily="Inter, sans-serif"
                    fontWeight="700"
                  >
                    Fórum
                  </text>
                </g>

                {/* Pinos Dinâmicos das Visitas */}
                {activeRouteVisits.map((v, idx) => {
                  const isTerritorio = v.kind === 'prisao_domiciliar';
                  const isHi = highlightedId === v.id;
                  return (
                    <g
                      key={v.id}
                      transform={`translate(${v.mapX},${v.mapY})`}
                      className="cursor-pointer"
                      onMouseEnter={() => setHighlightedId(v.id)}
                      onMouseLeave={() => setHighlightedId(null)}
                    >
                      <circle
                        r={isHi ? 18 : 15}
                        fill={isTerritorio ? '#D97706' : '#10325B'}
                        stroke={isHi ? '#1D4ED8' : '#FFFFFF'}
                        strokeWidth={isHi ? 3.5 : 2.5}
                      />
                      <text
                        y="4"
                        textAnchor="middle"
                        fill={isTerritorio ? '#2A2A2A' : '#FFFFFF'}
                        fontSize="12"
                        fontFamily="Inter, sans-serif"
                        fontWeight="700"
                      >
                        {idx + 1}
                      </text>
                      <text
                        x="20"
                        y="4"
                        fill="#0F172A"
                        fontSize="11"
                        fontFamily="Inter, sans-serif"
                        fontWeight="600"
                      >
                        {v.mapLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
