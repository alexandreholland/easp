import React, { useState } from 'react';
import {
  AlertCircle,
  CalendarX2,
  CheckCircle2,
  Gavel,
  RefreshCw,
  Scale,
  Shield,
  X,
} from 'lucide-react';
import { WebSidebar } from '../components/WebSidebar';
import { useEasp } from '../context/EaspContext';
import { COLLEAGUES_LIST } from '../data/mockData';
import { CoordenadoriaQueueItem } from '../types/easp';

export const Tela1Coordenadoria: React.FC = () => {
  const { queue, distributeQueueItem } = useEasp();
  const [activeTab, setActiveTab] = useState<'fila' | 'distribuidos' | 'redistribuicao' | 'indicadores'>('fila');
  const [drawerItem, setDrawerItem] = useState<CoordenadoriaQueueItem | null>(
    queue.find((q) => q.isAfastamento && q.status === 'pendente') || null
  );
  const [selectedTechName, setSelectedTechName] = useState<string>('Franciany Carvalho');

  const pendingItems = queue.filter((q) => q.status === 'pendente');
  const distributedItems = queue.filter((q) => q.status !== 'pendente');
  const afastamentoItems = queue.filter((q) => q.isAfastamento);

  const urgentCount = pendingItems.filter((q) => q.daysRemaining <= 5).length;
  const awayPendingCount = pendingItems.filter((q) => q.isAfastamento).length;

  const openDrawer = (item: CoordenadoriaQueueItem) => {
    setDrawerItem(item);
    if (item.requestedProfession === 'Psicologia') {
      setSelectedTechName('Alessandra Maciel');
    } else {
      setSelectedTechName('Franciany Carvalho');
    }
  };

  const eligibleColleagues = drawerItem
    ? COLLEAGUES_LIST.filter((c) => {
        if (c.name === drawerItem.awayTechnician) return false;
        if (drawerItem.requestedProfession === 'Psicologia') return c.role === 'Psicologia';
        if (drawerItem.requestedProfession === 'Serviço Social') return c.role === 'Serviço Social';
        return true;
      })
    : [];

  const handleConfirm = () => {
    if (!drawerItem) return;
    distributeQueueItem(drawerItem.id, selectedTechName, Boolean(drawerItem.isAfastamento));
    setDrawerItem(null);
  };

  const rowsToShow =
    activeTab === 'distribuidos'
      ? distributedItems
      : activeTab === 'redistribuicao'
      ? afastamentoItems
      : pendingItems;

  return (
    <div className="min-h-full flex bg-surface">
      <WebSidebar
        variant="coordenadoria"
        coordenadoriaTab={activeTab}
        onCoordenadoriaTabChange={(tab) => {
          setActiveTab(tab);
          if (tab === 'redistribuicao') {
            const away = queue.find((q) => q.isAfastamento && q.status === 'pendente');
            if (away) openDrawer(away);
          }
        }}
      />

      <main className="flex-1 min-w-0 flex flex-col relative">
        {/* Top Bar */}
        <header className="bg-surface-container-lowest border-b border-outline-variant px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-lg flex-wrap">
          <div>
            <h1 className="font-headline text-headline-lg text-on-surface">
              Painel da Coordenadoria Psicossocial
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              Distribuição e redistribuição administrativa • Piloto Varas de Família de Campo Grande - MS
            </p>
          </div>
          <div className="flex items-center gap-gutter-md">
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm">
              <RefreshCw className="w-4 h-4 text-secondary" />
              eproc / SAJ conectado
            </span>
          </div>
        </header>

        <div className="p-gutter-xl flex flex-col gap-gutter-xl">
          {/* Banner Discreto de Sigilo Profissional */}
          <div
            role="note"
            className="bg-info-container border border-tertiary/20 rounded-md px-gutter-lg py-gutter-md flex items-center gap-gutter-md"
          >
            <Shield className="w-5 h-5 text-tertiary shrink-0" />
            <p className="font-body text-body-md text-on-info-container">
              <strong>Perfil Administrativo:</strong> visualização restrita a metadados processuais e prazos. O conteúdo técnico das Pastas do Caso é sigiloso e inacessível à coordenação (Res. CFESS nº 1.098/2025 e CEPP).
            </p>
          </div>

          {activeTab === 'indicadores' ? (
            <section className="flex flex-col gap-gutter-lg">
              <div className="bg-warning-container border border-warning/30 rounded-md p-gutter-lg flex items-start gap-gutter-md">
                <Scale className="w-5 h-5 text-on-warning-container shrink-0 mt-0.5" />
                <p className="font-body text-body-md text-on-warning-container">
                  <strong>Vedação à Gestão Algorítmica Punitiva (Res. CNJ nº 667/2025, art. 3º, II):</strong> os indicadores abaixo são exclusivamente agregados para avaliação de efetividade tecnológica do Piloto — vedado o uso como ranking ou meta quantitativa individual.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-lg">
                {[
                  { label: 'Tempo Médio de Estudo (Piloto)', value: '14,2 dias', tag: '-22% vs. SICOP' },
                  { label: 'Volume Agregado Concluído (Trim.)', value: '312', tag: 'Varas de Família CG' },
                  { label: 'Redução de Faltas / Refazimentos', value: '-41%', tag: 'WhatsApp Oficial' },
                  { label: 'Satisfação Técnica (Oficina)', value: '94%', tag: 'Equipes SS e Psi' },
                ].map((kpi) => (
                  <article
                    key={kpi.label}
                    className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-sm"
                  >
                    <span className="font-label text-label-md text-on-surface-variant">
                      {kpi.label}
                    </span>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-headline text-display-md text-primary tabular-nums">
                        {kpi.value}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                        {kpi.tag}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <>
              {/* 3 Cards de Visão Geral */}
              <section
                aria-label="Visão Geral da Fila"
                className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
              >
                <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Aguardando Distribuição (eproc/SAJ)
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="font-headline text-display-md text-primary tabular-nums">
                      {10 + pendingItems.length}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant bg-surface-container px-2.5 py-1 rounded-full">
                      Varas de Família CG
                    </span>
                  </div>
                </article>

                <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Urgentes (≤ 5 dias)
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="font-headline text-display-md text-on-surface tabular-nums">
                      {urgentCount + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-label text-label-sm">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Prioridade Máxima
                    </span>
                  </div>
                </article>

                <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Técnicos em Afastamento / Licença
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="font-headline text-display-md text-on-surface tabular-nums">
                      {awayPendingCount}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                      <CalendarX2 className="w-3.5 h-3.5" />
                      {awayPendingCount > 0 ? 'Requer Redistribuição' : 'Em dia'}
                    </span>
                  </div>
                </article>
              </section>

              {/* Tabela Fila de Processos */}
              <section aria-label="Fila de Processos Recebidos">
                <div className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm">
                  <div className="px-gutter-xl py-gutter-lg border-b border-outline-variant flex items-center justify-between flex-wrap gap-2">
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {activeTab === 'distribuidos'
                        ? 'Processos Distribuídos / Redistribuídos na Sessão'
                        : activeTab === 'redistribuicao'
                        ? 'Casos com Afastamento / Licença Técnica'
                        : 'Fila de Processos Recebidos do eproc/SAJ'}
                    </h2>
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      Exibindo {rowsToShow.length} processo(s)
                    </span>
                  </div>

                  {rowsToShow.length === 0 ? (
                    <div className="p-10 text-center text-on-surface-variant font-body text-body-md">
                      Nenhum processo nesta visão no momento.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-surface-container-low border-b border-outline-variant">
                          <tr>
                            <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant">
                              Prazo / Urgência
                            </th>
                            <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant">
                              Nº do Processo e Vara
                            </th>
                            <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant">
                              Classe / Ação
                            </th>
                            <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant">
                              Profissão Requisitada
                            </th>
                            <th scope="col" className="px-gutter-lg py-gutter-md font-label text-label-md text-on-surface-variant text-right">
                              Ações
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant">
                          {rowsToShow.map((row) => (
                            <tr
                              key={row.id}
                              className={`transition-colors duration-state-change ${
                                row.isAfastamento && row.status === 'pendente'
                                  ? 'bg-warning-container/20 hover:bg-warning-container/30'
                                  : 'hover:bg-surface-container-low'
                              }`}
                            >
                              <td className="px-gutter-lg py-gutter-lg whitespace-nowrap">
                                <span
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm tabular-nums ${
                                    row.urgencyTone === 'error'
                                      ? 'bg-error-container text-on-error-container'
                                      : row.urgencyTone === 'warning'
                                      ? 'bg-warning-container text-on-warning-container'
                                      : 'bg-surface-container text-on-surface-variant'
                                  }`}
                                >
                                  {row.urgencyLabel}
                                </span>
                              </td>
                              <td className="px-gutter-lg py-gutter-lg">
                                <div className="font-mono text-mono-md text-on-surface tabular-nums">
                                  {row.cnj}
                                </div>
                                <div className="font-body text-body-sm text-on-surface-variant">
                                  {row.vara}
                                </div>
                              </td>
                              <td className="px-gutter-lg py-gutter-lg">
                                <span className="font-body text-body-md text-on-surface">
                                  {row.action}
                                </span>
                              </td>
                              <td className="px-gutter-lg py-gutter-lg whitespace-nowrap">
                                <span
                                  className={`px-2.5 py-1 rounded-full font-label text-label-sm ${
                                    row.requestedProfession === 'Serviço Social'
                                      ? 'bg-secondary-container text-on-secondary-container'
                                      : row.requestedProfession === 'Psicologia'
                                      ? 'bg-tertiary-container text-on-tertiary-container'
                                      : 'bg-primary-tint text-on-primary-tint'
                                  }`}
                                >
                                  {row.requestedProfession}
                                </span>
                              </td>
                              <td className="px-gutter-lg py-gutter-lg text-right whitespace-nowrap">
                                {row.status === 'pendente' ? (
                                  row.isAfastamento ? (
                                    <button
                                      type="button"
                                      onClick={() => openDrawer(row)}
                                      className="inline-flex items-center gap-1 px-gutter-md py-1.5 rounded bg-warning text-on-warning font-label text-label-md hover:opacity-90 transition-opacity"
                                    >
                                      Redistribuir
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => openDrawer(row)}
                                      className="inline-flex items-center gap-1 px-gutter-md py-1.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors"
                                    >
                                      Distribuir
                                    </button>
                                  )
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    {row.status === 'redistribuido' ? 'Redistribuído' : 'Distribuído'} → {row.assignedTo}
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </section>
            </>
          )}
        </div>

        {/* Modal Lateral Direito: Redistribuir / Distribuir Processo */}
        {drawerItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-redist-title"
            className="fixed top-[42px] bottom-0 right-0 w-full max-w-[440px] bg-surface-container-lowest border-l border-outline-variant shadow-2xl z-30 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-gutter-xl p-gutter-xl overflow-y-auto">
              <div className="flex items-start justify-between gap-gutter-md pb-gutter-lg border-b border-outline-variant">
                <div>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-label text-label-sm mb-1 ${
                      drawerItem.isAfastamento
                        ? 'bg-warning-container text-on-warning-container'
                        : 'bg-primary-tint text-on-primary-tint'
                    }`}
                  >
                    {drawerItem.isAfastamento ? 'Afastamento / Licença' : 'Distribuição Inicial'}
                  </span>
                  <h2 id="modal-redist-title" className="font-headline text-headline-md text-on-surface">
                    {drawerItem.isAfastamento ? 'Redistribuir Processo' : 'Distribuir Processo'}
                  </h2>
                  <p className="font-mono text-mono-md text-on-surface-variant tabular-nums mt-0.5">
                    {drawerItem.cnj} • {drawerItem.vara.split('•')[0].trim()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerItem(null)}
                  aria-label="Fechar modal"
                  className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:bg-surface-container"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {drawerItem.isAfastamento && (
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface">
                    Técnico Afastado ({drawerItem.requestedProfession})
                  </span>
                  <div className="p-gutter-md rounded bg-surface-container-low border border-outline-variant flex items-center justify-between gap-2">
                    <span className="font-body text-body-md text-on-surface">
                      {drawerItem.awayTechnician}
                    </span>
                    <span className="font-label text-label-sm text-on-warning-container bg-warning-container px-2 py-0.5 rounded-full whitespace-nowrap">
                      {drawerItem.awayReason}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-gutter-sm">
                <label className="font-label text-label-md text-on-surface">
                  Selecionar {drawerItem.isAfastamento ? 'Novo Técnico' : 'Técnico Responsável'} ({drawerItem.requestedProfession})
                </label>
                <div className="flex flex-col gap-gutter-sm">
                  {eligibleColleagues.map((col) => {
                    const checked = selectedTechName === col.name;
                    return (
                      <label
                        key={col.id}
                        className={`flex items-center justify-between p-gutter-md rounded cursor-pointer transition-colors ${
                          checked
                            ? 'border-2 border-primary bg-info-container/40'
                            : 'border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low'
                        }`}
                      >
                        <div className="flex items-center gap-gutter-md">
                          <input
                            type="radio"
                            name="tecnico"
                            checked={checked}
                            onChange={() => setSelectedTechName(col.name)}
                            className="text-primary focus:ring-tertiary"
                          />
                          <div>
                            <div className="font-label text-label-lg text-on-surface">{col.name}</div>
                            <div className="font-body text-body-sm text-on-surface-variant">
                              {col.registry} • Varas de Família
                            </div>
                          </div>
                        </div>
                        <span className="font-label text-label-sm text-on-surface-variant bg-surface-container px-2.5 py-1 rounded-full tabular-nums">
                          {col.caseload} processos
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Aviso obrigatório em destaque âmbar */}
              <div
                role="alert"
                className="p-gutter-lg rounded-md bg-warning-container border border-warning/30 flex items-start gap-gutter-md"
              >
                <Gavel className="w-5 h-5 text-on-warning-container shrink-0 mt-0.5" />
                <p className="font-body text-body-sm text-on-warning-container">
                  {drawerItem.isAfastamento ? (
                    <>
                      <strong>Regra de Sigilo:</strong> em caso de redistribuição por afastamento, o novo técnico iniciará um estudo do zero em sua própria Pasta do Caso, sem acesso ou reaproveitamento dos procedimentos do colega anterior.
                    </>
                  ) : (
                    <>
                      <strong>Sigilo Garantido:</strong> após a distribuição, será criada uma Pasta do Caso exclusiva e inviolável para o técnico designado, inacessível à Coordenadoria Administrativa.
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="p-gutter-xl border-t border-outline-variant bg-surface-container-low flex items-center justify-end gap-gutter-md">
              <button
                type="button"
                onClick={() => setDrawerItem(null)}
                className="px-gutter-lg py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-lg hover:bg-surface-container"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors"
              >
                {drawerItem.isAfastamento ? 'Confirmar Redistribuição' : 'Confirmar Distribuição'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
