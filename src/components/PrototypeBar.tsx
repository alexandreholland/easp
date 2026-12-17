import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  ChevronDown,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { useEasp } from '../context/EaspContext';

const QUICK_SCREENS = [
  { path: '/coordenadoria', label: 'Tela 1 • Painel Coordenadoria', mode: 'coordenadoria' as const },
  { path: '/carteira', label: 'Tela 2 • Minha Carteira (Técnico)', mode: 'tecnico' as const },
  { path: '/caso', label: 'Tela 3 • Pasta do Caso (360º)', mode: 'tecnico' as const },
  { path: '/agendamento', label: 'Tela 4 • WhatsApp & Não Comparecimento', mode: 'tecnico' as const },
  { path: '/entrevista', label: 'Tela 5 • Entrevista Modular + AIA', mode: 'tecnico' as const },
  { path: '/roteiro', label: 'Tela 6 • Roteirização de Visitas', mode: 'tecnico' as const },
  { path: '/laudo', label: 'Tela 7 • Editor de Laudo Oficial', mode: 'tecnico' as const },
  { path: '/mobile', label: 'Tela 8 • Tablet Lista de Visitas', mode: 'mobile' as const },
  { path: '/mobile/visita', label: 'Tela 9 • Tablet Formulário de Campo', mode: 'mobile' as const },
];

export const PrototypeBar: React.FC = () => {
  const { mode, setMode, activeTechKey, setActiveTechKey } = useEasp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleModeSwitch = (targetMode: 'coordenadoria' | 'tecnico' | 'mobile') => {
    setMode(targetMode);
    if (targetMode === 'coordenadoria') navigate('/coordenadoria');
    if (targetMode === 'tecnico') navigate('/carteira');
    if (targetMode === 'mobile') navigate('/mobile');
  };

  const currentScreenValue =
    QUICK_SCREENS.find((s) => location.pathname === s.path)?.path || '/carteira';

  return (
    <div
      role="region"
      aria-label="Alternador de Perfil e Modo do Protótipo E-ASP"
      className="h-[42px] shrink-0 bg-inverse-surface text-inverse-on-surface border-b border-white/15 px-3 sm:px-4 flex items-center justify-between gap-2 z-50 text-[12px]"
    >
      {/* Left badge */}
      <div className="flex items-center gap-2 min-w-0">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-semibold whitespace-nowrap">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Protótipo E-ASP (TJMS)</span>
          <span className="md:hidden">E-ASP</span>
        </span>

        {/* 3 Mode Switcher Buttons */}
        <div className="flex items-center bg-white/10 rounded p-0.5 gap-0.5">
          <button
            type="button"
            onClick={() => handleModeSwitch('coordenadoria')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-semibold transition-colors duration-state-change whitespace-nowrap ${
              mode === 'coordenadoria'
                ? 'bg-surface-container-lowest text-primary shadow-sm'
                : 'text-inverse-on-surface/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Coordenadoria</span>
            <span className="sm:hidden">Coord.</span>
          </button>

          <button
            type="button"
            onClick={() => handleModeSwitch('tecnico')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-semibold transition-colors duration-state-change whitespace-nowrap ${
              mode === 'tecnico'
                ? 'bg-surface-container-lowest text-primary shadow-sm'
                : 'text-inverse-on-surface/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Técnico Web</span>
            <span className="sm:hidden">Técnico</span>
          </button>

          <button
            type="button"
            onClick={() => handleModeSwitch('mobile')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-semibold transition-colors duration-state-change whitespace-nowrap ${
              mode === 'mobile'
                ? 'bg-surface-container-lowest text-primary shadow-sm'
                : 'text-inverse-on-surface/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">App Mobile / Tablet</span>
            <span className="sm:hidden">Mobile</span>
          </button>
        </div>
      </div>

      {/* Center/Right: Technician Profession Switcher + Direct Screen Selector */}
      <div className="flex items-center gap-2">
        {mode !== 'coordenadoria' && (
          <div className="hidden lg:flex items-center gap-1 bg-white/10 rounded p-0.5">
            <span className="px-1.5 text-inverse-on-surface/70 flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5" />
            </span>
            <button
              type="button"
              onClick={() => setActiveTechKey('franciany')}
              className={`px-2 py-0.5 rounded font-semibold transition-colors duration-state-change whitespace-nowrap ${
                activeTechKey === 'franciany'
                  ? 'bg-secondary text-on-secondary'
                  : 'text-inverse-on-surface/80 hover:bg-white/10'
              }`}
            >
              Franciany Carvalho (AS)
            </button>
            <button
              type="button"
              onClick={() => setActiveTechKey('alessandra')}
              className={`px-2 py-0.5 rounded font-semibold transition-colors duration-state-change whitespace-nowrap ${
                activeTechKey === 'alessandra'
                  ? 'bg-tertiary text-on-tertiary'
                  : 'text-inverse-on-surface/80 hover:bg-white/10'
              }`}
            >
              Alessandra Maciel (Psicóloga)
            </button>
          </div>
        )}

        {/* Quick Screen Jump */}
        <div className="relative flex items-center">
          <select
            aria-label="Ir diretamente para uma tela"
            value={currentScreenValue}
            onChange={(e) => {
              const found = QUICK_SCREENS.find((s) => s.path === e.target.value);
              if (found) {
                setMode(found.mode);
                navigate(found.path);
              }
            }}
            className="appearance-none bg-white/10 border border-white/20 text-white rounded pl-2.5 pr-7 py-1 text-[12px] font-medium focus:border-tertiary focus:ring-0 cursor-pointer"
          >
            {QUICK_SCREENS.map((s) => (
              <option key={s.path} value={s.path} className="bg-inverse-surface text-white">
                {s.label}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-white/70 pointer-events-none absolute right-2" />
        </div>
      </div>
    </div>
  );
};
