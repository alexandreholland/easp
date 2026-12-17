import React, { createContext, useContext, useState } from 'react';
import {
  AppMode,
  CaseFile,
  CoordenadoriaQueueItem,
  InterviewSummary,
  NonAttendanceCert,
  SharingGrant,
  TechnicianProfile,
  VisitItem,
} from '../types/easp';
import {
  INITIAL_CASES,
  INITIAL_COORDENADORIA_QUEUE,
  INITIAL_VISITS,
  TECHNICIANS,
} from '../data/mockData';

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  tone: 'success' | 'info' | 'warning';
}

interface EaspContextValue {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  activeTechKey: 'franciany' | 'alessandra';
  setActiveTechKey: (key: 'franciany' | 'alessandra') => void;
  activeTechnician: TechnicianProfile;
  queue: CoordenadoriaQueueItem[];
  distributeQueueItem: (id: string, techName: string, isRedistribution: boolean) => void;
  cases: CaseFile[];
  selectedCaseId: string;
  setSelectedCaseId: (id: string) => void;
  selectedCase: CaseFile;
  addManualTerritoryCase: (payload: {
    cnj: string;
    partyName: string;
    address: string;
    neighborhood: string;
    subjectDetail: string;
  }) => string;
  addSharingGrant: (caseId: string, grant: Omit<SharingGrant, 'id' | 'grantedAt'>) => void;
  revokeSharingGrant: (caseId: string, grantId: string) => void;
  recordWhatsAppSent: (caseId: string, summary: string) => void;
  recordNonAttendance: (caseId: string, cert: Omit<NonAttendanceCert, 'id' | 'generatedAt'>) => void;
  addInterviewToCase: (caseId: string, interview: Omit<InterviewSummary, 'id'>) => void;
  signAndSendReport: (caseId: string, reportType: string, protocol: string) => void;
  visits: VisitItem[];
  selectedVisitId: string;
  setSelectedVisitId: (id: string) => void;
  reorderVisits: (newVisits: VisitItem[]) => void;
  toggleVisitInRoute: (visitId: string, inRoute: boolean) => void;
  saveVisitOffline: (visitId: string, patch: Partial<VisitItem>) => void;
  addDirectTerritoryVisit: () => string;
  syncAllOfflineVisits: () => number;
  routeSyncedAt: string;
  markRouteSentToMobile: () => void;
  toast: ToastMessage | null;
  showToast: (title: string, description?: string, tone?: ToastMessage['tone']) => void;
  dismissToast: () => void;
}

const EaspContext = createContext<EaspContextValue | undefined>(undefined);

