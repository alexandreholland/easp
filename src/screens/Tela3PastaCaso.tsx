import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  KeyRound,
  Lock,
  MapPin,
  Mic,
  Plus,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { WebSidebar } from '../components/WebSidebar';
import { useEasp } from '../context/EaspContext';
import { COLLEAGUES_LIST } from '../data/mockData';

type CaseSubTab = 'visao_geral' | 'entrevistas' | 'visitas' | 'anexos';

export const Tela3PastaCaso: React.FC = () => {
  const {
    selectedCase,
    activeTechnician,
    addSharingGrant,
    revokeSharingGrant,
    visits,
    setMode,
    setSelectedVisitId,
  } = useEasp();
  const navigate = useNavigate();

  const [subTab, setSubTab] = useState<CaseSubTab>('visao_geral');
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareColleagueId, setShareColleagueId] = useState(COLLEAGUES_LIST[0].id);
  const [shareDocument, setShareDocument] = useState('Síntese da Entrevista Social (16/12)');
  const [shareReason, setShareReason] = useState('Atuação multiprofissional no estudo do mesmo núcleo familiar');

  const caseVisits = visits.filter((v) => v.caseId === selectedCase.id);

  const handleGrantAccess = (e: React.FormEvent) => {
    e.preventDefault();
    const colleague = COLLEAGUES_LIST.find((c) => c.id === shareColleagueId);
    if (!colleague || !shareDocument.trim()) return;
    addSharingGrant(selectedCase.id, {
      colleagueName: colleague.name,
      colleagueRole: colleague.role,
      documentName: shareDocument.trim(),
      reason: shareReason.trim(),
    });
    setShowShareModal(false);
  };

  return (
    <div className="min-h-full flex bg-surface">
      <WebSidebar variant="tecnico" />

      <main className="flex-1 min-w-0 flex flex-col p-gutter-xl gap-gutter-lg">
        {/* Cabeçalho do Caso */}
        <section
          aria-label="Cabeçalho do Caso"
          className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
        >
          <div className="flex items-start justify-between gap-gutter-lg flex-wrap">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm flex-wrap">
                <h1 className="font-mono text-headline-lg text-on-surface tabular-nums">
                  {selectedCase.cnj}
                </h1>
                <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm">
                  {selectedCase.vara} - {selectedCase.comarca}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-primary-tint text-on-primary-tint font-label text-label-sm">
                  {selectedCase.actionFullTitle}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                  <Lock className="w-3.5 h-3.5" />
                  Pasta Privada — Acesso Exclusivo
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowShareModal(true)}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2 rounded bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low transition-colors"
            >
              <KeyRound className="w-[18px] h-[18px]" />
              <span>Gerenciar Compartilhamento</span>
            </button>
          </div>

          {/* Stepper Horizontal das 4 Etapas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md pt-gutter-sm border-t border-outline-variant">
            {[
              { key: 'analise' as const, num: 1, label: '1. Análise', doneSuffix: ' (Concluída)' },
              { key: 'forum' as const, num: 2, label: '2. Entrevistas (Fórum)', doneSuffix: '' },
              { key: 'visita' as const, num: 3, label: '3. Visitas (App)', doneSuffix: '' },
              { key: 'laudo' as const, num: 4, label: '4. Laudo Oficial', doneSuffix: '' },
            ].map((s) => {
              const st = selectedCase.steps[s.key];
              return (
                <div
                  key={s.key}
                  className={`flex items-center gap-gutter-sm ${
                    st === 'done'
                      ? 'text-secondary'
                      : st === 'current'
                      ? 'text-primary'
                      : 'text-on-surface-variant'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center font-label text-label-sm shrink-0 ${
                      st === 'done'
                        ? 'bg-secondary text-on-secondary'
                        : st === 'current'
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {s.num}
                  </span>
                  <span
                    className={`${
                      st === 'done' || st === 'current'
                        ? 'font-label text-label-md'
                        : 'font-body text-body-sm'
                    } ${st === 'skipped' ? 'line-through' : ''}`}
                  >
                    {s.label}
                    {st === 'done' ? s.doneSuffix : st === 'skipped' ? ' (Fluxo 100% Território)' : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Abas Internas (Todas as 6 Abas Unificadas) */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md px-gutter-lg shadow-sm">
          <div role="tablist" aria-label="Abas da Pasta do Caso" className="flex items-center gap-gutter-sm overflow-x-auto">
            <button
              role="tab"
              aria-selected={subTab === 'visao_geral'}
              onClick={() => setSubTab('visao_geral')}
              className={`px-gutter-lg py-gutter-md border-b-2 font-label text-label-lg whitespace-nowrap transition-colors ${
                subTab === 'visao_geral'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Visão Geral e Dados Colaterais
            </button>
            <button
              role="tab"
              aria-selected={false}
              onClick={() => navigate('/agendamento')}
              className="px-gutter-lg py-gutter-md border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label text-label-lg whitespace-nowrap transition-colors"
            >
              Agendamentos (WhatsApp)
            </button>
            <button
              role="tab"
              aria-selected={subTab === 'entrevistas'}
              onClick={() => setSubTab('entrevistas')}
              className={`px-gutter-lg py-gutter-md border-b-2 font-label text-label-lg whitespace-nowrap transition-colors ${
                subTab === 'entrevistas'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Entrevistas ({selectedCase.interviews.length})
            </button>
            <button
              role="tab"
              aria-selected={subTab === 'visitas'}
              onClick={() => setSubTab('visitas')}
              className={`px-gutter-lg py-gutter-md border-b-2 font-label text-label-lg whitespace-nowrap transition-colors ${
                subTab === 'visitas'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Visitas e Campo ({caseVisits.length})
            </button>
            <button
              role="tab"
              aria-selected={subTab === 'anexos'}
              onClick={() => setSubTab('anexos')}
              className={`px-gutter-lg py-gutter-md border-b-2 font-label text-label-lg whitespace-nowrap transition-colors ${
                subTab === 'anexos'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Anexos e Registro Documental
            </button>
            <button
              role="tab"
              aria-selected={false}
              onClick={() => navigate('/laudo')}
              className="px-gutter-lg py-gutter-md border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label text-label-lg whitespace-nowrap transition-colors"
            >
              Laudo Oficial
            </button>
          </div>
        </div>

        {/* Conteúdo da Aba Ativa */}
        {subTab === 'visao_geral' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Coluna Esquerda (8 cols ~65%) */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              {/* Card Dados Pré-Preenchidos */}
              <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm flex-wrap">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Dados Pré-Preenchidos (eproc/SAJ)
                  </h2>
                  <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    Atualizado automaticamente na base TJMS
                  </span>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg pt-gutter-xs">
                  <div>
                    <span className="font-label text-label-sm text-on-surface-variant">Requerente</span>
                    <p className="font-body text-body-md text-on-surface font-medium">
                      {selectedCase.requerente.name} (CPF: {selectedCase.requerente.cpf})
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      WhatsApp: {selectedCase.requerente.whatsapp} • {selectedCase.requerente.address}
                    </p>
                  </div>
                  {selectedCase.requerido && (
                    <div>
                      <span className="font-label text-label-sm text-on-surface-variant">Requerido</span>
                      <p className="font-body text-body-md text-on-surface font-medium">
                        {selectedCase.requerido.name} (CPF: {selectedCase.requerido.cpf})
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        WhatsApp: {selectedCase.requerido.whatsapp} • {selectedCase.requerido.address}
                      </p>
                    </div>
                  )}
                  <div>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {selectedCase.subjectLabel}
                    </span>
                    <p className="font-body text-body-md text-on-surface font-medium tabular-nums">
                      {selectedCase.subjectName}
                      {selectedCase.subjectDetail ? ` • ${selectedCase.subjectDetail}` : ''}
                    </p>
                  </div>
                  <div>
                    <span className="font-label text-label-sm text-on-surface-variant">Magistrado(a)</span>
                    <p className="font-body text-body-md text-on-surface font-medium">
                      {selectedCase.magistrado}
                    </p>
                  </div>

                  {/* Campos Extras Automáticos da Psicologia (Seção 8.2 de requisitos.md) */}
                  {activeTechnician.role === 'psicologia' && (
                    <>
                      <div className="md:col-span-2 pt-gutter-sm border-t border-outline-variant grid grid-cols-1 md:grid-cols-2 gap-gutter-md bg-tertiary-container/30 p-gutter-md rounded">
                        <div>
                          <span className="font-label text-label-sm text-on-tertiary-container">
                            Relatora (Psicologia — Res. CFP 06/2019)
                          </span>
                          <p className="font-body text-body-sm text-on-surface font-medium">
                            {activeTechnician.name} • {activeTechnician.registry}
                          </p>
                        </div>
                        <div>
                          <span className="font-label text-label-sm text-on-tertiary-container">
                            Solicitante / Requisitante
                          </span>
                          <p className="font-body text-body-sm text-on-surface">
                            {selectedCase.solicitantePsico}
                          </p>
                        </div>
                        <div>
                          <span className="font-label text-label-sm text-on-tertiary-container">
                            Finalidade (Editável no Laudo)
                          </span>
                          <p className="font-body text-body-sm text-on-surface">
                            {selectedCase.finalidadePsico}
                          </p>
                        </div>
                        <div>
                          <span className="font-label text-label-sm text-on-tertiary-container">
                            Estagiária(o) Supervisionada(o) (Opcional)
                          </span>
                          <p className="font-body text-body-sm text-on-surface">
                            {selectedCase.estagiariaPsico || 'Não vinculado(a)'}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </article>

              {/* Card Processos Correlatos */}
              <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Processos Correlatos da Família (Busca Automática por CPF)
                  </h2>
                  <span className="font-label text-label-sm text-tertiary">
                    {selectedCase.correlatedProcesses.length} registro(s) encontrado(s)
                  </span>
                </header>
                {selectedCase.correlatedProcesses.length === 0 ? (
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Nenhum outro processo correlato localizado na base estadual do TJMS para os CPFs cadastrados.
                  </p>
                ) : (
                  <div className="flex flex-col gap-gutter-sm">
                    {selectedCase.correlatedProcesses.map((cp) => (
                      <div
                        key={cp.cnj}
                        className="p-gutter-md rounded border border-outline-variant bg-surface-container-low flex items-center justify-between gap-2 flex-wrap"
                      >
                        <div>
                          <div className="font-mono text-mono-md text-on-surface tabular-nums">
                            {cp.cnj} • {cp.vara}
                          </div>
                          <div className="font-body text-body-sm text-on-surface-variant">
                            {cp.classe} • Parte: {cp.parte}
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full font-label text-label-sm ${
                            cp.status === 'Em andamento'
                              ? 'bg-warning-container text-on-warning-container'
                              : 'bg-secondary-container text-on-secondary-container'
                          }`}
                        >
                          {cp.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </article>

              {/* Card Apoio IA — Quesitos Agrupados */}
              <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm flex-wrap">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Apoio IA — Quesitos Agrupados (R8)
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    IA Institucional • Apoio auxiliar sob revisão humana obrigatória
                  </span>
                </header>
                <ol className="list-decimal list-inside flex flex-col gap-gutter-sm font-body text-body-md text-on-surface">
                  {selectedCase.quesitos.map((q) => (
                    <li key={q.id}>
                      {q.text} <span className="text-on-surface-variant">({q.origin})</span>
                    </li>
                  ))}
                </ol>
              </article>
            </div>

            {/* Coluna Direita (4 cols ~35%) */}
            <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
              {/* Linha do Tempo Automática */}
              <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
                <header>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Linha do Tempo Automática de Procedimentos
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                    Pré-preenche automaticamente o item Procedimentos do Laudo.
                  </p>
                </header>
                <ol className="flex flex-col gap-gutter-md border-l-2 border-outline-variant pl-gutter-lg ml-2">
                  {selectedCase.timeline.map((ev) => (
                    <li key={ev.id} className="relative">
                      <span
                        className={`w-3 h-3 rounded-full absolute -left-[23px] top-1 ${
                          ev.state === 'current' ? 'bg-primary' : 'bg-secondary'
                        }`}
                      />
                      <div
                        className={`font-label text-label-md ${
                          ev.state === 'current' ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {ev.title}
                      </div>
                      <div className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {ev.timestamp}
                        {ev.detail ? ` • ${ev.detail}` : ''}
                      </div>
                    </li>
                  ))}
                </ol>
              </article>

              {/* Controle de Acesso e Compartilhamento */}
              <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
                <header>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Controle de Acesso e Compartilhamento
                  </h2>
                </header>
                <div className="p-gutter-md rounded bg-secondary-container/50 border border-secondary/20 flex items-center gap-gutter-sm">
                  <Lock className="w-5 h-5 text-secondary shrink-0" />
                  <span className="font-body text-body-sm text-on-secondary-container">
                    Apenas você ({activeTechnician.name}) tem acesso integral a esta pasta.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowShareModal(true)}
                  className="w-full py-2 px-gutter-md rounded border border-primary text-primary font-label text-label-md hover:bg-info-container transition-colors duration-state-change"
                >
                  + Autorizar colega para documento específico
                </button>
                <div className="pt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Log de Auditoria (Compartilhamento Granular)
                  </span>
                  {selectedCase.sharingGrants.length === 0 ? (
                    <p className="font-body text-body-sm text-on-surface-variant py-1">
                      Nenhum documento compartilhado no momento.
                    </p>
                  ) : (
                    selectedCase.sharingGrants.map((grant) => (
                      <div
                        key={grant.id}
                        className="p-gutter-sm rounded bg-surface-container-low border border-outline-variant flex items-center justify-between gap-gutter-sm"
                      >
                        <div className="min-w-0">
                          <div className="font-label text-label-sm text-on-surface truncate">
                            {grant.colleagueName} ({grant.colleagueRole})
                          </div>
                          <div className="font-body text-body-sm text-on-surface-variant truncate">
                            {grant.documentName} • {grant.grantedAt}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => revokeSharingGrant(selectedCase.id, grant.id)}
                          className="px-2 py-1 rounded bg-error-container text-on-error-container hover:bg-error hover:text-on-error font-label text-label-sm transition-colors shrink-0"
                        >
                          Revogar acesso
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </article>
            </div>
          </div>
        )}

        {subTab === 'entrevistas' && (
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Entrevistas Registradas nesta Pasta do Caso
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Suporta múltiplas instâncias por perfil de entrevistado (Adulto, Terceiro, Criança/Adolescente) com transcrição efêmera AIA opcional.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/entrevista')}
                className="inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container"
              >
                <Mic className="w-4 h-4" />
                Iniciar Nova Entrevista Modular
              </button>
            </div>
            {selectedCase.interviews.length === 0 ? (
              <div className="p-8 rounded bg-surface-container-low border border-outline-variant text-center text-on-surface-variant font-body text-body-md">
                Nenhuma entrevista registrada ainda. Clique em &ldquo;Iniciar Nova Entrevista Modular&rdquo; para abrir o roteiro.
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-md">
                {selectedCase.interviews.map((intv) => (
                  <div
                    key={intv.id}
                    className="p-gutter-lg rounded border border-outline-variant bg-surface-container-low flex items-start justify-between gap-4 flex-wrap"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-title text-title-md text-on-surface">
                          {intv.intervieweeName} ({intv.intervieweeProfile})
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-primary-tint text-on-primary-tint font-label text-label-sm">
                          {intv.instrumentalTitle}
                        </span>
                        {intv.usedTranscription && (
                          <span className="px-2 py-0.5 rounded-full bg-info-container text-on-info-container font-label text-label-sm">
                            Transcrição AIA (Sem áudio persistente)
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {intv.date} • {intv.modality}
                      </p>
                      <p className="font-body text-body-md text-on-surface mt-1">
                        {intv.notesPreview}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/entrevista')}
                      className="px-3 py-1.5 rounded border border-primary text-primary font-label text-label-sm hover:bg-info-container"
                    >
                      Abrir Roteiro
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {subTab === 'visitas' && (
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Visitas Domiciliares e Institucionais Vinculadas
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Os registros feitos offline no App TJMS Mobile sincronizam diretamente aqui, sem envio automático ao processo judicial.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/roteiro')}
                  className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-low"
                >
                  <MapPin className="w-4 h-4" />
                  Planejar Rota
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('mobile');
                    navigate('/mobile');
                  }}
                  className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container"
                >
                  <Smartphone className="w-4 h-4" />
                  Abrir no App Tablet
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {caseVisits.map((v) => (
                <div
                  key={v.id}
                  className="p-gutter-lg rounded border border-outline-variant bg-surface-container-low flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-title text-title-md text-on-surface">{v.title}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                        v.status === 'Sincronizada'
                          ? 'bg-secondary-container text-on-secondary-container'
                          : v.status === 'Salva Offline'
                          ? 'bg-warning-container text-on-warning-container'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {v.address} • {v.neighborhood}
                  </p>
                  {v.handwritingConvertedText && (
                    <p className="font-body text-body-sm text-on-surface bg-surface-container-lowest p-2 rounded border border-outline-variant">
                      &ldquo;{v.handwritingConvertedText}&rdquo;
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedVisitId(v.id);
                      setMode('mobile');
                      navigate('/mobile/visita');
                    }}
                    className="self-end text-tertiary font-label text-label-sm hover:underline"
                  >
                    Abrir formulário no App Tablet →
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {subTab === 'anexos' && (
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Anexos e Registro Documental (Guarda Segura — R15/R19)
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  A anexação de documentos apresentados pelas partes é estritamente facultativa, respeitando a autonomia técnica. Guarda inviolável sem expurgo automático no piloto.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                Guarda ≥ 5 anos / ECA
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {selectedCase.attachments.map((att) => {
                const isBlocked =
                  att.restrictedToPsychologist && activeTechnician.role !== 'psicologia';
                return (
                  <div
                    key={att.id}
                    className={`p-gutter-md rounded border flex items-center justify-between gap-3 flex-wrap ${
                      att.restrictedToPsychologist
                        ? 'bg-tertiary-container/30 border-tertiary/30'
                        : 'bg-surface-container-low border-outline-variant'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="font-label text-label-lg text-on-surface">
                          {isBlocked
                            ? 'Compartimento Exclusivo de Avaliação Psicológica (Acesso Restrito)'
                            : att.title}
                        </div>
                        <div className="font-body text-body-sm text-on-surface-variant">
                          {att.addedAt} • Responsável: {att.addedBy}
                          {att.note ? ` • ${att.note}` : ''}
                        </div>
                      </div>
                    </div>
                    {isBlocked ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                        <Lock className="w-3.5 h-3.5" />
                        Exclusivo Psicologia (Res. CFP 01/2009)
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm">
                        Disponível na Pasta
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Modal: Gerenciar Compartilhamento Autorizado (R15) */}
        {showShareModal && (
          <div className="fixed inset-0 z-40 bg-inverse-surface/50 flex items-center justify-center p-4">
            <div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-lg bg-surface-container-lowest rounded-md border border-outline-variant shadow-2xl overflow-hidden"
            >
              <div className="px-gutter-xl py-gutter-lg border-b border-outline-variant flex items-center justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    R15 • Controle Granular por Documento
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface mt-1">
                    Autorizar Compartilhamento Seletivo
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowShareModal(false)}
                  className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleGrantAccess} className="p-gutter-xl flex flex-col gap-gutter-md">
                <div className="p-gutter-md rounded bg-info-container text-on-info-container font-body text-body-sm">
                  O colega selecionado terá acesso <strong>exclusivamente ao documento indicado abaixo</strong>, com registro automático no log de auditoria e opção de revogação imediata.
                </div>
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">
                    Colega Técnico(a) Autorizado(a)
                  </label>
                  <select
                    value={shareColleagueId}
                    onChange={(e) => setShareColleagueId(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                  >
                    {COLLEAGUES_LIST.filter((c) => c.name !== activeTechnician.name).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} — {c.role} ({c.registry})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">
                    Documento Específico a Compartilhar
                  </label>
                  <select
                    value={shareDocument}
                    onChange={(e) => setShareDocument(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                  >
                    <option value="Síntese da Entrevista Social (16/12)">
                      Síntese da Entrevista Social (16/12)
                    </option>
                    <option value="Anexo: Certidão Escolar">Anexo: Certidão Escolar</option>
                    <option value="Registro de Visita Domiciliar (Santa Fé)">
                      Registro de Visita Domiciliar (Santa Fé)
                    </option>
                    <option value="Certidão de Confirmação WhatsApp">
                      Certidão de Confirmação WhatsApp
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">
                    Justificativa Técnica (Auditoria)
                  </label>
                  <input
                    type="text"
                    value={shareReason}
                    onChange={(e) => setShareReason(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                  />
                </div>
                <div className="pt-gutter-sm flex justify-end gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => setShowShareModal(false)}
                    className="px-gutter-lg py-2 rounded border border-outline-variant font-label text-label-md"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container"
                  >
                    <Plus className="w-4 h-4" />
                    Conceder Acesso Granular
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
