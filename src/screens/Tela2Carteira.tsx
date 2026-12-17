import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  GitBranch,
  KeyRound,
  MapPinPlus,
  Search,
  X,
} from 'lucide-react';
import { WebSidebar } from '../components/WebSidebar';
import { useEasp } from '../context/EaspContext';
import { CaseActionType, CaseStepState } from '../types/easp';

const FILTER_CHIPS: { label: string; value: 'ALL' | CaseActionType }[] = [
  { label: 'Todas as Ações', value: 'ALL' },
  { label: 'Guarda', value: 'Guarda e Convivência' },
  { label: 'Alimentos', value: 'Alimentos' },
  { label: 'Interdição/Curatela', value: 'Interdição / Curatela' },
  { label: 'Filiação Socioafetiva', value: 'Filiação Socioafetiva' },
  { label: 'Execução/Território', value: 'Execução / Território' },
];

function stepBadgeClass(state: CaseStepState): string {
  switch (state) {
    case 'done':
      return 'bg-secondary-container text-on-secondary-container';
    case 'current':
      return 'bg-primary text-on-primary';
    case 'skipped':
      return 'bg-surface-container text-on-surface-variant line-through';
    default:
      return 'bg-surface-container text-on-surface-variant';
  }
}

export const Tela2Carteira: React.FC = () => {
  const { cases, activeTechnician, setSelectedCaseId, addManualTerritoryCase, visits } = useEasp();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState('');
  const [selectedAction, setSelectedAction] = useState<'ALL' | CaseActionType>('ALL');
  const [showManualModal, setShowManualModal] = useState(false);

  // Manual 100% Território form
  const [manualCnj, setManualCnj] = useState('0004821-90.2026.8.12.0110');
  const [manualParty, setManualParty] = useState('');
  const [manualAddress, setManualAddress] = useState('');
  const [manualNeighborhood, setManualNeighborhood] = useState('Moreninha II');
  const [manualDetail, setManualDetail] = useState(
    'Pedido de prisão domiciliar — mãe de criança menor de 12 anos (fluxo direto 100% território)'
  );

  useEffect(() => {
    if (searchParams.get('novoManual') === '1') {
      setShowManualModal(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const filteredCases = cases.filter((c) => {
    const matchesAction = selectedAction === 'ALL' || c.actionType === selectedAction;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.cnj.toLowerCase().includes(q) ||
      c.partiesShort.toLowerCase().includes(q) ||
      c.requerente.name.toLowerCase().includes(q) ||
      c.requerente.cpf.toLowerCase().includes(q);
    return matchesAction && matchesQuery;
  });

  const urgentCount = cases.filter((c) => c.daysRemaining <= 5).length;

  const handleOpenCase = (id: string) => {
    setSelectedCaseId(id);
    navigate('/caso');
  };

  const handleCreateManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualParty.trim() || !manualAddress.trim()) return;
    addManualTerritoryCase({
      cnj: manualCnj.trim(),
      partyName: manualParty.trim(),
      address: manualAddress.trim(),
      neighborhood: manualNeighborhood.trim(),
      subjectDetail: manualDetail.trim(),
    });
    setShowManualModal(false);
    setManualParty('');
    setManualAddress('');
  };

  return (
    <div className="min-h-full flex bg-surface">
      <WebSidebar variant="tecnico" onOpenManualModal={() => setShowManualModal(true)} />

      <main className="flex-1 min-w-0 flex flex-col">
        {/* Barra Superior Branca */}
        <header className="bg-surface-container-lowest border-b border-outline-variant px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-lg flex-wrap">
          <div>
            <h1 className="font-headline text-headline-lg text-on-surface">
              Minha Carteira de Estudos Psicossociais
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              {activeTechnician.name} • {activeTechnician.roleLabel} ({activeTechnician.registry}) • Acesso exclusivo às suas Pastas do Caso
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowManualModal(true)}
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2 rounded bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change"
          >
            <MapPinPlus className="w-[18px] h-[18px]" />
            <span>+ Novo Caso Manual (100% Território)</span>
          </button>
        </header>

        <div className="p-gutter-xl flex flex-col gap-gutter-xl">
          {/* 4 Cards de Resumo Rápido */}
          <section
            aria-label="Resumo Rápido da Carteira"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
          >
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface-variant">
                Processos na Carteira
              </span>
              <span className="font-headline text-display-md text-primary tabular-nums">
                {activeTechnician.caseload + (cases.length - 5)}
              </span>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface-variant">
                Prazos Urgentes (≤ 5 dias)
              </span>
              <div className="flex items-baseline justify-between">
                <span className="font-headline text-display-md text-on-surface tabular-nums">
                  {urgentCount + 2}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label text-label-sm">
                  Atenção
                </span>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface-variant">
                Entrevistas Hoje
              </span>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-headline text-display-md text-on-surface tabular-nums">3</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  WhatsApp confirmado
                </span>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface-variant">
                Visitas Planejadas na Semana
              </span>
              <span className="font-headline text-display-md text-on-surface tabular-nums">
                {visits.filter((v) => v.inRoute).length + 1}
              </span>
            </article>
          </section>

          {/* Barra de Busca e Filtros */}
          <section
            aria-label="Busca e Filtros"
            className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-lg flex-wrap"
          >
            <div className="flex-1 min-w-[260px] relative">
              <Search className="w-5 h-5 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nº do processo, nome da parte ou CPF..."
                className="w-full pl-10 pr-4 py-2 rounded border border-outline-variant bg-surface-container-low font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-tertiary focus:ring-tertiary"
              />
            </div>

            <div className="flex items-center gap-gutter-sm flex-wrap">
              {FILTER_CHIPS.map((chip) => {
                const active = selectedAction === chip.value;
                return (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => setSelectedAction(chip.value)}
                    className={`px-3 py-1.5 rounded-full font-label text-label-sm transition-colors duration-state-change ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Lista de Processos da Carteira */}
          <section aria-label="Processos da Carteira">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-surface-container-low border-b border-outline-variant">
                    <tr>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant">
                        Prioridade / Prazo
                      </th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant">
                        Nº do Processo e Vara
                      </th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant">
                        Tipo de Ação
                      </th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant">
                        Partes Envolvidas
                      </th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant">
                        Etapa Atual
                      </th>
                      <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant text-right">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {filteredCases.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-surface-container-low transition-colors duration-state-change"
                      >
                        <td className="px-gutter-lg py-gutter-lg whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm tabular-nums ${
                              item.urgencyTone === 'error'
                                ? 'bg-error-container text-on-error-container'
                                : item.urgencyTone === 'warning'
                                ? 'bg-warning-container text-on-warning-container'
                                : 'bg-surface-container text-on-surface-variant'
                            }`}
                          >
                            {item.urgencyLabel}
                          </span>
                        </td>
                        <td className="px-gutter-lg py-gutter-lg">
                          <div className="font-mono text-mono-md text-on-surface tabular-nums">
                            {item.cnj}
                          </div>
                          <div className="font-body text-body-sm text-on-surface-variant">
                            {item.vara} {item.isManualTerritory ? '' : `• ${item.comarca}`}
                          </div>
                          {item.correlatedProcesses.length > 0 && (
                            <div className="inline-flex items-center gap-1 mt-1 text-tertiary font-label text-label-sm">
                              <GitBranch className="w-3.5 h-3.5" />
                              {item.correlatedProcesses.length}{' '}
                              {item.correlatedProcesses.length === 1
                                ? 'processo correlato (CPF)'
                                : 'processos correlatos (CPF)'}
                            </div>
                          )}
                          {item.sharingGrants.length > 0 && item.id !== 'case-1' && (
                            <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                              <KeyRound className="w-3.5 h-3.5" />
                              Compartilhamento Autorizado
                            </div>
                          )}
                        </td>
                        <td className="px-gutter-lg py-gutter-lg whitespace-nowrap">
                          <span
                            className={`px-2.5 py-1 rounded-full font-label text-label-sm ${
                              item.actionType === 'Guarda e Convivência'
                                ? 'bg-primary-tint text-on-primary-tint'
                                : item.actionType === 'Interdição / Curatela'
                                ? 'bg-tertiary-container text-on-tertiary-container'
                                : item.actionType === 'Alimentos'
                                ? 'bg-secondary-container text-on-secondary-container'
                                : item.actionType === 'Execução / Território'
                                ? 'bg-warning-container text-on-warning-container'
                                : 'bg-info-container text-on-info-container'
                            }`}
                          >
                            {item.actionType}
                          </span>
                        </td>
                        <td className="px-gutter-lg py-gutter-lg">
                          <div className="font-body text-body-md text-on-surface">
                            {item.partiesShort}
                          </div>
                          <div className="font-body text-body-sm text-on-surface-variant">
                            {item.partiesSubtitle}
                          </div>
                        </td>
                        <td className="px-gutter-lg py-gutter-lg whitespace-nowrap">
                          <div className="flex items-center gap-1.5 font-label text-label-sm">
                            {!item.isManualTerritory && (
                              <span className={`px-2 py-0.5 rounded ${stepBadgeClass(item.steps.analise)}`}>
                                Análise
                              </span>
                            )}
                            <span className={`px-2 py-0.5 rounded ${stepBadgeClass(item.steps.forum)}`}>
                              Fórum
                            </span>
                            <span className={`px-2 py-0.5 rounded ${stepBadgeClass(item.steps.visita)}`}>
                              Visita
                            </span>
                            <span className={`px-2 py-0.5 rounded ${stepBadgeClass(item.steps.laudo)}`}>
                              Laudo
                            </span>
                          </div>
                        </td>
                        <td className="px-gutter-lg py-gutter-lg text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleOpenCase(item.id)}
                            className="inline-flex items-center gap-1 px-gutter-md py-1.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors"
                          >
                            Abrir Pasta do Caso
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>

        {/* Modal: Novo Caso Manual (100% Território) */}
        {showManualModal && (
          <div className="fixed inset-0 z-40 bg-inverse-surface/50 flex items-center justify-center p-4">
            <div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-lg bg-surface-container-lowest rounded-md border border-outline-variant shadow-2xl overflow-hidden"
            >
              <div className="px-gutter-xl py-gutter-lg border-b border-outline-variant flex items-center justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded bg-warning-container text-on-warning-container font-label text-label-sm">
                    Fluxo Direto em Campo • Teste Piloto SEEU
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface mt-1">
                    Novo Caso Manual (100% Território)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleCreateManual} className="p-gutter-xl flex flex-col gap-gutter-md">
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">
                    Nº do Processo (SEEU / Execução)
                  </label>
                  <input
                    type="text"
                    required
                    value={manualCnj}
                    onChange={(e) => setManualCnj(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low font-mono text-mono-md"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">
                    Nome da Parte / Custodiado(a)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex.: Juliana Pereira dos Santos"
                    value={manualParty}
                    onChange={(e) => setManualParty(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                  />
                </div>
                <div className="grid grid-cols-2 gap-gutter-md">
                  <div>
                    <label className="block font-label text-label-md text-on-surface mb-1">
                      Endereço da Visita
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Rua / Número"
                      value={manualAddress}
                      onChange={(e) => setManualAddress(e.target.value)}
                      className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                    />
                  </div>
                  <div>
                    <label className="block font-label text-label-md text-on-surface mb-1">
                      Bairro (Campo Grande - MS)
                    </label>
                    <input
                      type="text"
                      required
                      value={manualNeighborhood}
                      onChange={(e) => setManualNeighborhood(e.target.value)}
                      className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">
                    Objeto da Diligência Territorial
                  </label>
                  <textarea
                    rows={2}
                    value={manualDetail}
                    onChange={(e) => setManualDetail(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-sm"
                  />
                </div>
                <div className="pt-gutter-sm flex justify-end gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => setShowManualModal(false)}
                    className="px-gutter-lg py-2 rounded border border-outline-variant font-label text-label-md"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-gutter-lg py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container"
                  >
                    Criar e Enviar para Campo
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