function formatNowShort(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} às ${hh}:${min}`;
}

export const EaspProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<AppMode>('tecnico');
  const [activeTechKey, setActiveTechKey] = useState<'franciany' | 'alessandra'>('franciany');
  const [queue, setQueue] = useState<CoordenadoriaQueueItem[]>(INITIAL_COORDENADORIA_QUEUE);
  const [cases, setCases] = useState<CaseFile[]>(INITIAL_CASES);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(INITIAL_CASES[0].id);
  const [visits, setVisits] = useState<VisitItem[]>(INITIAL_VISITS);
  const [selectedVisitId, setSelectedVisitId] = useState<string>(INITIAL_VISITS[0].id);
  const [routeSyncedAt, setRouteSyncedAt] = useState<string>('17/12/2026');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const activeTechnician = TECHNICIANS[activeTechKey];
  const selectedCase = cases.find((c) => c.id === selectedCaseId) || cases[0];

  const showToast = (
    title: string,
    description?: string,
    tone: ToastMessage['tone'] = 'success'
  ) => {
    const id = Date.now();
    setToast({ id, title, description, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 5000);
  };

  const dismissToast = () => setToast(null);

  const distributeQueueItem = (id: string, techName: string, isRedistribution: boolean) => {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: isRedistribution ? 'redistribuido' : 'distribuido',
              assignedTo: techName,
            }
          : item
      )
    );
    showToast(
      isRedistribution ? 'Redistribuição concluída com sigilo preservado' : 'Processo distribuído',
      isRedistribution
        ? `Nova Pasta do Caso criada do zero para ${techName}, sem reaproveitamento de procedimentos anteriores.`
        : `Processo encaminhado à carteira de ${techName}.`,
      'success'
    );
  };

  const addManualTerritoryCase = (payload: {
    cnj: string;
    partyName: string;
    address: string;
    neighborhood: string;
    subjectDetail: string;
  }): string => {
    const newId = `case-manual-${Date.now()}`;
    const newCase: CaseFile = {
      id: newId,
      cnj: payload.cnj || '0004821-90.2026.8.12.0110',
      vara: 'Cadastro Manual • Teste Piloto',
      comarca: 'Campo Grande',
      magistrado: 'Juízo de Execução / Fluxo 100% Território',
      actionType: 'Execução / Território',
      actionFullTitle: 'Prisão Domiciliar — Fluxo 100% Território (Manual)',
      daysRemaining: 10,
      urgencyLabel: '10 dias',
      urgencyTone: 'neutral',
      isManualTerritory: true,
      requerente: {
        name: payload.partyName,
        cpf: '099.***.***-01',
        whatsapp: '(67) 99400-1200',
        address: payload.address,
        neighborhood: payload.neighborhood,
      },
      subjectLabel: 'Objeto Territorial',
      subjectName: payload.partyName,
      subjectDetail: payload.subjectDetail || 'Visita direta sem entrevista prévia no Fórum',
      partiesShort: payload.partyName,
      partiesSubtitle: 'Visita direta domiciliar',
      solicitantePsico: 'Cadastro Manual — Fluxo 100% Território',
      finalidadePsico: 'Avaliação territorial direta em campo',
      steps: {
        analise: 'done',
        forum: 'skipped',
        visita: 'current',
        laudo: 'pending',
      },
      correlatedProcesses: [],
      quesitos: [
        {
          id: 1,
          text: 'Aferir condições domiciliares, rede de cuidados e presença de dependentes no território.',
          origin: 'Cadastro Manual — Piloto',
          answered: false,
        },
      ],
      timeline: [
        {
          id: `t-${Date.now()}`,
          title: 'Caso 100% Território cadastrado manualmente',
          timestamp: formatNowShort(),
          state: 'current',
        },
      ],
      sharingGrants: [],
      attachments: [],
      interviews: [],
      nonAttendanceCerts: [],
    };
    setCases((prev) => [newCase, ...prev]);

    const newVisitId = `v-manual-${Date.now()}`;
    const newVisit: VisitItem = {
      id: newVisitId,
      caseId: newId,
      cnj: newCase.cnj,
      vara: 'Execução / 100% Território',
      kind: 'prisao_domiciliar',
      kindLabel: '100% Território',
      title: `Execução 100% Território • ${payload.partyName}`,
      personOrPlace: payload.partyName,
      address: payload.address,
      neighborhood: payload.neighborhood,
      daysRemaining: 10,
      badgeText: '100% Território',
      badgeTone: 'warning',
      status: 'Pendente',
      mapX: 225,
      mapY: 350,
      mapLabel: `${payload.neighborhood} (Território)`,
      inRoute: true,
      familyMembers: [],
      housingType: 'Alugado',
      habitability: 'Adequada',
      hasBarriers: false,
      territoryChecks: ['Unidade de Saúde (UBS)', 'Transporte Público'],
      territoryNotes: '',
      handwritingConvertedText: '',
      capturedDocs: [],
      territorioBlocks: {
        cuidadosDependentes: false,
        cuidadosDependentesNotes: '',
        cuidadosMaternos: true,
        cuidadosMaternosNotes: payload.subjectDetail,
        crimesSexuaisObs: false,
        crimesSexuaisNotes: '',
      },
    };
    setVisits((prev) => [...prev, newVisit]);
    setSelectedCaseId(newId);
    showToast(
      'Caso 100% Território criado',
      `Processo ${newCase.cnj} adicionado à carteira e à lista de visitas em campo.`
    );
    return newId;
  };

  const addSharingGrant = (
    caseId: string,
    grant: Omit<SharingGrant, 'id' | 'grantedAt'>
  ) => {
    const now = new Date();
    const grantedAt = `${String(now.getDate()).padStart(2, '0')}/${String(
      now.getMonth() + 1
    ).padStart(2, '0')}`;
    const newGrant: SharingGrant = {
      ...grant,
      id: `sg-${Date.now()}`,
      grantedAt,
    };
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId ? { ...c, sharingGrants: [newGrant, ...c.sharingGrants] } : c
      )
    );
    showToast(
      'Compartilhamento granular autorizado',
      `${grant.colleagueName} recebeu acesso exclusivamente a "${grant.documentName}" (registrado em auditoria).`
    );
  };

  const revokeSharingGrant = (caseId: string, grantId: string) => {
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? { ...c, sharingGrants: c.sharingGrants.filter((g) => g.id !== grantId) }
          : c
      )
    );
    showToast(
      'Acesso revogado imediatamente',
      'A revogação foi registrada no log de auditoria da Pasta do Caso.',
      'warning'
    );
  };

  const recordWhatsAppSent = (caseId: string, summary: string) => {
    const ts = formatNowShort();
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              whatsappConfirmedAt: ts,
              timeline: [
                ...c.timeline.map((t) => ({ ...t, state: 'done' as const })),
                {
                  id: `tw-${Date.now()}`,
                  title: 'Confirmação de agendamento enviada via WhatsApp Institucional',
                  timestamp: ts,
                  detail: `${summary} • Exclusivo à parte (sem advogados)`,
                  state: 'current' as const,
                },
              ],
            }
          : c
      )
    );
    showToast(
      'Mensagem enviada via WhatsApp Institucional',
      'Registro salvo automaticamente na cronologia da Pasta do Caso e pronto para certidão.'
    );
  };

  const recordNonAttendance = (
    caseId: string,
    cert: Omit<NonAttendanceCert, 'id' | 'generatedAt'>
  ) => {
    const ts = formatNowShort();
    const newCert: NonAttendanceCert = {
      ...cert,
      id: `nac-${Date.now()}`,
      generatedAt: ts,
    };
    const channels = [
      cert.viaWhatsApp ? 'WhatsApp Institucional' : null,
      cert.viaCartaTransporte ? 'Carta pelo Setor de Transporte' : null,
    ]
      .filter(Boolean)
      .join(' + ');

    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              nonAttendanceCerts: [newCert, ...c.nonAttendanceCerts],
              attachments: [
                {
                  id: `att-nc-${Date.now()}`,
                  title: `Informação (Certidão de Não Comparecimento) — ${cert.partyName}`,
                  type: 'certidao',
                  addedAt: ts.split(' ')[0],
                  addedBy: activeTechnician.name,
                  note: `Intimação via: ${channels || 'Registrada nos autos'}`,
                },
                ...c.attachments,
              ],
              timeline: [
                ...c.timeline.map((t) => ({ ...t, state: 'done' as const })),
                {
                  id: `tnc-${Date.now()}`,
                  title: `Informação de Não Comparecimento gerada (${cert.partyName})`,
                  timestamp: ts,
                  detail: `Comunicação: ${channels || 'Não informada'}`,
                  state: 'current' as const,
                },
              ],
            }
          : c
      )
    );
    showToast(
      'Informação (Certidão de Não Comparecimento) gerada',
      'Documento salvo na Pasta do Caso e registrado na cronologia de procedimentos.',
      'warning'
    );
  };

  const addInterviewToCase = (caseId: string, interview: Omit<InterviewSummary, 'id'>) => {
    const ts = formatNowShort();
    const created: InterviewSummary = { ...interview, id: `int-${Date.now()}` };
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              steps: { ...c.steps, forum: 'done', visita: c.steps.visita === 'pending' ? 'current' : c.steps.visita },
              interviews: [created, ...c.interviews],
              timeline: [
                ...c.timeline.map((t) => ({ ...t, state: 'done' as const })),
                {
                  id: `ti-${Date.now()}`,
                  title: `Entrevista técnica registrada (${interview.intervieweeProfile})`,
                  timestamp: ts,
                  detail: interview.usedTranscription
                    ? `${interview.modality} • Transcrição efêmera AIA (sem áudio persistente)`
                    : interview.modality,
                  state: 'current' as const,
                },
              ],
            }
          : c
      )
    );
    showToast(
      'Entrevista salva na Pasta do Caso',
      'A cronologia automática de procedimentos foi atualizada para o Laudo Oficial.'
    );
  };

  const signAndSendReport = (caseId: string, reportType: string, protocol: string) => {
    const ts = formatNowShort();
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              reportSignedAt: ts,
              reportProtocol: protocol,
              steps: { ...c.steps, laudo: 'done' },
              timeline: [
                ...c.timeline.map((t) => ({ ...t, state: 'done' as const })),
                {
                  id: `tl-${Date.now()}`,
                  title: `${reportType} assinado (ICP-Brasil) e protocolado no eproc`,
                  timestamp: ts,
                  detail: `Protocolo ${protocol} • SICOP substituído automaticamente`,
                  state: 'current' as const,
                },
              ],
            }
          : c
      )
    );
    showToast(
      `${reportType} protocolado no eproc/SAJ`,
      `Assinatura ICP-Brasil validada • Protocolo ${protocol} (substituindo lançamento no SICOP).`
    );
  };

  const reorderVisits = (newVisits: VisitItem[]) => setVisits(newVisits);

  const toggleVisitInRoute = (visitId: string, inRoute: boolean) => {
    setVisits((prev) => prev.map((v) => (v.id === visitId ? { ...v, inRoute } : v)));
  };

  const saveVisitOffline = (visitId: string, patch: Partial<VisitItem>) => {
    setVisits((prev) =>
      prev.map((v) =>
        v.id === visitId
          ? {
              ...v,
              ...patch,
              status: 'Salva Offline',
            }
          : v
      )
    );
    showToast(
      'Visita salva localmente (Offline Criptografado)',
      'Registro armazenado no aparelho. Não envia automaticamente ao processo judicial.',
      'info'
    );
  };

  const addDirectTerritoryVisit = (): string => {
    const newId = `v-direct-${Date.now()}`;
    const newVisit: VisitItem = {
      id: newId,
      caseId: 'case-5',
      cnj: '0005110-44.2026.8.12.0110',
      vara: 'Execução / 100% Território',
      kind: 'prisao_domiciliar',
      kindLabel: '100% Território',
      title: 'Visita Direta • Novo Registro Territorial',
      personOrPlace: 'Atendimento Direto em Campo (Território)',
      address: 'Rua Guia Lopes, 540',
      neighborhood: 'Amambaí',
      daysRemaining: 7,
      badgeText: '100% Território',
      badgeTone: 'warning',
      status: 'Pendente',
      mapX: 215,
      mapY: 240,
      mapLabel: 'Amambaí',
      inRoute: true,
      familyMembers: [],
      housingType: 'Alugado',
      habitability: 'Adequada',
      hasBarriers: false,
      territoryChecks: ['Unidade de Saúde (UBS)', 'Transporte Público'],
      territoryNotes: '',
      handwritingConvertedText: '',
      capturedDocs: [],
      territorioBlocks: {
        cuidadosDependentes: true,
        cuidadosDependentesNotes: '',
        cuidadosMaternos: true,
        cuidadosMaternosNotes: '',
        crimesSexuaisObs: false,
        crimesSexuaisNotes: '',
      },
    };
    setVisits((prev) => [newVisit, ...prev]);
    setSelectedVisitId(newId);
    return newId;
  };

  const syncAllOfflineVisits = (): number => {
    const pendingOffline = visits.filter((v) => v.status === 'Salva Offline');
    if (pendingOffline.length === 0) {
      showToast(
        'Tudo já está sincronizado',
        'Todas as visitas preenchidas já foram enviadas à Pasta do Caso no E-ASP Web.',
        'info'
      );
      return 0;
    }
    const ts = formatNowShort();
    setVisits((prev) =>
      prev.map((v) => (v.status === 'Salva Offline' ? { ...v, status: 'Sincronizada' } : v))
    );
    setCases((prev) =>
      prev.map((c) => {
        const matched = pendingOffline.filter((v) => v.caseId === c.id);
        if (matched.length === 0) return c;
        return {
          ...c,
          steps: { ...c.steps, visita: 'done', laudo: c.steps.laudo === 'pending' ? 'current' : c.steps.laudo },
          timeline: [
            ...c.timeline.map((t) => ({ ...t, state: 'done' as const })),
            ...matched.map((m) => ({
              id: `tv-${Date.now()}-${m.id}`,
              title: `Visita em campo sincronizada (${m.kindLabel} — ${m.neighborhood})`,
              timestamp: ts,
              detail: 'Enviado do App TJMS Mobile para a Pasta do Caso (sem protocolo automático)',
              state: 'current' as const,
            })),
          ],
        };
      })
    );
    setRouteSyncedAt(ts);
    showToast(
      `${pendingOffline.length} visita(s) sincronizada(s) com o E-ASP Web`,
      'Os dados subiram para a Pasta do Caso e atualizaram a cronologia de procedimentos.'
    );
    return pendingOffline.length;
  };

  const markRouteSentToMobile = () => {
    const activeCount = visits.filter((v) => v.inRoute).length;
    setRouteSyncedAt(formatNowShort());
    showToast(
      `Rota enviada para o App TJMS Mobile (${activeCount} visitas)`,
      'Dados criptografados prontos para uso 100% offline no tablet/celular.'
    );
  };

  return (
    <EaspContext.Provider
      value={{
        mode,
        setMode,
        activeTechKey,
        setActiveTechKey,
        activeTechnician,
        queue,
        distributeQueueItem,
        cases,
        selectedCaseId,
        setSelectedCaseId,
        selectedCase,
        addManualTerritoryCase,
        addSharingGrant,
        revokeSharingGrant,
        recordWhatsAppSent,
        recordNonAttendance,
        addInterviewToCase,
        signAndSendReport,
        visits,
        selectedVisitId,
        setSelectedVisitId,
        reorderVisits,
        toggleVisitInRoute,
        saveVisitOffline,
        addDirectTerritoryVisit,
        syncAllOfflineVisits,
        routeSyncedAt,
        markRouteSentToMobile,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </EaspContext.Provider>
  );
};

export function useEasp(): EaspContextValue {
  const ctx = useContext(EaspContext);
  if (!ctx) {
    throw new Error('useEasp must be used within EaspProvider');
  }
  return ctx;
}
