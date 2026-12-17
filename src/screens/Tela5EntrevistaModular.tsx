import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  AudioLines,
  Copy,
  GripVertical,
  Mic,
  Save,
  ShieldCheck,
  StopCircle,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { useEasp } from '../context/EaspContext';
import {
  InstrumentalBlock,
  PILOT_INSTRUMENTAIS,
  SIMULATED_AIA_TURNS,
  TranscriptTurn,
} from '../data/instrumentais';

export const Tela5EntrevistaModular: React.FC = () => {
  const { selectedCase, activeTechnician, addInterviewToCase, showToast } = useEasp();
  const navigate = useNavigate();

  const defaultInstId =
    activeTechnician.role === 'psicologia'
      ? 'psicologia-padrao'
      : selectedCase.actionType === 'Interdição / Curatela'
      ? 'interdicao-ss'
      : selectedCase.actionType === 'Alimentos'
      ? 'alimentos-ss'
      : selectedCase.actionType === 'Filiação Socioafetiva'
      ? 'socioafetiva-ss'
      : 'guarda-ss';

  const [instrumentalId, setInstrumentalId] = useState<string>(defaultInstId);
  const currentSpec =
    PILOT_INSTRUMENTAIS.find((i) => i.id === instrumentalId) || PILOT_INSTRUMENTAIS[0];

  const [intervieweeProfile, setIntervieweeProfile] = useState<string>(
    currentSpec.intervieweeProfiles[0]
  );
  const [isRemoteTeams, setIsRemoteTeams] = useState(false);
  const [showConditional, setShowConditional] = useState(true);
  const [blocks, setBlocks] = useState<InstrumentalBlock[]>(currentSpec.blocks);
  const [activeBlockId, setActiveBlockId] = useState<string>(
    currentSpec.blocks[1]?.id || currentSpec.blocks[0].id
  );

  // Answers state keyed by questionId
  const [checkedMap, setCheckedMap] = useState<Record<string, string[]>>({});
  const [textMap, setTextMap] = useState<Record<string, string>>({});
  const [finalObs, setFinalObs] = useState<string>(
    'Entrevistada demonstrou disponibilidade para o diálogo e trouxe comprovantes de matrícula escolar e carteira de vacinação atualizada.'
  );

  // AIA Live Transcription (zero persistent audio)
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [consentPartyChecked, setConsentPartyChecked] = useState(true);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcriptTurns, setTranscriptTurns] = useState<TranscriptTurn[]>(
    SIMULATED_AIA_TURNS.slice(0, 2)
  );
  const [simIndex, setSimIndex] = useState(2);

  // Sync blocks & defaults when instrumental changes
  useEffect(() => {
    const spec = PILOT_INSTRUMENTAIS.find((i) => i.id === instrumentalId) || PILOT_INSTRUMENTAIS[0];
    setBlocks(spec.blocks);
    setActiveBlockId(spec.blocks[1]?.id || spec.blocks[0].id);
    setIntervieweeProfile(spec.intervieweeProfiles[0]);
    const initChecks: Record<string, string[]> = {};
    const initTexts: Record<string, string> = {};
    spec.blocks.forEach((b) =>
      b.questions.forEach((q) => {
        initChecks[q.id] = q.defaultChecked || [];
        initTexts[q.id] = q.defaultText || '';
      })
    );
    setCheckedMap((prev) => ({ ...initChecks, ...prev }));
    setTextMap((prev) => ({ ...initTexts, ...prev }));
  }, [instrumentalId]);

  // Simulate live AIA streaming turns while active
  useEffect(() => {
    if (!isTranscribing) return;
    if (simIndex >= SIMULATED_AIA_TURNS.length) return;
    const timer = window.setTimeout(() => {
      setTranscriptTurns((prev) => [...prev, SIMULATED_AIA_TURNS[simIndex]]);
      setSimIndex((i) => i + 1);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [isTranscribing, simIndex]);

  const visibleBlocks = blocks.filter((b) => showConditional || !b.conditional);
  const activeBlock =
    visibleBlocks.find((b) => b.id === activeBlockId) || visibleBlocks[0] || blocks[0];

  const moveBlock = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= visibleBlocks.length) return;
    const idA = visibleBlocks[index].id;
    const idB = visibleBlocks[target].id;
    setBlocks((prev) => {
      const next = [...prev];
      const idxA = next.findIndex((b) => b.id === idA);
      const idxB = next.findIndex((b) => b.id === idB);
      [next[idxA], next[idxB]] = [next[idxB], next[idxA]];
      return next;
    });
  };

  const toggleOption = (qId: string, option: string) => {
    setCheckedMap((prev) => {
      const curr = prev[qId] || [];
      const exists = curr.includes(option);
      return {
        ...prev,
        [qId]: exists ? curr.filter((o) => o !== option) : [...curr, option],
      };
    });
  };

  const handleCopyExcerpt = (excerpt: string) => {
    const targetQ = activeBlock?.questions[0];
    if (targetQ) {
      setTextMap((prev) => ({
        ...prev,
        [targetQ.id]: prev[targetQ.id]
          ? `${prev[targetQ.id]}\n[Trecho copiado da transcrição AIA]: ${excerpt}`
          : `[Trecho copiado da transcrição AIA]: ${excerpt}`,
      }));
      showToast(
        'Trecho copiado para o campo ativo',
        'Apenas registro de apoio na entrevista — vedada reprodução literal automática no Laudo.',
        'info'
      );
    }
  };

  const handleStartTranscription = () => {
    if (!consentPartyChecked) return;
    setShowConsentModal(false);
    setIsTranscribing(true);
    showToast(
      'Transcrição efêmera (Motor AIA/STI) iniciada',
      'Processamento exclusivo em memória. Nenhum arquivo de áudio está sendo gravado.',
      'info'
    );
  };

  const handleStopTranscription = () => {
    setIsTranscribing(false);
    showToast(
      'Transcrição encerrada e buffer de áudio descartado',
      'Nenhum arquivo de áudio foi persistido no sistema.',
      'warning'
    );
  };

  const handleSaveInterview = () => {
    addInterviewToCase(selectedCase.id, {
      instrumentalTitle: currentSpec.name,
      intervieweeProfile,
      intervieweeName: selectedCase.requerente.name,
      date: '17/12/2026 às 10:30',
      modality: isRemoteTeams ? 'Remota (Teams)' : 'Presencial (Fórum)',
      usedTranscription: isTranscribing || transcriptTurns.length > 2,
      notesPreview: finalObs.slice(0, 180),
    });
    navigate('/caso');
  };

  return (
    <div className="min-h-full flex flex-col bg-surface">
      {/* Barra Superior Fixa da Entrevista (Sem Sidebar — Modo Foco) */}
      <header className="bg-surface-container-lowest border-b border-outline-variant px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-lg sticky top-0 z-20 flex-wrap">
        <div className="flex items-center gap-gutter-md">
          <button
            type="button"
            onClick={() => navigate('/caso')}
            aria-label="Voltar para Pasta do Caso"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <p className="font-label text-label-sm text-on-surface-variant">
              Pasta do Caso &gt; Nova Entrevista &gt; {currentSpec.name}
            </p>
            <h1 className="font-headline text-headline-md text-on-surface">
              Entrevista Técnica Modular
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-gutter-md flex-wrap">
          {/* Seletor de Instrumental do Piloto */}
          <div className="flex items-center gap-gutter-sm">
            <label htmlFor="inst-select" className="font-label text-label-sm text-on-surface-variant">
              Instrumental:
            </label>
            <select
              id="inst-select"
              value={instrumentalId}
              onChange={(e) => setInstrumentalId(e.target.value)}
              className="rounded border border-outline-variant bg-surface-container-low font-label text-label-md text-on-surface py-1.5 max-w-[270px]"
            >
              {PILOT_INSTRUMENTAIS.map((inst) => (
                <option key={inst.id} value={inst.id}>
                  {inst.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <label htmlFor="perfil-entrevistado" className="font-label text-label-sm text-on-surface-variant">
              Entrevistado:
            </label>
            <select
              id="perfil-entrevistado"
              value={intervieweeProfile}
              onChange={(e) => setIntervieweeProfile(e.target.value)}
              className="rounded border border-outline-variant bg-surface-container-low font-label text-label-md text-on-surface py-1.5"
            >
              {currentSpec.intervieweeProfiles.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setIsRemoteTeams((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border font-label text-label-sm transition-colors ${
              isRemoteTeams
                ? 'border-tertiary bg-tertiary-container text-on-tertiary-container'
                : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <Video className="w-4 h-4" />
            {isRemoteTeams ? 'Teams (Remoto)' : 'Presencial'}
          </button>

          <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-info-container text-on-info-container font-label text-label-sm">
            <AudioLines className="w-4 h-4" />
            Transcrição em tempo real • Sem gravação de áudio
          </span>

          {!isTranscribing ? (
            <button
              type="button"
              onClick={() => setShowConsentModal(true)}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors"
            >
              <Mic className="w-[18px] h-[18px]" />
              <span>Iniciar Transcrição</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSaveInterview}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2 rounded bg-secondary text-on-secondary font-label text-label-md hover:opacity-95"
            >
              <Save className="w-[18px] h-[18px]" />
              <span>Salvar na Pasta do Caso</span>
            </button>
          )}
        </div>
      </header>

      {/* Banner de Controle da Transcrição Ativa */}
      {isTranscribing && (
        <div
          role="status"
          className="bg-info-container border-b border-tertiary/20 px-gutter-xl py-gutter-sm flex items-center justify-between gap-gutter-md flex-wrap"
        >
          <div className="flex items-center gap-gutter-sm text-on-info-container">
            <ShieldCheck className="w-5 h-5 text-tertiary shrink-0" />
            <span className="font-body text-body-sm">
              <strong>Transcrição facultativa (Motor AIA/STI) ativa</strong> — O áudio NÃO está sendo gravado nem armazenado. Consentimento prévio da parte confirmado (sem comunicação com advogados).
            </span>
          </div>
          <button
            type="button"
            onClick={handleStopTranscription}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-error-container text-on-error-container border border-error/20 font-label text-label-sm hover:bg-error hover:text-on-error transition-colors"
          >
            <StopCircle className="w-4 h-4" />
            <span>Pausar / Encerrar Transcrição</span>
          </button>
        </div>
      )}

      {/* Lembrete Art. 6º Res. CFESS 1.114/2025 em Atendimento Remoto */}
      {isRemoteTeams && (
        <div className="bg-warning-container border-b border-warning/30 px-gutter-xl py-gutter-sm flex items-center gap-gutter-sm text-on-warning-container font-body text-body-sm">
          <Video className="w-4 h-4 shrink-0" />
          <span>
            <strong>Atendimento Remoto (Teams — Art. 6º Res. CFESS nº 1.114/2025):</strong> informe seu registro profissional ({activeTechnician.registry}) e oriente a parte a permanecer em local reservado que garanta sigilo.
          </span>
        </div>
      )}

      {/* Layout em 3 Colunas (3 / 6 / 3) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg p-gutter-lg items-start">
        {/* Coluna Esquerda (3 cols): Navegação Flexível de Blocos */}
        <aside
          aria-label="Blocos do Instrumental"
          className="lg:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant">
            <h2 className="font-title text-title-md text-on-surface">
              Blocos ({visibleBlocks.length})
            </h2>
            <span className="font-label text-label-sm text-on-surface-variant">Reordenável</span>
          </div>

          <label className="flex items-center justify-between p-gutter-sm rounded bg-surface-container-low border border-outline-variant cursor-pointer">
            <span className="font-label text-label-sm text-on-surface">Blocos Condicionais</span>
            <input
              type="checkbox"
              checked={showConditional}
              onChange={(e) => setShowConditional(e.target.checked)}
              className="rounded text-primary focus:ring-primary"
            />
          </label>

          <ul className="flex flex-col gap-gutter-xs">
            {visibleBlocks.map((b, idx) => {
              const isActive = b.id === activeBlock?.id;
              return (
                <li
                  key={b.id}
                  className={`flex items-center justify-between gap-1 p-2 rounded transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary font-label text-label-sm'
                      : b.completed
                      ? 'bg-secondary-container/50 text-on-secondary-container font-label text-label-sm'
                      : b.conditional
                      ? 'hover:bg-surface-container-low text-on-surface-variant font-body text-body-sm'
                      : 'hover:bg-surface-container-low text-on-surface font-body text-body-sm'
                  }`}
                  onClick={() => setActiveBlockId(b.id)}
                >
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <GripVertical className="w-4 h-4 shrink-0 opacity-70" />
                    <span className="truncate">{b.shortLabel}</span>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => moveBlock(idx, -1)}
                      disabled={idx === 0}
                      aria-label="Mover bloco para cima"
                      className="p-0.5 rounded hover:bg-black/10 disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveBlock(idx, 1)}
                      disabled={idx === visibleBlocks.length - 1}
                      aria-label="Mover bloco para baixo"
                      className="p-0.5 rounded hover:bg-black/10 disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="font-body text-body-sm text-on-surface-variant border-t border-outline-variant pt-gutter-sm">
            Navegação livre e sem obrigatoriedade bloqueante (R6).
          </p>
        </aside>

        {/* Coluna Central (6 cols): Formulário Híbrido e Expansível */}
        <main className="lg:col-span-6 flex flex-col gap-gutter-lg">
          {/* Cabeçalho Pré-Preenchido (R7 — adaptado por Profissão) */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <div>
              <span className="font-label text-label-sm text-on-surface-variant">Processo</span>
              <p className="font-mono text-mono-md text-on-surface tabular-nums">
                {selectedCase.cnj}
              </p>
            </div>
            <div>
              <span className="font-label text-label-sm text-on-surface-variant">Vara / Comarca</span>
              <p className="font-body text-body-sm text-on-surface">
                {selectedCase.vara} • {selectedCase.comarca}
              </p>
            </div>
            <div>
              <span className="font-label text-label-sm text-on-surface-variant">
                {activeTechnician.role === 'psicologia' ? 'Relatora (CRP)' : 'Técnico(a) (CRESS)'}
              </span>
              <p className="font-body text-body-sm text-on-surface">
                {activeTechnician.name} • {activeTechnician.registry}
              </p>
            </div>
          </section>

          {/* Perguntas Híbridas do Bloco Ativo */}
          {activeBlock && (
            <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="px-2 py-0.5 rounded-full bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    {currentSpec.subtitle}
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface mt-2">
                    {activeBlock.fullTitle}
                  </h2>
                </div>
              </div>

              {activeBlock.questions.map((q, idx) => {
                const selectedOpts = checkedMap[q.id] || [];
                return (
                  <div
                    key={q.id}
                    className={`flex flex-col gap-gutter-sm ${
                      idx > 0 ? 'pt-gutter-md border-t border-outline-variant' : ''
                    }`}
                  >
                    <span className="font-label text-label-md text-on-surface">{q.label}</span>
                    {q.options && q.options.length > 0 && (
                      <div className="flex items-center gap-gutter-sm flex-wrap">
                        {q.options.map((opt) => {
                          const checked = selectedOpts.includes(opt);
                          return (
                            <label
                              key={opt}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded cursor-pointer transition-colors ${
                                checked
                                  ? 'border border-primary bg-info-container font-label text-label-sm text-primary'
                                  : 'border border-outline-variant font-body text-body-sm text-on-surface hover:bg-surface-container-low'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleOption(q.id, opt)}
                                className="rounded text-primary focus:ring-primary"
                              />
                              <span>{opt}</span>
                            </label>
                          );
                        })}
                      </div>
                    )}
                    <textarea
                      rows={3}
                      value={textMap[q.id] ?? ''}
                      onChange={(e) =>
                        setTextMap((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Espaço para registro livre expansível..."
                      className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md text-on-surface focus:border-tertiary focus:ring-tertiary"
                    />
                  </div>
                );
              })}
            </section>
          )}

          {/* Bloco Final Obrigatório (Texto Livre Ilimitado) */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface">
              Bloco Final — Observações Técnicas (Texto Livre Ilimitado)
            </h3>
            <textarea
              rows={4}
              value={finalObs}
              onChange={(e) => setFinalObs(e.target.value)}
              placeholder="Registre impressões técnicas, dinâmica da escuta qualificada e encaminhamentos..."
              className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md text-on-surface focus:border-tertiary focus:ring-tertiary"
            />
            <div className="pt-gutter-sm flex justify-end">
              <button
                type="button"
                onClick={handleSaveInterview}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-secondary text-on-secondary font-label text-label-lg hover:opacity-95"
              >
                <Save className="w-[18px] h-[18px]" />
                Salvar Entrevista na Pasta do Caso
              </button>
            </div>
          </section>
        </main>

        {/* Coluna Direita (3 cols): Painel Lateral da Transcrição (Motor AIA/STI) */}
        <aside
          aria-label="Transcrição em Tempo Real"
          className="lg:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant">
              <h2 className="font-title text-title-md text-on-surface">Transcrição (Ao Vivo)</h2>
              <span
                className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                  isTranscribing
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'bg-surface-container text-on-surface-variant'
                }`}
              >
                {isTranscribing ? 'Ativa' : 'Em espera'}
              </span>
            </header>

            <div className="flex flex-col gap-gutter-md text-body-sm max-h-[520px] overflow-y-auto pr-1">
              {transcriptTurns.map((turn) =>
                turn.speaker === 'tecnico' ? (
                  <div
                    key={turn.id}
                    className="p-gutter-sm rounded bg-surface-container-low border border-outline-variant"
                  >
                    <div className="font-label text-label-sm text-primary mb-0.5">
                      {activeTechnician.roleLabel} ({turn.time})
                    </div>
                    <p className="text-on-surface">{turn.text}</p>
                  </div>
                ) : (
                  <div
                    key={turn.id}
                    className="p-gutter-sm rounded bg-info-container/40 border border-tertiary/20 flex flex-col gap-gutter-sm"
                  >
                    <div>
                      <div className="font-label text-label-sm text-tertiary mb-0.5">
                        {turn.speakerLabel}
                      </div>
                      <p className="text-on-surface">{turn.text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyExcerpt(turn.text)}
                      className="self-end inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-lowest border border-outline-variant text-primary font-label text-label-sm hover:bg-surface-container transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copiar trecho para o campo
                    </button>
                  </div>
                )
              )}
            </div>
          </div>

          <footer className="p-gutter-sm rounded bg-warning-container/60 text-on-warning-container font-label text-label-sm flex items-center gap-1.5">
            <Trash2 className="w-4 h-4 shrink-0" />
            <span>Apenas apoio de registro. Áudio descartado em tempo real.</span>
          </footer>
        </aside>
      </div>

      {/* Modal de Consentimento Prévio da Parte (R5 — Motor AIA/STI) */}
      {showConsentModal && (
        <div className="fixed inset-0 z-40 bg-inverse-surface/50 flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg bg-surface-container-lowest rounded-md border border-outline-variant shadow-2xl overflow-hidden"
          >
            <div className="px-gutter-xl py-gutter-lg border-b border-outline-variant flex items-center justify-between">
              <div>
                <span className="px-2 py-0.5 rounded bg-info-container text-on-info-container font-label text-label-sm">
                  R5 • Motor AIA / STI (Sem Gravação Persistente)
                </span>
                <h2 className="font-headline text-headline-md text-on-surface mt-1">
                  Confirmação de Consentimento Prévio da Parte
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowConsentModal(false)}
                className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-gutter-xl flex flex-col gap-gutter-md">
              <div className="p-gutter-md rounded bg-warning-container border border-warning/30 text-on-warning-container font-body text-body-sm">
                <strong>Garantia Técnica e Ética:</strong> o E-ASP <strong>NUNCA grava nem armazena arquivos de áudio</strong>. A voz é processada apenas em memória efêmera pelo motor institucional do Projeto Atermação Inteligente (AIA) e descartada imediatamente após gerar o texto de apoio.
              </div>
              <label className="flex items-start gap-gutter-sm p-gutter-md rounded border border-outline-variant bg-surface-container-low cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentPartyChecked}
                  onChange={(e) => setConsentPartyChecked(e.target.checked)}
                  className="mt-1 rounded text-primary focus:ring-primary"
                />
                <span className="font-body text-body-sm text-on-surface">
                  Confirmo que informei previamente a parte entrevistada (sem comunicação ou intermediação de advogados) sobre o uso facultativo da transcrição em tempo real sem gravação de áudio, e obtive seu <strong>consentimento livre e revogável a qualquer momento</strong>.
                </span>
              </label>
              <div className="flex justify-end gap-gutter-md pt-2">
                <button
                  type="button"
                  onClick={() => setShowConsentModal(false)}
                  className="px-gutter-lg py-2 rounded border border-outline-variant font-label text-label-md"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={!consentPartyChecked}
                  onClick={handleStartTranscription}
                  className="inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container disabled:opacity-50"
                >
                  <Mic className="w-4 h-4" />
                  Confirmar e Ativar Transcrição
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
