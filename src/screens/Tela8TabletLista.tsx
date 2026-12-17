import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Cloud,
  Edit3,
  Eye,
  MapPinPlus,
  Navigation,
  Play,
  RefreshCw,
} from 'lucide-react';
import { TabletFrame } from '../components/TabletFrame';
import { useEasp } from '../context/EaspContext';
import { ASSET_LOGO_EASP, ASSET_LOGO_RODAPE_TJMS } from '../data/mockData';

export const Tela8TabletLista: React.FC = () => {
  const {
    visits,
    setSelectedVisitId,
    addDirectTerritoryVisit,
    syncAllOfflineVisits,
    routeSyncedAt,
    showToast,
  } = useEasp();
  const navigate = useNavigate();

  const routeVisits = visits.filter((v) => v.inRoute);
  const offlinePendingCount = routeVisits.filter((v) => v.status === 'Salva Offline').length;

  const handleOpenVisit = (visitId: string) => {
    setSelectedVisitId(visitId);
    navigate('/mobile/visita');
  };

  const handleNewDirectVisit = () => {
    addDirectTerritoryVisit();
    navigate('/mobile/visita');
  };

  return (
    <TabletFrame>
      <div className="flex-1 flex flex-col bg-surface">
        {/* Cabeçalho Mobile / Tablet (#10325B) */}
        <header className="bg-primary text-on-primary px-6 py-4 flex flex-col gap-gutter-md shadow-sm">
          <div className="flex items-center justify-between gap-gutter-md flex-wrap">
            <div className="flex items-center gap-gutter-md">
              <img
                src={ASSET_LOGO_RODAPE_TJMS}
                alt="TJMS"
                className="h-8 w-auto object-contain"
              />
              <div className="flex items-center gap-2 bg-surface-container-lowest px-2.5 py-1 rounded shadow-sm">
                <img
                  src={ASSET_LOGO_EASP}
                  alt="E-ASP"
                  className="h-8 w-auto object-contain"
                />
                <span className="font-headline text-label-md text-primary">Campo</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => syncAllOfflineVisits()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-on-primary/15 text-on-primary font-label text-label-md hover:bg-on-primary/25 transition-colors"
            >
              <RefreshCw className="w-[18px] h-[18px]" />
              <span>
                Sincronizar Agora
                {offlinePendingCount > 0 ? ` (${offlinePendingCount})` : ''}
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between bg-primary-container rounded px-3.5 py-2 gap-2 flex-wrap">
            <div className="flex items-center gap-2 text-on-primary">
              <Cloud className="w-5 h-5 text-secondary-container shrink-0" />
              <span className="font-label text-label-md tabular-nums">
                Sincronizado para Uso Offline • {routeVisits.length} visitas baixadas
              </span>
            </div>
            <span className="font-body text-body-sm text-on-primary-container tabular-nums">
              {routeSyncedAt}
            </span>
          </div>
        </header>

        <main className="flex-1 p-6 flex flex-col gap-gutter-lg">
          {/* Botão de Destaque no Topo */}
          <button
            type="button"
            onClick={handleNewDirectVisit}
            className="w-full py-3.5 px-6 rounded-md bg-primary text-on-primary font-label text-label-lg shadow-sm flex items-center justify-center gap-gutter-sm hover:bg-primary-container transition-colors"
          >
            <MapPinPlus className="w-[22px] h-[22px]" />
            <span>+ Nova Visita Direta (100% Território)</span>
          </button>

          {/* Lista de Cards das Visitas do Dia */}
          <section aria-label="Visitas do Dia" className="flex flex-col gap-gutter-md">
            {routeVisits.map((visit, idx) => (
              <article
                key={visit.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 shadow-sm flex flex-col gap-gutter-md"
              >
                <header className="flex items-start justify-between gap-gutter-md">
                  <div className="flex items-start gap-gutter-md">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-headline text-title-md tabular-nums shrink-0 ${
                        visit.status === 'Sincronizada'
                          ? 'bg-secondary text-on-secondary'
                          : visit.kind === 'prisao_domiciliar'
                          ? 'bg-warning text-on-warning'
                          : 'bg-primary text-on-primary'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-mono-md text-on-surface tabular-nums">
                          {visit.cnj}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                            visit.kind === 'domiciliar'
                              ? 'bg-primary-tint text-on-primary-tint'
                              : visit.kind === 'escolar'
                              ? 'bg-info-container text-on-info-container'
                              : visit.kind === 'ilpi'
                              ? 'bg-tertiary-container text-on-tertiary-container'
                              : 'bg-warning-container text-on-warning-container'
                          }`}
                        >
                          {visit.kindLabel}
                        </span>
                      </div>
                      <h2 className="font-title text-title-md text-on-surface mt-1">
                        {visit.personOrPlace}
                      </h2>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {visit.address} • {visit.neighborhood}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${
                      visit.status === 'Sincronizada'
                        ? 'bg-secondary-container text-on-secondary-container'
                        : visit.status === 'Salva Offline'
                        ? 'bg-warning-container text-on-warning-container'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    {visit.status}
                  </span>
                </header>

                <footer className="grid grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        `Rota aberta para ${visit.neighborhood}`,
                        `${visit.address}, Campo Grande - MS (navegação offline).`,
                        'info'
                      )
                    }
                    className="py-3 px-4 rounded border border-outline-variant bg-surface-container-lowest text-primary font-label text-label-lg flex items-center justify-center gap-1.5 hover:bg-surface-container-low transition-colors"
                  >
                    <Navigation className="w-5 h-5" />
                    Abrir Rota
                  </button>

                  {visit.status === 'Sincronizada' ? (
                    <button
                      type="button"
                      onClick={() => handleOpenVisit(visit.id)}
                      className="py-3 px-4 rounded border border-primary text-primary font-label text-label-lg flex items-center justify-center gap-1.5 hover:bg-info-container transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                      Visualizar Registro
                    </button>
                  ) : visit.status === 'Salva Offline' ? (
                    <button
                      type="button"
                      onClick={() => handleOpenVisit(visit.id)}
                      className="py-3 px-4 rounded bg-primary text-on-primary font-label text-label-lg flex items-center justify-center gap-1.5 hover:bg-primary-container transition-colors"
                    >
                      <Edit3 className="w-5 h-5" />
                      Continuar Visita
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenVisit(visit.id)}
                      className="py-3 px-4 rounded bg-primary text-on-primary font-label text-label-lg flex items-center justify-center gap-1.5 hover:bg-primary-container transition-colors"
                    >
                      <Play className="w-5 h-5" />
                      Iniciar Visita
                    </button>
                  )}
                </footer>
              </article>
            ))}
          </section>
        </main>
      </div>
    </TabletFrame>
  );
};
