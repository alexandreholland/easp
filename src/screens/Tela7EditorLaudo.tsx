import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ListOrdered,
  Mic,
  Save,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { useEasp } from '../context/EaspContext';
import { ASSET_LOGO_TJMS } from '../data/mockData';

type ReportModel = 'social' | 'psicologico';

interface FootnoteItem {
  num: number;
  text: string;
}

export const Tela7EditorLaudo: React.FC = () => {
  const { selectedCase, activeTechnician, signAndSendReport, showToast } = useEasp();
  const navigate = useNavigate();

  const [reportModel, setReportModel] = useState<ReportModel>(
    activeTechnician.role === 'psicologia' ? 'psicologico' : 'social'
  );

  // Sync default report model when user switches profession in prototype bar
  useEffect(() => {
    setReportModel(activeTechnician.role === 'psicologia' ? 'psicologico' : 'social');
  }, [activeTechnician.role]);

  // Editable sections
  const [objetoText, setObjetoText] = useState(
    `Trata-se de estudo técnico determinado pelo Juízo da ${selectedCase.vara} da Comarca de ${selectedCase.comarca} para subsidiar decisão acerca de ${selectedCase.actionFullTitle} referente a ${selectedCase.subjectName}.`
  );
  const [analiseText, setAnaliseText] = useState(
    'A dinâmica familiar observada evidencia vínculo afetivo preservado e rede de apoio intergeracional ativa. Conforme aponta a literatura especializada sobre proteção integral e convivência familiar [1], a manutenção da rotina escolar e dos cuidados cotidianos favorece a estabilidade emocional da criança.'
  );
  const [conclusaoText, setConclusaoText] = useState(
    'Diante do exposto, sob o ponto de vista técnico, sugere-se a manutenção da residência de referência materna com ampla convivência paterna assistida inicialmente, ressalvada a natureza dinâmica do contexto familiar e a validade temporal desta avaliação técnica.'
  );

  // Footnotes
  const [footnotes, setFootnotes] = useState<FootnoteItem[]>([
    {
      num: 1,
      text: 'FÁVERO, Eunice Teresinha. Questão Social e Perda do Poder Familiar. São Paulo: Veras Editora, 2007.',
    },
  ]);
  const [showFootnoteModal, setShowFootnoteModal] = useState(false);
  const [newFootnoteText, setNewFootnoteText] = useState(
    'CFP — Conselho Federal de Psicologia. Resolução CFP nº 06/2019: Institui regras para a elaboração de documentos escritos produzidos pela(o) psicóloga(o). Brasília, 2019.'
  );

  // AI Panel
  const [aiSuggestion, setAiSuggestion] = useState(
    'Os dados colhidos na visita escolar confirmam frequência regular de 96% e acompanhamento pedagógico contínuo pela genitora, corroborando a estabilidade da rotina cotidiana.'
  );
  const [isDictating, setIsDictating] = useState(false);

  // Signature ICP-Brasil Modal
  const [showSignModal, setShowSignModal] = useState(false);
  const [reviewConfirmed, setReviewConfirmed] = useState(true);
  const [icpPin, setIcpPin] = useState('••••••••');

  const autoTimelineText = selectedCase.timeline
    .map((ev) => `${ev.title} (${ev.timestamp.split(' ')[0]})`)
    .join('; ') + '.';

  const handleInsertFootnote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFootnoteText.trim()) return;
    const nextNum = footnotes.length + 1;
    setFootnotes((prev) => [...prev, { num: nextNum, text: newFootnoteText.trim() }]);
    setAnaliseText((prev) => `${prev.trim()} [${nextNum}]`);
    setNewFootnoteText('');
    setShowFootnoteModal(false);
    showToast(`Nota de rodapé [${nextNum}] inserida`, 'Referência adicionada ao texto e ao rodapé da folha A4.', 'info');
  };

  const handleVoiceDictation = () => {
    setIsDictating(true);
    showToast(
      'Ditado por voz (Motor AIA) ativo',
      'Processamento efêmero sem gravação persistente de áudio...',
      'info'
    );
    window.setTimeout(() => {
      setAnaliseText((prev) =>
        `${prev.trim()} Em escuta qualificada, constatou-se ainda que a criança mantém rotina estruturada de saúde, lazer e convivência comunitária.`
      );
      setIsDictating(false);
      showToast('Trecho ditado inserido na Análise', 'Áudio efêmero descartado automaticamente.');
    }, 1500);
  };

  const handleAiPrompt = (kind: 'rascunho' | 'bibliografia' | 'quesitos') => {
    if (kind === 'rascunho') {
      setAiSuggestion(
        'A partir das entrevistas e visitas registradas na Pasta do Caso, observa-se que o núcleo familiar materno dispõe de moradia adequada no Bairro Santa Fé, renda formal estável e rede de apoio intergeracional próxima à unidade escolar.'
      );
    } else if (kind === 'bibliografia') {
      setAiSuggestion(
        'Sugestão de referência ABNT (Nota de Rodapé): SHINE, Sidney. Avaliação Psicológica e Lei: adoção, vitimização, separação conjugal, dano psíquico e outros temas. São Paulo: Casa do Psicólogo, 2005.'
      );
    } else {
      setAiSuggestion(
        `Conferência de Quesitos (${selectedCase.quesitos.length}/${selectedCase.quesitos.length}): todos os quesitos do Juízo e Ministério Público foram contemplados nas seções de Síntese/Análise e Conclusão.`
      );
    }
  };

  const handleInsertAiSuggestion = () => {
    if (!aiSuggestion.trim()) return;
    setAnaliseText((prev) => `${prev.trim()}\n\n${aiSuggestion.trim()}`);
    showToast(
      'Sugestão revisada inserida no Laudo',
      'Lembrete CNJ 615/2025: autoria e responsabilidade técnica exclusivas do(a) signatário(a).',
      'info'
    );
  };

  const handleSignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewConfirmed) return;
    const protocol = `EPROC-2026-${Math.floor(100000 + Math.random() * 899999)}`;
    signAndSendReport(
      selectedCase.id,
      reportModel === 'social' ? 'Laudo Social' : 'Laudo Psicológico',
      protocol
    );
    setShowSignModal(false);
  };

  const signerName =
    reportModel === 'social' ? 'Franciany Carvalho' : 'Alessandra Maciel';
  const signerMeta =
    reportModel === 'social'
      ? 'Assistente Social • CRESS/MS 1234 • Assinatura Eletrônica ICP-Brasil'
      : 'Psicóloga • CRP 14/04521 • Assinatura Eletrônica ICP-Brasil';

  return (
    <div className="min-h-full flex flex-col bg-surface">
      {/* Barra de Ações Superior (Branca, Sticky, Sem Sidebar) */}
      <header className="bg-surface-container-lowest border-b border-outline-variant px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-lg sticky top-0 z-20 flex-wrap">
        <div className="flex items-center gap-gutter-md flex-wrap">
          <button
            type="button"
            onClick={() => navigate('/caso')}
            aria-label="Voltar para Pasta do Caso"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setReportModel('social')}
              className={`px-3 py-1.5 rounded font-label text-label-sm transition-colors ${
                reportModel === 'social'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              Laudo Social (SS)
            </button>
            <button
              type="button"
              onClick={() => setReportModel('psicologico')}
              className={`px-3 py-1.5 rounded font-label text-label-sm transition-colors ${
                reportModel === 'psicologico'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              Laudo Psicológico (Res. CFP 06/2019)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm flex-wrap">
          <button
            type="button"
            onClick={handleVoiceDictation}
            disabled={isDictating}
            className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-sm hover:bg-surface-container-low disabled:opacity-60"
          >
            <Mic className={`w-[18px] h-[18px] ${isDictating ? 'text-error animate-pulse' : 'text-tertiary'}`} />
            <span>{isDictating ? 'Ouvindo (AIA)...' : 'Ditar por Voz'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowFootnoteModal(true)}
            className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-sm hover:bg-surface-container-low"
          >
            <ListOrdered className="w-[18px] h-[18px]" />
            <span>Inserir Nota de Rodapé</span>
          </button>
          <button
            type="button"
            onClick={() =>
              showToast('Rascunho salvo na Pasta do Caso', 'Alterações protegidas com sigilo profissional.', 'info')
            }
            className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-sm hover:bg-surface-container-low"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Rascunho</span>
          </button>
          <button
            type="button"
            onClick={() => setShowSignModal(true)}
            className="inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded bg-secondary text-on-secondary font-label text-label-md hover:opacity-95 transition-opacity"
          >
            <BadgeCheck className="w-[18px] h-[18px]" />
            <span>Assinar (ICP-Brasil) e Concluir/Enviar ao eproc</span>
          </button>
        </div>
      </header>

      {/* Banner de Protocolo se já assinado */}
      {selectedCase.reportProtocol && (
        <div className="bg-secondary-container border-b border-secondary/30 px-gutter-xl py-2 flex items-center justify-between text-on-secondary-container font-label text-label-sm">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-secondary" />
            Documento assinado eletronicamente (ICP-Brasil) e protocolado no eproc/SAJ — Protocolo {selectedCase.reportProtocol} ({selectedCase.reportSignedAt}) • SICOP atualizado automaticamente.
          </span>
        </div>
      )}

      {/* Área de Trabalho: Folha A4 (8 cols) + Painel IA (4 cols) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl p-gutter-xl items-start">
        {/* Folha de Documento A4 Digital */}
        <main className="lg:col-span-8 flex justify-center">
          <article className="w-full max-w-[780px] bg-surface-container-lowest border border-outline-variant rounded-sm shadow-md p-8 sm:p-10 flex flex-col justify-between gap-gutter-xl min-h-[840px]">
            <div className="flex flex-col gap-gutter-lg">
              {/* Cabeçalho Oficial TJMS */}
              <header className="flex items-center justify-between border-b-2 border-primary pb-gutter-md gap-4">
                <img
                  src={ASSET_LOGO_TJMS}
                  alt="Poder Judiciário de Mato Grosso do Sul"
                  className="h-12 w-auto object-contain"
                />
                <div className="text-right">
                  <p className="font-label text-label-sm text-primary uppercase">
                    Comarca de Campo Grande
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Coordenadoria Psicossocial Forense
                  </p>
                </div>
              </header>

              <h1 className="text-center font-headline text-headline-lg text-on-surface tracking-wide uppercase">
                {reportModel === 'social' ? 'LAUDO SOCIAL' : 'LAUDO PSICOLÓGICO'}
              </h1>

              {/* Seção I / 1 — Identificação */}
              <section className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-primary uppercase">
                  {reportModel === 'social' ? 'I – IDENTIFICAÇÃO' : '1 – IDENTIFICAÇÃO'}
                </h2>
                <div className="p-gutter-md rounded bg-surface-container-low border border-outline-variant font-body text-body-sm text-on-surface grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
                  <p className="tabular-nums">
                    <strong>Autos nº:</strong> {selectedCase.cnj}
                  </p>
                  <p>
                    <strong>Ação:</strong> {selectedCase.actionFullTitle}
                  </p>
                  <p>
                    <strong>Partes:</strong> {selectedCase.partiesShort}
                  </p>
                  <p className="tabular-nums">
                    <strong>{selectedCase.subjectLabel}:</strong> {selectedCase.subjectName}
                  </p>
                  {reportModel === 'psicologico' && (
                    <>
                      <p>
                        <strong>Relatora:</strong> Alessandra Maciel (CRP 14/04521)
                      </p>
                      <p>
                        <strong>Requisitante:</strong> {selectedCase.solicitantePsico}
                      </p>
                      <p className="sm:col-span-2">
                        <strong>Finalidade:</strong> {selectedCase.finalidadePsico}
                      </p>
                      {selectedCase.estagiariaPsico && (
                        <p className="sm:col-span-2">
                          <strong>Estagiária (Res. CFP 05/2025):</strong> {selectedCase.estagiariaPsico}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </section>

              {/* Seção II / 2 — Objeto / Descrição da Demanda */}
              <section className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-primary uppercase">
                  {reportModel === 'social'
                    ? 'II – OBJETO DO ESTUDO SOCIAL'
                    : '2 – DESCRIÇÃO DA DEMANDA'}
                </h2>
                <textarea
                  rows={2}
                  value={objetoText}
                  onChange={(e) => setObjetoText(e.target.value)}
                  className="w-full rounded border border-transparent hover:border-outline-variant focus:border-tertiary bg-transparent font-body text-body-md text-on-surface leading-relaxed p-1.5 -m-1.5"
                />
              </section>

              {/* Seção III / 3 — Procedimentos (Cronologia Automática) */}
              <section className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between">
                  <h2 className="font-title text-title-md text-primary uppercase">
                    {reportModel === 'social' ? 'III – PROCEDIMENTOS' : '3 – PROCEDIMENTOS'}
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    Pré-preenchido da Linha do Tempo
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface leading-relaxed tabular-nums">
                  {autoTimelineText}
                </p>
              </section>

              {/* Seção IV / 4 — Síntese Social / Análise */}
              <section className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-primary uppercase">
                  {reportModel === 'social' ? 'IV – SÍNTESE SOCIAL' : '4 – ANÁLISE'}
                </h2>
                <textarea
                  rows={5}
                  value={analiseText}
                  onChange={(e) => setAnaliseText(e.target.value)}
                  className="w-full rounded border border-outline-variant/60 focus:border-tertiary bg-surface-container-low/40 font-body text-body-md text-on-surface leading-relaxed p-2.5"
                />
              </section>

              {/* Seção V / 5 — Parecer Social / Conclusão */}
              <section className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-primary uppercase">
                  {reportModel === 'social' ? 'V – PARECER SOCIAL' : '5 – CONCLUSÃO'}
                </h2>
                <textarea
                  rows={3}
                  value={conclusaoText}
                  onChange={(e) => setConclusaoText(e.target.value)}
                  className="w-full rounded border border-outline-variant/60 focus:border-tertiary bg-surface-container-low/40 font-body text-body-md text-on-surface leading-relaxed p-2.5"
                />
                {reportModel === 'psicologico' && (
                  <p className="font-body text-body-sm text-on-surface-variant italic bg-tertiary-container/25 border border-tertiary/20 rounded p-2">
                    <strong>Cláusula de Validade Temporal (Res. CFP nº 06/2019):</strong> este documento refere-se ao recorte temporal da avaliação realizada, considerando a natureza dinâmica e não definitiva dos fenômenos psicológicos e das relações familiares.
                  </p>
                )}
              </section>
            </div>

            {/* Rodapé da Folha A4 (Notas de Rodapé + Paginação Fracionada + Assinatura ICP-Brasil) */}
            <footer className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1">
                {footnotes.map((fn) => (
                  <p key={fn.num} className="font-body text-body-sm text-on-surface-variant">
                    <sup className="font-label text-tertiary mr-1">[{fn.num}]</sup>
                    {fn.text}
                  </p>
                ))}
              </div>
              <div className="flex items-end justify-between pt-gutter-sm border-t border-outline-variant flex-wrap gap-2">
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  Página 1 de 4
                </span>
                <div className="text-right">
                  <p className="font-label text-label-md text-on-surface">{signerName}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">{signerMeta}</p>
                </div>
              </div>
            </footer>
          </article>
        </main>

        {/* Painel Lateral Direito (4 cols): Assistente de IA Institucional */}
        <aside
          aria-label="Assistente de IA Institucional"
          className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
        >
          <header>
            <h2 className="font-headline text-headline-md text-on-surface">
              Assistente de IA Institucional
            </h2>
          </header>

          {/* Banner de Governança CNJ 615/2025 */}
          <div
            role="note"
            className="p-gutter-md rounded bg-warning-container border border-warning/30 flex items-start gap-gutter-sm"
          >
            <ShieldAlert className="w-5 h-5 text-on-warning-container shrink-0 mt-0.5" />
            <p className="font-body text-body-sm text-on-warning-container">
              <strong>IA Institucional (Res. CNJ 615/2025)</strong> • Ambiente Privado • Revise integralmente antes de incorporar. Autoria exclusiva do técnico. Vedada avaliação automatizada.
            </p>
          </div>

          {/* 3 Botões de Apoio */}
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => handleAiPrompt('rascunho')}
              className="w-full text-left px-gutter-md py-2.5 rounded border border-outline-variant bg-surface-container-low hover:bg-info-container font-label text-label-md text-primary flex items-center gap-gutter-sm transition-colors"
            >
              <Sparkles className="w-[18px] h-[18px] shrink-0" />
              Estruturar rascunho a partir das entrevistas
            </button>
            <button
              type="button"
              onClick={() => handleAiPrompt('bibliografia')}
              className="w-full text-left px-gutter-md py-2.5 rounded border border-outline-variant bg-surface-container-low hover:bg-info-container font-label text-label-md text-primary flex items-center gap-gutter-sm transition-colors"
            >
              <BookOpen className="w-[18px] h-[18px] shrink-0" />
              Sugerir Referências Bibliográficas (Nota de Rodapé)
            </button>
            <button
              type="button"
              onClick={() => handleAiPrompt('quesitos')}
              className="w-full text-left px-gutter-md py-2.5 rounded border border-secondary/30 bg-secondary-container/40 hover:bg-secondary-container/70 font-label text-label-md text-on-secondary-container flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-gutter-sm">
                <ClipboardCheck className="w-[18px] h-[18px] shrink-0" />
                Conferir Quesitos Respondidos
              </span>
              <span className="px-2 py-0.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm tabular-nums">
                {selectedCase.quesitos.length}/{selectedCase.quesitos.length}
              </span>
            </button>
          </div>

          {/* Card de Sugestão Editável */}
          <article className="p-gutter-md rounded border border-outline-variant bg-surface-container-low flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant">
              Sugestão de Síntese (Editável antes de inserir)
            </span>
            <textarea
              rows={4}
              value={aiSuggestion}
              onChange={(e) => setAiSuggestion(e.target.value)}
              className="w-full rounded border border-outline-variant bg-surface-container-lowest font-body text-body-sm text-on-surface focus:border-tertiary focus:ring-tertiary"
            />
            <button
              type="button"
              onClick={handleInsertAiSuggestion}
              className="self-end px-gutter-md py-1.5 rounded bg-primary text-on-primary font-label text-label-sm hover:bg-primary-container transition-colors"
            >
              Inserir no Laudo
            </button>
          </article>
        </aside>
      </div>

      {/* Modal: Inserir Nota de Rodapé */}
      {showFootnoteModal && (
        <div className="fixed inset-0 z-40 bg-inverse-surface/50 flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg bg-surface-container-lowest rounded-md border border-outline-variant shadow-2xl overflow-hidden"
          >
            <div className="px-gutter-xl py-gutter-lg border-b border-outline-variant flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">
                Inserir Nota de Rodapé [{footnotes.length + 1}]
              </h2>
              <button
                type="button"
                onClick={() => setShowFootnoteModal(false)}
                className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleInsertFootnote} className="p-gutter-xl flex flex-col gap-gutter-md">
              <label className="font-label text-label-md text-on-surface">
                Referência Bibliográfica ou Nota Explicativa (ABNT):
              </label>
              <textarea
                rows={3}
                required
                value={newFootnoteText}
                onChange={(e) => setNewFootnoteText(e.target.value)}
                className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-sm"
              />
              <div className="flex justify-end gap-gutter-md">
                <button
                  type="button"
                  onClick={() => setShowFootnoteModal(false)}
                  className="px-gutter-lg py-2 rounded border border-outline-variant font-label text-label-md"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container"
                >
                  Inserir Nota [{footnotes.length + 1}]
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Assinatura Eletrônica ICP-Brasil & Envio ao eproc (R18) */}
      {showSignModal && (
        <div className="fixed inset-0 z-40 bg-inverse-surface/50 flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg bg-surface-container-lowest rounded-md border border-outline-variant shadow-2xl overflow-hidden"
          >
            <div className="px-gutter-xl py-gutter-lg border-b border-outline-variant flex items-center justify-between">
              <div>
                <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label text-label-sm">
                  R18 • Lei nº 14.063/2020 • Substitui o SICOP
                </span>
                <h2 className="font-headline text-headline-md text-on-surface mt-1">
                  Assinar (ICP-Brasil) e Protocolar no eproc
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowSignModal(false)}
                className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSignSubmit} className="p-gutter-xl flex flex-col gap-gutter-md">
              <div className="p-gutter-md rounded bg-surface-container-low border border-outline-variant text-body-sm space-y-1">
                <p>
                  <strong>Documento:</strong> {reportModel === 'social' ? 'Laudo Social' : 'Laudo Psicológico'} — Autos{' '}
                  <span className="font-mono">{selectedCase.cnj}</span>
                </p>
                <p>
                  <strong>Signatário(a):</strong> {signerName} ({reportModel === 'social' ? 'CRESS/MS 1234' : 'CRP 14/04521'})
                </p>
                <p>
                  <strong>Certificado:</strong> Token ICP-Brasil A3 — TJMS (Válido até 10/2028)
                </p>
              </div>

              <label className="flex items-start gap-2 p-gutter-md rounded bg-info-container border border-tertiary/20 cursor-pointer">
                <input
                  type="checkbox"
                  checked={reviewConfirmed}
                  onChange={(e) => setReviewConfirmed(e.target.checked)}
                  className="mt-1 rounded text-secondary focus:ring-secondary"
                />
                <span className="font-body text-body-sm text-on-info-container">
                  Declaro que revisei integralmente o laudo (incluindo quaisquer trechos apoiados por IA institucional), assumindo autoria técnica exclusiva, e autorizo sua juntada imediata nos autos do <strong>eproc/SAJ</strong>.
                </span>
              </label>

              <div>
                <label className="block font-label text-label-md text-on-surface mb-1">
                  PIN do Certificado Digital (ICP-Brasil)
                </label>
                <input
                  type="password"
                  required
                  value={icpPin}
                  onChange={(e) => setIcpPin(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface-container-low font-mono"
                />
              </div>

              <div className="flex justify-end gap-gutter-md pt-2">
                <button
                  type="button"
                  onClick={() => setShowSignModal(false)}
                  className="px-gutter-lg py-2 rounded border border-outline-variant font-label text-label-md"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!reviewConfirmed}
                  className="inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded bg-secondary text-on-secondary font-label text-label-md hover:opacity-95 disabled:opacity-50"
                >
                  <BadgeCheck className="w-4 h-4" />
                  Concluir e Enviar ao eproc
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
