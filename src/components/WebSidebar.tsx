import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  BarChart3,
  Briefcase,
  Calendar,
  FileText,
  FolderKanban,
  MapPinPlus,
  Route,
  UserCheck,
} from 'lucide-react';
import { useEasp } from '../context/EaspContext';
import { ASSET_LOGO_EASP, ASSET_LOGO_RODAPE_TJMS } from '../data/mockData';

interface WebSidebarProps {
  variant: 'coordenadoria' | 'tecnico';
  coordenadoriaTab?: 'fila' | 'distribuidos' | 'redistribuicao' | 'indicadores';
  onCoordenadoriaTabChange?: (tab: 'fila' | 'distribuidos' | 'redistribuicao' | 'indicadores') => void;
  onOpenManualModal?: () => void;
}

export const WebSidebar: React.FC<WebSidebarProps> = ({
  variant,
  coordenadoriaTab = 'fila',
  onCoordenadoriaTabChange,
  onOpenManualModal,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { activeTechnician, setMode } = useEasp();

  const isPathActive = (paths: string[]) => paths.includes(location.pathname);

  return (
    <aside className="w-[260px] shrink-0 bg-primary text-on-primary min-h-full flex flex-col justify-between border-r border-primary-container">
      <div className="flex flex-col gap-gutter-xl p-gutter-lg">
        {/* Official E-ASP Logo inside crisp white container */}
        <div className="pb-gutter-lg border-b border-on-primary/15">
          <div className="bg-surface-container-lowest rounded px-gutter-md py-gutter-sm flex items-center justify-center shadow-sm">
            <img
              src={ASSET_LOGO_EASP}
              alt="E-ASP — Sistema Eletrônico de Assistência Social e Psicologia"
              className="h-14 w-auto object-contain"
            />
          </div>
        </div>

        {/* Navigation Menu */}
        {variant === 'coordenadoria' ? (
          <nav aria-label="Menu da Coordenadoria Psicossocial" className="flex flex-col gap-gutter-xs">
            <button
              type="button"
              onClick={() => onCoordenadoriaTabChange?.('fila')}
              className={`w-full text-left flex items-center gap-gutter-md px-gutter-md py-2.5 rounded transition-colors duration-state-change ${
                coordenadoriaTab === 'fila'
                  ? 'bg-primary-container text-on-primary font-label text-label-lg'
                  : 'text-on-primary-container hover:bg-primary-container/60 font-body text-body-md'
              }`}
            >
              <UserCheck className="w-5 h-5 shrink-0" />
              <span>Fila de Distribuição</span>
            </button>
            <button
              type="button"
              onClick={() => onCoordenadoriaTabChange?.('distribuidos')}
              className={`w-full text-left flex items-center gap-gutter-md px-gutter-md py-2.5 rounded transition-colors duration-state-change ${
                coordenadoriaTab === 'distribuidos'
                  ? 'bg-primary-container text-on-primary font-label text-label-lg'
                  : 'text-on-primary-container hover:bg-primary-container/60 font-body text-body-md'
              }`}
            >
              <FolderKanban className="w-5 h-5 shrink-0" />
              <span>Processos Distribuídos</span>
            </button>
            <button
              type="button"
              onClick={() => onCoordenadoriaTabChange?.('redistribuicao')}
              className={`w-full text-left flex items-center gap-gutter-md px-gutter-md py-2.5 rounded transition-colors duration-state-change ${
                coordenadoriaTab === 'redistribuicao'
                  ? 'bg-primary-container text-on-primary font-label text-label-lg'
                  : 'text-on-primary-container hover:bg-primary-container/60 font-body text-body-md'
              }`}
            >
              <ArrowLeftRight className="w-5 h-5 shrink-0" />
              <span>Redistribuição / Afastamentos</span>
            </button>
            <button
              type="button"
              onClick={() => onCoordenadoriaTabChange?.('indicadores')}
              className={`w-full text-left flex items-center gap-gutter-md px-gutter-md py-2.5 rounded transition-colors duration-state-change ${
                coordenadoriaTab === 'indicadores'
                  ? 'bg-primary-container text-on-primary font-label text-label-lg'
                  : 'text-on-primary-container hover:bg-primary-container/60 font-body text-body-md'
              }`}
            >
              <BarChart3 className="w-5 h-5 shrink-0" />
              <span>Indicadores Agregados</span>
            </button>
          </nav>
        ) : (
          <nav aria-label="Menu do Técnico Psicossocial" className="flex flex-col gap-gutter-xs">
            <button
              type="button"
              onClick={() => {
                setMode('tecnico');
                navigate('/carteira');
              }}
              className={`w-full text-left flex items-center gap-gutter-md px-gutter-md py-2.5 rounded transition-colors duration-state-change ${
                isPathActive(['/carteira', '/caso', '/agendamento'])
                  ? 'bg-primary-container text-on-primary font-label text-label-lg'
                  : 'text-on-primary-container hover:bg-primary-container/60 font-body text-body-md'
              }`}
            >
              <Briefcase className="w-5 h-5 shrink-0" />
              <span>Minha Carteira</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('tecnico');
                navigate('/agendamento');
              }}
              className={`w-full text-left flex items-center gap-gutter-md px-gutter-md py-2.5 rounded transition-colors duration-state-change ${
                location.pathname === '/agenda'
                  ? 'bg-primary-container text-on-primary font-label text-label-lg'
                  : 'text-on-primary-container hover:bg-primary-container/60 font-body text-body-md'
              }`}
            >
              <Calendar className="w-5 h-5 shrink-0" />
              <span>Agenda de Entrevistas</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('tecnico');
                navigate('/roteiro');
              }}
              className={`w-full text-left flex items-center gap-gutter-md px-gutter-md py-2.5 rounded transition-colors duration-state-change ${
                location.pathname === '/roteiro'
                  ? 'bg-primary-container text-on-primary font-label text-label-lg'
                  : 'text-on-primary-container hover:bg-primary-container/60 font-body text-body-md'
              }`}
            >
              <Route className="w-5 h-5 shrink-0" />
              <span>Roteiro de Visitas</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (onOpenManualModal) {
                  onOpenManualModal();
                } else {
                  setMode('tecnico');
                  navigate('/carteira?novoManual=1');
                }
              }}
              className="w-full text-left flex items-center gap-gutter-md px-gutter-md py-2.5 rounded text-on-primary-container hover:bg-primary-container/60 font-body text-body-md transition-colors duration-state-change"
            >
              <MapPinPlus className="w-5 h-5 shrink-0" />
              <span>Novo Caso Manual (Território)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('tecnico');
                navigate('/entrevista');
              }}
              className="w-full text-left flex items-center gap-gutter-md px-gutter-md py-2.5 rounded text-on-primary-container hover:bg-primary-container/60 font-body text-body-md transition-colors duration-state-change"
            >
              <FileText className="w-5 h-5 shrink-0" />
              <span>Modelos de Instrumentais</span>
            </button>
          </nav>
        )}
      </div>

      {/* Profile Footer + TJMS Logo */}
      <div className="p-gutter-lg border-t border-on-primary/15 flex flex-col gap-gutter-sm">
        {variant === 'coordenadoria' ? (
          <>
            <div className="flex items-center gap-gutter-md">
              <div className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center font-label text-label-md text-on-primary shrink-0">
                US
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-md text-on-primary truncate">
                  Uesler Souza
                </span>
                <span className="font-body text-body-sm text-on-primary-container truncate">
                  Coordenadoria Psicossocial
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-on-primary/10 text-on-primary-container font-label text-label-sm w-fit">
              Perfil Administrativo
            </span>
          </>
        ) : (
          <>
            <div className="flex items-center gap-gutter-md">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-label text-label-md shrink-0 ${activeTechnician.avatarBgClass}`}
              >
                {activeTechnician.initials}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-md text-on-primary truncate">
                  {activeTechnician.name}
                </span>
                <span className="font-body text-body-sm text-on-primary-container truncate">
                  {activeTechnician.roleLabel} • {activeTechnician.registry}
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-on-primary/10 text-on-primary-container font-label text-label-sm w-fit">
              {activeTechnician.comarca}
            </span>
          </>
        )}

        <div className="pt-gutter-sm border-t border-on-primary/15">
          <img
            src={ASSET_LOGO_RODAPE_TJMS}
            alt="Poder Judiciário — Tribunal de Justiça de Mato Grosso do Sul"
            className="h-10 w-auto object-contain"
          />
        </div>
      </div>
    </aside>
  );
};
