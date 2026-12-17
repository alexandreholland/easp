export type AppMode = 'coordenadoria' | 'tecnico' | 'mobile';

export type ProfessionRole = 'servico_social' | 'psicologia';

export interface TechnicianProfile {
  id: string;
  name: string;
  initials: string;
  role: ProfessionRole;
  roleLabel: string;
  registry: string; // CRESS or CRP
  comarca: string;
  caseload: number;
  avatarBgClass: string;
}

export type CaseActionType =
  | 'Guarda e Convivência'
  | 'Interdição / Curatela'
  | 'Alimentos'
  | 'Filiação Socioafetiva'
  | 'Execução / Território';

export type CaseStepKey = 'analise' | 'forum' | 'visita' | 'laudo';
export type CaseStepState = 'done' | 'current' | 'pending' | 'skipped';

export interface CorrelatedProcess {
  cnj: string;
  vara: string;
  classe: string;
  parte: string;
  status: 'Em andamento' | 'Sentenciado' | 'Arquivado';
}

export interface TimelineEvent {
  id: string;
  title: string;
  timestamp: string;
  detail?: string;
  state: 'done' | 'current';
}

export interface SharingGrant {
  id: string;
  colleagueName: string;
  colleagueRole: string;
  documentName: string;
  grantedAt: string;
  reason?: string;
}

export interface AttachmentItem {
  id: string;
  title: string;
  type: 'documento_parte' | 'foto_visita' | 'certidao' | 'avaliacao_psicologica';
  addedAt: string;
  addedBy: string;
  restrictedToPsychologist?: boolean;
  note?: string;
}

export interface InterviewSummary {
  id: string;
  instrumentalTitle: string;
  intervieweeProfile: string;
  intervieweeName: string;
  date: string;
  modality: 'Presencial (Fórum)' | 'Remota (Teams)';
  usedTranscription: boolean;
  notesPreview: string;
}

export interface NonAttendanceCert {
  id: string;
  partyName: string;
  scheduledDate: string;
  scheduledTime: string;
  viaWhatsApp: boolean;
  viaCartaTransporte: boolean;
  observations: string;
  generatedAt: string;
}

export interface CaseFile {
  id: string;
  cnj: string;
  vara: string;
  comarca: string;
  magistrado: string;
  actionType: CaseActionType;
  actionFullTitle: string;
  daysRemaining: number;
  urgencyLabel: string;
  urgencyTone: 'error' | 'warning' | 'neutral';
  isManualTerritory?: boolean;
  requerente: {
    name: string;
    cpf: string;
    whatsapp: string;
    address: string;
    neighborhood: string;
  };
  requerido?: {
    name: string;
    cpf: string;
    whatsapp: string;
    address: string;
  };
  subjectLabel: string; // Criança / Adolescente / Curatelanda / Beneficiário
  subjectName: string;
  subjectDetail?: string;
  partiesShort: string;
  partiesSubtitle: string;
  solicitantePsico: string;
  finalidadePsico: string;
  estagiariaPsico?: string;
  steps: Record<CaseStepKey, CaseStepState>;
  correlatedProcesses: CorrelatedProcess[];
  quesitos: { id: number; text: string; origin: string; answered: boolean }[];
  timeline: TimelineEvent[];
  sharingGrants: SharingGrant[];
  attachments: AttachmentItem[];
  interviews: InterviewSummary[];
  nonAttendanceCerts: NonAttendanceCert[];
  whatsappConfirmedAt?: string;
  reportSignedAt?: string;
  reportProtocol?: string;
}

export interface CoordenadoriaQueueItem {
  id: string;
  cnj: string;
  vara: string;
  action: string;
  daysRemaining: number;
  urgencyLabel: string;
  urgencyTone: 'error' | 'warning' | 'neutral';
  requestedProfession: 'Ambos (SS + Psicologia)' | 'Serviço Social' | 'Psicologia';
  isAfastamento?: boolean;
  awayTechnician?: string;
  awayReason?: string;
  status: 'pendente' | 'distribuido' | 'redistribuido';
  assignedTo?: string;
}

export type VisitKind = 'domiciliar' | 'escolar' | 'ilpi' | 'prisao_domiciliar';
export type VisitStatus = 'Pendente' | 'Salva Offline' | 'Sincronizada';

export interface FamilyMemberRow {
  id: string;
  name: string;
  relation: string;
  age: string;
  educationOccupation: string;
  incomeHealth: string;
}

export interface VisitItem {
  id: string;
  caseId: string;
  cnj: string;
  vara: string;
  kind: VisitKind;
  kindLabel: string;
  title: string;
  personOrPlace: string;
  address: string;
  neighborhood: string;
  daysRemaining: number;
  audienceDays?: number;
  badgeText: string;
  badgeTone: 'error' | 'warning' | 'info' | 'neutral';
  status: VisitStatus;
  mapX: number;
  mapY: number;
  mapLabel: string;
  inRoute: boolean;
  familyMembers: FamilyMemberRow[];
  housingType: 'Próprio' | 'Alugado' | 'Cedido';
  habitability: 'Adequada' | 'Parcial' | 'Inadequada';
  hasBarriers: boolean;
  territoryChecks: string[];
  territoryNotes: string;
  handwritingConvertedText: string;
  capturedDocs: string[];
  // Conditional Prison Domiciliar / 100% Território fields
  territorioBlocks?: {
    cuidadosDependentes: boolean;
    cuidadosDependentesNotes: string;
    cuidadosMaternos: boolean;
    cuidadosMaternosNotes: string;
    crimesSexuaisObs: boolean;
    crimesSexuaisNotes: string;
  };
  // Institutional visit fields
  institutionalNotes?: {
    schoolAttendance?: string;
    schoolPedagogical?: string;
    ilpiCareConditions?: string;
    ilpiFamilyVisits?: string;
  };
}
