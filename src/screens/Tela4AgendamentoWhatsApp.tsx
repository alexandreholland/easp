import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  FileWarning,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { WebSidebar } from '../components/WebSidebar';
import { useEasp } from '../context/EaspContext';

type InterviewModality = 'social' | 'psicologica' | 'conjunta';

export const Tela4AgendamentoWhatsApp: React.FC = () => {
  const { selectedCase, recordWhatsAppSent, recordNonAttendance, activeTechnician } = useEasp();
  const navigate = useNavigate();

  const [selectedParty, setSelectedParty] = useState<'requerente' | 'requerido'>('requerente');
  const [modality, setModality] = useState<InterviewModality>('conjunta');
  const [includeAS, setIncludeAS] = useState(true);
  const [includePsi, setIncludePsi] = useState(true);
  const [dateStr, setDateStr] = useState('16/12/2026');
  const [timeStr, setTimeStr] = useState('10h00');
  const [locationStr, setLocationStr] = useState('Fórum da Comarca de Campo Grande-MS');

  // Modals
  const [showCertModal, setShowCertModal] = useState(false);
  const [showNoShowModal, setShowNoShowModal] = useState(false);

  // Non-attendance modal state
  const [noShowWhatsApp, setNoShowWhatsApp] = useState(true);
  const [noShowCarta, setNoShowCarta] = useState(false);
  const [noShowObs, setNoShowObs] = useState(
    'A parte devidamente comunicada não compareceu na data e horário designados, tampouco apresentou justificativa prévia junto à Coordenadoria Psicossocial Forense.'
  );

  const partyData =
    selectedParty === 'requerente' || !selectedCase.requerido
      ? selectedCase.requerente
      : selectedCase.requerido;

  const handleSelectModality = (mod: InterviewModality) => {
    setModality(mod);
    if (mod === 'social') {
      setIncludeAS(true);
      setIncludePsi(false);
    } else if (mod === 'psicologica') {
      setIncludeAS(false);
      setIncludePsi(true);
    } else {
      setIncludeAS(true);
      setIncludePsi(true);
    }
  };

  const subjectText =
    modality === 'social'
      ? 'Confirmação de Agendamento de Entrevista Social'
      : modality === 'psicologica'
      ? 'Confirmação de Agendamento de Entrevista Psicológica'
      : 'Confirmação de Agendamento de Entrevista Social e Psicológica';

  const studyPurpose =
    modality === 'social'
      ? 'estudo social'
      : modality === 'psicologica'
      ? 'estudo psicológico'
      : 'estudo psicossocial';

  const modelBadge =
    modality === 'social'
      ? 'Modelo Individual — Serviço Social'
      : modality === 'psicologica'
      ? 'Modelo Individual — Psicologia'
      : 'Modelo Conjunto Oficial';

  const handleSendWhatsApp = () => {
    recordWhatsAppSent(selectedCase.id, `${subjectText} • ${dateStr} às ${timeStr}`);
  };

  const handleGenerateNoShow = (e: React.FormEvent) => {
    e.preventDefault();
    recordNonAttendance(selectedCase.id, {
      partyName: partyData.name,
      scheduledDate: dateStr,
      scheduledTime: timeStr,
      viaWhatsApp: noShowWhatsApp,
      viaCartaTransporte: noShowCarta,
      observations: noShowObs,
    });
    setShowNoShowModal(false);
  };

  return (
    <div className="min-h-full flex bg-surface">
      <WebSidebar variant="tecnico" />

      <main className="flex-1 min-w-0 flex flex-col p-gutter-xl gap-gutter-lg">
        {/* Cabeçalho Compacto do Caso + 6 Abas Unificadas */}
        <section className="bg-surface-container-lowest border border-outline-variant rounded-md px-gutter-xl pt-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md flex-wrap">
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <h1 className="font-mono text-headline-md text-on-surface tabular-nums">
                {selectedCase.cnj}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm">
                {selectedCase.vara} - CG
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                Pasta Privada
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowNoShowModal(true)}
              className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded border border-warning bg-warning-container/60 text-on-warning-container font-label text-label-sm hover:bg-warning-container transition-colors"
            >
              <FileWarning className="w-4 h-4" />
              Registrar Não Comparecimento (Gerar Informação)
            </button>
          </div>
          <div
            role="tablist"
            aria-label="Abas da Pasta do Caso"
            className="flex items-center gap-gutter-sm border-t border-outline-variant overflow-x-auto"
          >
            <button
              role="tab"
              aria-selected={false}
              onClick={() => navigate('/caso')}
              className="px-gutter-lg py-gutter-md border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label text-label-lg whitespace-nowrap"
            >
              Visão Geral e Dados Colaterais
            </button>
            <button
              role="tab"
              aria-selected={true}
              className="px-gutter-lg py-gutter-md border-b-2 border-primary text-primary font-label text-label-lg whitespace-nowrap"
            >
              Agendamentos (WhatsApp)
            </button>
            <button
              role="tab"
              aria-selected={false}
              onClick={() => navigate('/entrevista')}
              className="px-gutter-lg py-gutter-md border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label text-label-lg whitespace-nowrap"
            >
              Entrevistas
            </button>
            <button
              role="tab"
              aria-selected={false}
              onClick={() => navigate('/roteiro')}
              className="px-gutter-lg py-gutter-md border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label text-label-lg whitespace-nowrap"
            >
              Visitas e Campo
            </button>
            <button
              role="tab"
              aria-selected={false}
              onClick={() => navigate('/caso')}
              className="px-gutter-lg py-gutter-md border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label text-label-lg whitespace-nowrap"
            >
              Anexos e Registro Documental
            </button>
            <button
              role="tab"
              aria-selected={false}
              onClick={() => navigate('/laudo')}
              className="px-gutter-lg py-gutter-md border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label text-label-lg whitespace-nowrap"
            >
              Laudo Oficial
            </button>
          </div>
        </section>

        {/* Layout em 2 Colunas (6 / 6) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Coluna Esquerda: Formulário de Agendamento */}
          <section
            aria-label="Formulário de Agendamento"
            className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
          >
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Agendamento via WhatsApp Institucional
              </h2>
              <p className="mt-2 p-gutter-sm rounded bg-info-container text-on-info-container font-body text-body-sm flex items-center gap-gutter-sm">
                <ShieldCheck className="w-[18px] h-[18px] shrink-0 text-tertiary" />
                Comunicação enviada exclusivamente à parte via WhatsApp institucional do TJMS, sem envio a advogados.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div>
                <label htmlFor="parte-select" className="block font-label text-label-md text-on-surface mb-1">
                  Parte a ser ouvida
                </label>
                <select
                  id="parte-select"
                  value={selectedParty}
                  onChange={(e) => setSelectedParty(e.target.value as 'requerente' | 'requerido')}
                  className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md text-on-surface"
                >
                  <option value="requerente">{selectedCase.requerente.name} (Requerente)</option>
                  {selectedCase.requerido && (
                    <option value="requerido">{selectedCase.requerido.name} (Requerido)</option>
                  )}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">
                    Telefone WhatsApp da Parte
                  </label>
                  <input
                    type="text"
                    value={partyData.whatsapp}
                    readOnly
                    className="w-full rounded border border-outline-variant bg-surface-container font-mono text-mono-md text-on-surface tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">
                    {selectedCase.subjectLabel}
                  </label>
                  <input
                    type="text"
                    value={`${selectedCase.subjectName}${selectedCase.subjectDetail ? ` — ${selectedCase.subjectDetail.split('•')[0].trim()}` : ''}`}
                    readOnly
                    className="w-full rounded border border-outline-variant bg-surface-container font-body text-body-md text-on-surface tabular-nums"
                  />
                </div>
              </div>

              <div>
                <span className="block font-label text-label-md text-on-surface mb-1.5">
                  Modalidade de Entrevista
                </span>
                <div className="grid grid-cols-3 gap-gutter-sm">
                  {(
                    [
                      { id: 'social', label: 'Entrevista Social' },
                      { id: 'psicologica', label: 'Entrevista Psicológica' },
                      { id: 'conjunta', label: 'Conjunta (Social e Psicológica)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectModality(opt.id)}
                      className={`px-3 py-2 rounded font-label text-label-sm transition-colors ${
                        modality === opt.id
                          ? 'border-2 border-primary bg-info-container text-primary'
                          : 'border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block font-label text-label-md text-on-surface mb-1.5">
                  Profissional(is) responsável(is) pelo atendimento
                </span>
                <div className="flex flex-col gap-gutter-xs p-gutter-md rounded border border-outline-variant bg-surface-container-low">
                  <label className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeAS}
                      onChange={(e) => setIncludeAS(e.target.checked)}
                      className="rounded text-secondary focus:ring-secondary"
                    />
                    <span>
                      Assistente Social: <strong>Franciany Carvalho</strong>
                    </span>
                  </label>
                  <label className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includePsi}
                      onChange={(e) => setIncludePsi(e.target.checked)}
                      className="rounded text-tertiary focus:ring-tertiary"
                    />
                    <span>
                      Psicólogo(a): <strong>Alessandra Maciel</strong>
                    </span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">Data</label>
                  <input
                    type="text"
                    value={dateStr}
                    onChange={(e) => setDateStr(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md text-on-surface tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">Horário</label>
                  <input
                    type="text"
                    value={timeStr}
                    onChange={(e) => setTimeStr(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md text-on-surface tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">Local</label>
                  <input
                    type="text"
                    value={locationStr}
                    onChange={(e) => setLocationStr(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md text-on-surface"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-secondary text-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity"
            >
              <Send className="w-5 h-5" />
              <span>Enviar Confirmação via WhatsApp Institucional</span>
            </button>
          </section>

          {/* Coluna Direita: Pré-visualização Oficial + Status/Certidões */}
          <section
            aria-label="Pré-visualização da Mensagem e Certidão"
            className="lg:col-span-6 flex flex-col gap-gutter-lg"
          >
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Pré-visualização da Mensagem Oficial (TJMS)
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                  {modelBadge}
                </span>
              </header>
              <div className="p-gutter-lg rounded-md bg-secondary-container/30 border border-secondary/25 font-body text-body-sm text-on-surface leading-relaxed flex flex-col gap-gutter-sm">
                <p className="font-label text-label-md text-primary">
                  COMARCA DE CAMPO GRANDE — DEPARTAMENTO DE ADMINISTRAÇÃO
                  <br />
                  COORDENADORIA PSICOSSOCIAL FORENSE
                </p>
                <p className="tabular-nums">
                  <strong>Ao(À) Sr.(a):</strong> {partyData.name}
                  <br />
                  <strong>Assunto:</strong> {subjectText}
                </p>
                <p>
                  Prezado(a) Senhor(a), o Núcleo Psicossocial da Comarca de Campo Grande-MS informa que sua{' '}
                  {modality === 'social'
                    ? 'entrevista social'
                    : modality === 'psicologica'
                    ? 'entrevista psicológica'
                    : 'entrevista social e psicológica'}{' '}
                  está agendada conforme as informações abaixo:
                </p>
                <p className="tabular-nums">
                  • <strong>Data:</strong> {dateStr} | <strong>Horário:</strong> {timeStr}
                  <br />• <strong>Local:</strong> {locationStr}
                  <br />• <strong>Processo nº:</strong> {selectedCase.cnj}
                  <br />• <strong>{selectedCase.subjectLabel}:</strong> {selectedCase.subjectName}
                </p>
                <div>
                  <p className="font-semibold">Profissional(is) responsável(is) pelo atendimento:</p>
                  <p>({includeAS ? 'X' : ' '}) Assistente Social: Franciany Carvalho</p>
                  <p>({includePsi ? 'X' : ' '}) Psicólogo(a): Alessandra Maciel</p>
                </div>
                <p>
                  A entrevista será realizada em cumprimento à determinação judicial para elaboração de{' '}
                  <strong>{studyPurpose}</strong> referente ao processo mencionado.
                </p>
                <div>
                  <p className="font-semibold">ORIENTAÇÕES IMPORTANTES:</p>
                  <p>
                    1. Acompanhamento de crianças: Caso a criança de até 12 anos também esteja agendada para atendimento, o pai, a mãe ou o responsável deverá trazer outro adulto para acompanhá-la na área de espera enquanto participa de sua própria entrevista.
                  </p>
                  <p>
                    2. Acesso ao Fórum:
                    <br />• Período da manhã: entrada exclusivamente pela Rua Barão do Rio Branco, nº 2605, Centro.
                    <br />• Período da tarde: entrada pela Rua Barão do Rio Branco, nº 2605, ou pela <strong>Rua da Paz, nº 14</strong>.
                  </p>
                </div>
                <p className="text-on-surface-variant">
                  Solicitamos, por gentileza, que confirme o recebimento desta comunicação e sua presença na entrevista agendada.
                  <br />
                  Atenciosamente, Núcleo Psicossocial — Comarca de Campo Grande-MS.
                </p>
              </div>
            </article>

            {/* Card Status e Certidão */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex items-center justify-between gap-gutter-md flex-wrap">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  Status e Certidão Automática
                </span>
                <div className="inline-flex items-center gap-1.5 text-secondary font-label text-label-lg tabular-nums">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>
                    Confirmado pela parte em {selectedCase.whatsappConfirmedAt || '15/12/2026 às 14:22'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowCertModal(true)}
                className="px-gutter-lg py-2 rounded border border-primary text-primary font-label text-label-md hover:bg-info-container whitespace-nowrap transition-colors"
              >
                Visualizar Certidão Juntada nos Autos
              </button>
            </article>

            {/* Lista de Informações de Não Comparecimento geradas */}
            {selectedCase.nonAttendanceCerts.length > 0 && (
              <article className="bg-warning-container/40 border border-warning/30 rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-2 font-label text-label-md text-on-warning-container">
                  <AlertTriangle className="w-4 h-4" />
                  Informações (Certidões de Não Comparecimento) Registradas
                </div>
                {selectedCase.nonAttendanceCerts.map((nc) => (
                  <div
                    key={nc.id}
                    className="p-gutter-md rounded bg-surface-container-lowest border border-outline-variant text-body-sm"
                  >
                    <p className="font-label text-label-md text-on-surface">
                      Ausência: {nc.partyName} — {nc.scheduledDate} às {nc.scheduledTime}
                    </p>
                    <p className="text-on-surface-variant mt-0.5">
                      Meio de comunicação:{' '}
                      {[
                        nc.viaWhatsApp ? 'WhatsApp Institucional' : null,
                        nc.viaCartaTransporte ? 'Carta pelo Setor de Transporte' : null,
                      ]
                        .filter(Boolean)
                        .join(' e ')}{' '}
                      • Gerada em {nc.generatedAt}
                    </p>
                  </div>
                ))}
              </article>
            )}
          </section>
        </div>

        {/* Modal: Visualizar Certidão Automática */}
        {showCertModal && (
          <div className="fixed inset-0 z-40 bg-inverse-surface/50 flex items-center justify-center p-4">
            <div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-xl bg-surface-container-lowest rounded-md border border-outline-variant shadow-2xl overflow-hidden"
            >
              <div className="px-gutter-xl py-gutter-lg border-b border-outline-variant flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Certidão de Confirmação de Agendamento (eproc/SAJ)
                </h2>
                <button
                  type="button"
                  onClick={() => setShowCertModal(false)}
                  className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-gutter-xl font-body text-body-md text-on-surface space-y-3 leading-relaxed">
                <p className="font-label text-label-md text-primary uppercase text-center">
                  PODER JUDICIÁRIO DE MATO GROSSO DO SUL • COORDENADORIA PSICOSSOCIAL FORENSE
                </p>
                <p>
                  <strong>CERTIDÃO AUTOMÁTICA:</strong> Certifico, para os devidos fins nos autos nº{' '}
                  <span className="font-mono">{selectedCase.cnj}</span> ({selectedCase.vara}), que a parte{' '}
                  <strong>{partyData.name}</strong> recebeu comunicação oficial exclusivamente via WhatsApp Institucional do TJMS (nº {partyData.whatsapp}, sem envio a patronos) e{' '}
                  <strong>confirmou ciência e comparecimento</strong> para o dia {dateStr} às {timeStr}, no {locationStr}.
                </p>
                <p className="text-body-sm text-on-surface-variant tabular-nums">
                  Registro automático gerado pelo módulo E-ASP em {selectedCase.whatsappConfirmedAt || '15/12/2026 às 14:22'}.
                </p>
              </div>
              <div className="px-gutter-xl py-gutter-md bg-surface-container-low border-t border-outline-variant flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowCertModal(false)}
                  className="px-gutter-lg py-2 rounded bg-primary text-on-primary font-label text-label-md"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Funcional: Informação (Certidão de Não Comparecimento) */}
        {showNoShowModal && (
          <div className="fixed inset-0 z-40 bg-inverse-surface/50 flex items-center justify-center p-4">
            <div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-2xl bg-surface-container-lowest rounded-md border border-outline-variant shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="px-gutter-xl py-gutter-lg border-b border-outline-variant flex items-center justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded bg-warning-container text-on-warning-container font-label text-label-sm">
                    Registro Oficial nos Autos (R4)
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface mt-1">
                    Informação — Certidão de Não Comparecimento
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNoShowModal(false)}
                  className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleGenerateNoShow} className="p-gutter-xl flex flex-col gap-gutter-md overflow-y-auto">
                <div>
                  <span className="block font-label text-label-md text-on-surface mb-1.5">
                    Meio(s) utilizado(s) para comunicação prévia da parte:
                  </span>
                  <div className="flex flex-col sm:flex-row gap-gutter-md p-gutter-md rounded border border-outline-variant bg-surface-container-low">
                    <label className="flex items-center gap-2 font-body text-body-md text-on-surface cursor-pointer">
                      <input
                        type="checkbox"
                        checked={noShowWhatsApp}
                        onChange={(e) => setNoShowWhatsApp(e.target.checked)}
                        className="rounded text-primary focus:ring-primary"
                      />
                      <span>WhatsApp Institucional (exclusivo à parte)</span>
                    </label>
                    <label className="flex items-center gap-2 font-body text-body-md text-on-surface cursor-pointer">
                      <input
                        type="checkbox"
                        checked={noShowCarta}
                        onChange={(e) => setNoShowCarta(e.target.checked)}
                        className="rounded text-primary focus:ring-primary"
                      />
                      <span>Carta pelo Setor de Transporte</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1">
                    Observações / Histórico de Tentativas
                  </label>
                  <textarea
                    rows={3}
                    value={noShowObs}
                    onChange={(e) => setNoShowObs(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-sm"
                  />
                </div>

                {/* Pré-visualização da Informação */}
                <div className="p-gutter-lg rounded-md border border-outline-variant bg-surface-container-low font-body text-body-sm text-on-surface leading-relaxed space-y-2">
                  <p className="font-label text-label-md text-primary uppercase text-center">
                    INFORMAÇÃO — NÃO COMPARECIMENTO À ENTREVISTA TÉCNICA
                  </p>
                  <p>
                    <strong>Autos nº:</strong> <span className="font-mono">{selectedCase.cnj}</span> •{' '}
                    <strong>Vara:</strong> {selectedCase.vara} da Comarca de Campo Grande-MS.
                  </p>
                  <p>
                    Informo ao MM. Juízo que o(a) Sr.(a) <strong>{partyData.name}</strong> foi regularmente comunicado(a) por meio de{' '}
                    <strong>
                      {[
                        noShowWhatsApp ? '[X] WhatsApp Institucional' : '[ ] WhatsApp Institucional',
                        noShowCarta ? '[X] Carta pelo Setor de Transporte' : '[ ] Carta pelo Setor de Transporte',
                      ].join('  |  ')}
                    </strong>{' '}
                    para comparecimento à entrevista técnica designada para o dia <strong>{dateStr}</strong> às{' '}
                    <strong>{timeStr}</strong>, no {locationStr}.
                  </p>
                  <p>{noShowObs}</p>
                  <p className="text-right font-label text-label-sm text-on-surface-variant pt-1">
                    {activeTechnician.name} — {activeTechnician.roleLabel} ({activeTechnician.registry})
                  </p>
                </div>

                <div className="pt-gutter-sm flex justify-end gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => setShowNoShowModal(false)}
                    className="px-gutter-lg py-2 rounded border border-outline-variant font-label text-label-md"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={!noShowWhatsApp && !noShowCarta}
                    className="px-gutter-lg py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container disabled:opacity-50"
                  >
                    Gerar Informação e Salvar na Pasta do Caso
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
