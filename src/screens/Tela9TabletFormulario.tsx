import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Lock,
  Map,
  Plus,
  Save,
  ShieldAlert,
} from 'lucide-react';
import { TabletFrame } from '../components/TabletFrame';
import { HandwritingCanvas } from '../components/HandwritingCanvas';
import { useEasp } from '../context/EaspContext';
import { FamilyMemberRow, VisitKind } from '../types/easp';

const TERRITORY_OPTIONS = [
  'Unidade de Saúde (UBS)',
  'Transporte Público',
  'CRAS / CREAS',
  'Escola Próxima',
  'Farmácia',
];

export const Tela9TabletFormulario: React.FC = () => {
  const { visits, selectedVisitId, saveVisitOffline, showToast } = useEasp();
  const navigate = useNavigate();

  const currentVisit = visits.find((v) => v.id === selectedVisitId) || visits[0];

  const [activeTab, setActiveTab] = useState<VisitKind>(currentVisit.kind);
  const [familyMembers, setFamilyMembers] = useState<FamilyMemberRow[]>(
    currentVisit.familyMembers.length > 0
      ? currentVisit.familyMembers
      : [
          {
            id: 'fm-def1',
            name: 'Maria Oliveira',
            relation: 'Genitora',
            age: '34 anos',
            educationOccupation: 'Médio Completo • Aux. Adm.',
            incomeHealth: 'R$ 2.150 • Sem comorbidades',
          },
          {
            id: 'fm-def2',
            name: 'Lucas Silva',
            relation: 'Criança',
            age: '8 anos',
            educationOccupation: '3º Ano Fundamental',
            incomeHealth: 'Sem renda • Vacinação em dia',
          },
        ]
  );
  const [addingMember, setAddingMember] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    relation: '',
    age: '',
    educationOccupation: '',
    incomeHealth: '',
  });

  const [housingType, setHousingType] = useState<'Próprio' | 'Alugado' | 'Cedido'>(
    currentVisit.housingType
  );
  const [habitability, setHabitability] = useState<'Adequada' | 'Parcial' | 'Inadequada'>(
    currentVisit.habitability
  );
  const [hasBarriers, setHasBarriers] = useState<boolean>(currentVisit.hasBarriers);
  const [territoryChecks, setTerritoryChecks] = useState<string[]>(currentVisit.territoryChecks);
  const [territoryNotes, setTerritoryNotes] = useState<string>(currentVisit.territoryNotes);
  const [handwritingText, setHandwritingText] = useState<string>(
    currentVisit.handwritingConvertedText
  );
  const [capturedDocs, setCapturedDocs] = useState<string[]>(currentVisit.capturedDocs);

  // Institutional fields
  const [schoolAttendance, setSchoolAttendance] = useState(
    currentVisit.institutionalNotes?.schoolAttendance ||
      'Frequência regular de 96%, sem faltas injustificadas no bimestre.'
  );
  const [schoolPedagogical, setSchoolPedagogical] = useState(
    currentVisit.institutionalNotes?.schoolPedagogical ||
      'Coordenação pedagógica relata participação ativa da genitora nas reuniões e bom vínculo da criança com colegas.'
  );
  const [ilpiCare, setIlpiCare] = useState(
    currentVisit.institutionalNotes?.ilpiCareConditions ||
      'Acolhimento institucional adequado, equipe de enfermagem 24h, medicação controlada e ausência de sinais de maus-tratos.'
  );
  const [ilpiVisits, setIlpiVisits] = useState(
    currentVisit.institutionalNotes?.ilpiFamilyVisits ||
      'Familiar responsável comparece semanalmente e provê insumos pessoais solicitados.'
  );

  // Prisão Domiciliar (100% Território) — 3 Blocos Condicionais Obrigatórios
  const [blkDependentes, setBlkDependentes] = useState(
    currentVisit.territorioBlocks?.cuidadosDependentes ?? true
  );
  const [blkDependentesNotes, setBlkDependentesNotes] = useState(
    currentVisit.territorioBlocks?.cuidadosDependentesNotes ||
      'Reside no mesmo terreno familiar idoso (71 anos, hipertenso) que demanda auxílio para consultas médicas e medicação.'
  );
  const [blkMaternos, setBlkMaternos] = useState(
    currentVisit.territorioBlocks?.cuidadosMaternos ?? true
  );
  const [blkMaternosNotes, setBlkMaternosNotes] = useState(
    currentVisit.territorioBlocks?.cuidadosMaternosNotes ||
      'Duas crianças menores de 12 anos sob responsabilidade materna direta, matriculadas na rede municipal do bairro.'
  );
  const [blkCrimesSexuais, setBlkCrimesSexuais] = useState(
    currentVisit.territorioBlocks?.crimesSexuaisObs ?? false
  );
  const [blkCrimesSexuaisNotes, setBlkCrimesSexuaisNotes] = useState(
    currentVisit.territorioBlocks?.crimesSexuaisNotes ||
      'Verificada inexistência de coabitação ou proximidade imediata com vítimas/crianças vulneráveis; rede protetiva local (CREAS/Conselho Tutelar) mapeada.'
  );

  const toggleTerritoryCheck = (item: string) => {
    setTerritoryChecks((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name.trim()) return;
    setFamilyMembers((prev) => [
      ...prev,
      {
        id: `fm-${Date.now()}`,
        name: newMember.name.trim(),
        relation: newMember.relation.trim() || 'Familiar',
        age: newMember.age.trim() || '—',
        educationOccupation: newMember.educationOccupation.trim() || '—',
        incomeHealth: newMember.incomeHealth.trim() || '—',
      },
    ]);
    setNewMember({
      name: '',
      relation: '',
      age: '',
      educationOccupation: '',
      incomeHealth: '',
    });
    setAddingMember(false);
  };

  const handleSimulatePhoto = () => {
    const docName = `Doc_Visita_${capturedDocs.length + 1}_Criptografado.enc`;
    setCapturedDocs((prev) => [...prev, docName]);
    showToast(
      'Documento digitalizado com sigilo',
      `${docName} salvo no cofre criptografado da Pasta do Caso (fora da galeria pessoal).`,
      'info'
    );
  };

  const handleSaveOffline = () => {
    saveVisitOffline(currentVisit.id, {
      kind: activeTab,
      kindLabel:
        activeTab === 'domiciliar'
          ? 'Domiciliar'
          : activeTab === 'escolar'
          ? 'Unidade Escolar'
          : activeTab === 'ilpi'
          ? 'ILPI'
          : '100% Território',
      familyMembers,
      housingType,
      habitability,
      hasBarriers,
      territoryChecks,
      territoryNotes,
      handwritingConvertedText: handwritingText,
      capturedDocs,
      institutionalNotes: {
        schoolAttendance,
        schoolPedagogical,
        ilpiCareConditions: ilpiCare,
        ilpiFamilyVisits: ilpiVisits,
      },
      territorioBlocks: {
        cuidadosDependentes: blkDependentes,
        cuidadosDependentesNotes: blkDependentesNotes,
        cuidadosMaternos: blkMaternos,
        cuidadosMaternosNotes: blkMaternosNotes,
        crimesSexuaisObs: blkCrimesSexuais,
        crimesSexuaisNotes: blkCrimesSexuaisNotes,
      },
    });
    navigate('/mobile');
  };

  return (
    <TabletFrame>
      <div className="flex-1 flex flex-col bg-surface relative">
        {/* Cabeçalho Mobile (#10325B) */}
        <header className="bg-primary text-on-primary px-6 py-4 flex items-center justify-between gap-gutter-md sticky top-0 z-20 shadow-sm flex-wrap">
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => navigate('/mobile')}
              aria-label="Voltar para Visitas do Dia"
              className="w-10 h-10 rounded bg-on-primary/15 hover:bg-on-primary/25 flex items-center justify-center text-on-primary transition-colors"
            >
              <ArrowLeft className="w-[22px] h-[22px]" />
            </button>
            <h1 className="font-headline text-headline-md text-on-primary">Visita em Campo</h1>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm">
            <Lock className="w-4 h-4" />
            Modo Offline Ativo • Dados Criptografados
          </span>
        </header>

        <main className="flex-1 p-6 flex flex-col gap-gutter-lg pb-32">
          {/* Card de Identificação da Diligência */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md flex-wrap">
              <div>
                <p className="font-mono text-title-md text-on-surface tabular-nums">
                  {currentVisit.cnj} • {currentVisit.vara}
                </p>
                <p className="font-body text-body-md text-on-surface-variant mt-0.5">
                  {currentVisit.address} • {currentVisit.neighborhood} • Campo Grande - MS
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  showToast(
                    'Mapa offline aberto',
                    `Trajeto para ${currentVisit.address}, ${currentVisit.neighborhood}.`,
                    'info'
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-primary text-primary font-label text-label-md hover:bg-info-container transition-colors"
              >
                <Map className="w-[18px] h-[18px]" />
                Abrir Rota no Mapa
              </button>
            </div>

            {/* 4 Tabs Grandes Touch-Friendly */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-outline-variant">
              {(
                [
                  { id: 'domiciliar', label: 'Domiciliar' },
                  { id: 'escolar', label: 'Unidade Escolar' },
                  { id: 'ilpi', label: 'ILPI / Hospital' },
                  { id: 'prisao_domiciliar', label: 'Prisão Domiciliar (Território)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-2 rounded font-label text-label-sm text-center transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </section>

          {/* CONTEÚDO ABA 1: DOMICILIAR */}
          {activeTab === 'domiciliar' && (
            <>
              {/* Card 1: Tabela do Grupo Familiar Residente */}
              <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    1. Grupo Familiar Residente
                  </h2>
                  <button
                    type="button"
                    onClick={() => setAddingMember((v) => !v)}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-sm hover:bg-primary-container"
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar Morador
                  </button>
                </header>

                {addingMember && (
                  <form
                    onSubmit={handleAddMember}
                    className="p-4 rounded bg-surface-container-low border border-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Nome completo"
                      value={newMember.name}
                      onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                      className="rounded border border-outline-variant text-body-sm"
                    />
                    <input
                      type="text"
                      placeholder="Vínculo (ex.: Avó materna)"
                      value={newMember.relation}
                      onChange={(e) => setNewMember({ ...newMember, relation: e.target.value })}
                      className="rounded border border-outline-variant text-body-sm"
                    />
                    <input
                      type="text"
                      placeholder="Idade (ex.: 62 anos)"
                      value={newMember.age}
                      onChange={(e) => setNewMember({ ...newMember, age: e.target.value })}
                      className="rounded border border-outline-variant text-body-sm"
                    />
                    <input
                      type="text"
                      placeholder="Escolaridade / Ocupação"
                      value={newMember.educationOccupation}
                      onChange={(e) =>
                        setNewMember({ ...newMember, educationOccupation: e.target.value })
                      }
                      className="rounded border border-outline-variant text-body-sm"
                    />
                    <input
                      type="text"
                      placeholder="Renda / Saúde"
                      value={newMember.incomeHealth}
                      onChange={(e) => setNewMember({ ...newMember, incomeHealth: e.target.value })}
                      className="sm:col-span-2 rounded border border-outline-variant text-body-sm"
                    />
                    <div className="sm:col-span-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setAddingMember(false)}
                        className="px-3 py-1.5 rounded border border-outline-variant font-label text-label-sm"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded bg-secondary text-on-secondary font-label text-label-sm"
                      >
                        Incluir na Tabela
                      </button>
                    </div>
                  </form>
                )}

                <div className="overflow-x-auto border border-outline-variant rounded">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-surface-container-low border-b border-outline-variant">
                      <tr>
                        <th className="p-3 font-label text-label-sm text-on-surface-variant">
                          Nome / Vínculo
                        </th>
                        <th className="p-3 font-label text-label-sm text-on-surface-variant">Idade</th>
                        <th className="p-3 font-label text-label-sm text-on-surface-variant">
                          Escolaridade / Ocupação
                        </th>
                        <th className="p-3 font-label text-label-sm text-on-surface-variant">
                          Renda / Saúde
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant text-body-sm">
                      {familyMembers.map((m) => (
                        <tr key={m.id}>
                          <td className="p-3">
                            <strong>{m.name}</strong> ({m.relation})
                          </td>
                          <td className="p-3 tabular-nums">{m.age}</td>
                          <td className="p-3">{m.educationOccupation}</td>
                          <td className="p-3 tabular-nums">{m.incomeHealth}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Card 2: Moradia e Acessibilidade */}
              <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 shadow-sm flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-md text-on-surface">
                  2. Moradia e Acessibilidade
                </h2>
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Tipo de Imóvel
                  </span>
                  <div className="grid grid-cols-3 gap-gutter-sm">
                    {(['Próprio', 'Alugado', 'Cedido'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setHousingType(opt)}
                        className={`py-3 rounded font-label text-label-md transition-colors ${
                          housingType === opt
                            ? 'border-2 border-primary bg-info-container text-primary'
                            : 'border border-outline-variant bg-surface-container-low text-on-surface'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Habitabilidade
                  </span>
                  <div className="grid grid-cols-3 gap-gutter-sm">
                    {(['Adequada', 'Parcial', 'Inadequada'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setHabitability(opt)}
                        className={`py-3 rounded font-label text-label-md transition-colors ${
                          habitability === opt
                            ? opt === 'Adequada'
                              ? 'border-2 border-secondary bg-secondary-container text-on-secondary-container'
                              : opt === 'Parcial'
                              ? 'border-2 border-warning bg-warning-container text-on-warning-container'
                              : 'border-2 border-error bg-error-container text-on-error-container'
                            : 'border border-outline-variant bg-surface-container-low text-on-surface'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Barreiras Arquitetônicas
                  </span>
                  <div className="grid grid-cols-2 gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => setHasBarriers(true)}
                      className={`py-3 rounded font-label text-label-md transition-colors ${
                        hasBarriers
                          ? 'border-2 border-warning bg-warning-container text-on-warning-container'
                          : 'border border-outline-variant bg-surface-container-low text-on-surface'
                      }`}
                    >
                      Sim
                    </button>
                    <button
                      type="button"
                      onClick={() => setHasBarriers(false)}
                      className={`py-3 rounded font-label text-label-md transition-colors ${
                        !hasBarriers
                          ? 'border-2 border-primary bg-info-container text-primary'
                          : 'border border-outline-variant bg-surface-container-low text-on-surface'
                      }`}
                    >
                      Não
                    </button>
                  </div>
                </div>
              </section>

              {/* Card 3: Território e Rede Socioassistencial */}
              <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 shadow-sm flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-md text-on-surface">
                  3. Território e Rede Socioassistencial
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  {TERRITORY_OPTIONS.map((item) => {
                    const checked = territoryChecks.includes(item);
                    return (
                      <label
                        key={item}
                        className={`flex items-center gap-3 p-3.5 rounded font-label text-label-md cursor-pointer transition-colors ${
                          checked
                            ? 'border border-primary bg-info-container/40 text-on-surface'
                            : 'border border-outline-variant bg-surface-container-low text-on-surface'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTerritoryCheck(item)}
                          className="w-5 h-5 rounded text-primary focus:ring-primary"
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
                <textarea
                  rows={2}
                  value={territoryNotes}
                  onChange={(e) => setTerritoryNotes(e.target.value)}
                  placeholder="Observações sobre o território e rede de apoio..."
                  className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                />
              </section>
            </>
          )}

          {/* CONTEÚDO ABA 2: UNIDADE ESCOLAR */}
          {activeTab === 'escolar' && (
            <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Visita Institucional — Unidade Escolar (Bloco 16)
                </h2>
                <span className="px-2.5 py-1 rounded-full bg-info-container text-on-info-container font-label text-label-sm">
                  Acesso autorizado no despacho (R14)
                </span>
              </div>
              <div>
                <label className="block font-label text-label-md text-on-surface mb-1">
                  Frequência, Pontualidade e Condições de Apresentação da Criança/Adolescente
                </label>
                <textarea
                  rows={3}
                  value={schoolAttendance}
                  onChange={(e) => setSchoolAttendance(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-on-surface mb-1">
                  Acompanhamento Pedagógico, Participação dos Responsáveis e Rede Protetiva
                </label>
                <textarea
                  rows={3}
                  value={schoolPedagogical}
                  onChange={(e) => setSchoolPedagogical(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                />
              </div>
            </section>
          )}

          {/* CONTEÚDO ABA 3: ILPI / HOSPITAL */}
          {activeTab === 'ilpi' && (
            <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 shadow-sm flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface">
                Visita Institucional — ILPI / Hospital / Acolhimento (Bloco 14)
              </h2>
              <div>
                <label className="block font-label text-label-md text-on-surface mb-1">
                  Condições de Acolhimento, Saúde, Acessibilidade e Garantia de Direitos
                </label>
                <textarea
                  rows={3}
                  value={ilpiCare}
                  onChange={(e) => setIlpiCare(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-on-surface mb-1">
                  Vínculos Familiares, Frequência de Visitas e Manifestação da Pessoa Curatelada
                </label>
                <textarea
                  rows={3}
                  value={ilpiVisits}
                  onChange={(e) => setIlpiVisits(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                />
              </div>
            </section>
          )}

          {/* CONTEÚDO ABA 4: PRISÃO DOMICILIAR (100% TERRITÓRIO — 3 BLOCOS CONDICIONAIS) */}
          {activeTab === 'prisao_domiciliar' && (
            <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 shadow-sm flex flex-col gap-gutter-lg">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                    Fluxo 100% Território • Sem Entrevista Prévia no Fórum
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface mt-1.5">
                    Prisão Domiciliar / Avaliação Territorial (Blocos Condicionais)
                  </h2>
                </div>
              </div>

              {/* Bloco Condicional 1: Cuidados de Familiares Dependentes */}
              <div className="rounded-md border border-outline-variant overflow-hidden">
                <label className="flex items-center justify-between p-4 bg-surface-container-low cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={blkDependentes}
                      onChange={(e) => setBlkDependentes(e.target.checked)}
                      className="w-5 h-5 rounded text-primary focus:ring-primary"
                    />
                    <span className="font-title text-title-md text-on-surface">
                      Bloco Condicional A — Cuidados de Familiares Dependentes (Idosos / PcD / Enfermos)
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    {blkDependentes ? 'Expandido' : 'Oculto'}
                  </span>
                </label>
                {blkDependentes && (
                  <div className="p-4 border-t border-outline-variant bg-surface-container-lowest flex flex-col gap-2">
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Avaliar grau de dependência do familiar, existência de outros cuidadores no território e imprescindibilidade dos cuidados prestados pela pessoa custodiada.
                    </p>
                    <textarea
                      rows={3}
                      value={blkDependentesNotes}
                      onChange={(e) => setBlkDependentesNotes(e.target.value)}
                      className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                    />
                  </div>
                )}
              </div>

              {/* Bloco Condicional 2: Cuidados Maternos */}
              <div className="rounded-md border border-outline-variant overflow-hidden">
                <label className="flex items-center justify-between p-4 bg-surface-container-low cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={blkMaternos}
                      onChange={(e) => setBlkMaternos(e.target.checked)}
                      className="w-5 h-5 rounded text-primary focus:ring-primary"
                    />
                    <span className="font-title text-title-md text-on-surface">
                      Bloco Condicional B — Cuidados Maternos (Gestante ou Filhos até 12 anos)
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    {blkMaternos ? 'Expandido' : 'Oculto'}
                  </span>
                </label>
                {blkMaternos && (
                  <div className="p-4 border-t border-outline-variant bg-surface-container-lowest flex flex-col gap-2">
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Verificar composição da prole, rotina escolar/saúde, rede de proteção familiar/comunitária e condições habitacionais no território.
                    </p>
                    <textarea
                      rows={3}
                      value={blkMaternosNotes}
                      onChange={(e) => setBlkMaternosNotes(e.target.value)}
                      className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                    />
                  </div>
                )}
              </div>

              {/* Bloco Condicional 3: Crimes Sexuais / Observação Territorial */}
              <div className="rounded-md border border-outline-variant overflow-hidden">
                <label className="flex items-center justify-between p-4 bg-surface-container-low cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={blkCrimesSexuais}
                      onChange={(e) => setBlkCrimesSexuais(e.target.checked)}
                      className="w-5 h-5 rounded text-warning focus:ring-warning"
                    />
                    <span className="font-title text-title-md text-on-surface flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-warning" />
                      Bloco Condicional C — Crimes Sexuais / Observação Territorial e Proteção
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                    {blkCrimesSexuais ? 'Expandido' : 'Opcional'}
                  </span>
                </label>
                {blkCrimesSexuais && (
                  <div className="p-4 border-t border-outline-variant bg-surface-container-lowest flex flex-col gap-2">
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Mapeamento territorial de fatores de risco, presença de crianças/adolescentes no núcleo ou entorno imediato e articulação com CREAS/Conselho Tutelar.
                    </p>
                    <textarea
                      rows={3}
                      value={blkCrimesSexuaisNotes}
                      onChange={(e) => setBlkCrimesSexuaisNotes(e.target.value)}
                      className="w-full rounded border border-outline-variant bg-surface-container-low font-body text-body-md"
                    />
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Card 4 (Comum a todas as abas): Anotações à Mão em <canvas> + Foto Facultativa */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-on-surface">
              4. Anotações à Mão e Documentos (R13)
            </h2>

            <HandwritingCanvas
              convertedText={handwritingText}
              onConvertedTextChange={setHandwritingText}
              contextHint={currentVisit.neighborhood}
            />

            <button
              type="button"
              onClick={handleSimulatePhoto}
              className="w-full py-3.5 px-4 rounded border border-primary text-primary font-label text-label-md flex items-center justify-center gap-2 hover:bg-info-container transition-colors"
            >
              <Camera className="w-5 h-5" />
              Fotografar Documento (Opcional — salvo direto na Pasta do Caso, fora da galeria)
            </button>

            {capturedDocs.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {capturedDocs.map((doc) => (
                  <span
                    key={doc}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {doc}
                  </span>
                ))}
              </div>
            )}
          </section>
        </main>

        {/* Rodapé Fixo no Tablet */}
        <footer className="sticky bottom-0 inset-x-0 bg-surface-container-lowest border-t border-outline-variant px-6 py-3 flex flex-col items-center gap-1 shadow-lg z-20">
          <button
            type="button"
            onClick={handleSaveOffline}
            className="w-full py-3.5 px-6 rounded-md bg-secondary text-on-secondary font-label text-label-lg flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
          >
            <Save className="w-[22px] h-[22px]" />
            <span>Salvar Visita na Pasta do Caso</span>
          </button>
          <span className="font-body text-body-sm text-on-surface-variant">
            Não envia automaticamente ao processo judicial
          </span>
        </footer>
      </div>
    </TabletFrame>
  );
};
