## Histórico de Versões

| Versão  | Data       | Autor             | Descrição das Alterações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| :------ | :--------- | :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **0.1** | 26/10/2026 | Alexandre Holland | Versão inicial consolidada a partir da Oficina de Design Thinking com Coordenadoria Psicossocial, NEASP, Direção do Foro e LabJus.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **0.2** | 30/11/2026 | Alexandre Holland | Incorporação dos insumos validados pelas áreas técnicas: caráter facultativo da gravação/transcrição; consentimento prévio exclusivo da parte (sem comunicação com advogados); exclusão imediata do áudio pós-transcrição; prazo mínimo de guarda de 5 anos; diretrizes éticas e travas de IA (CFP e CFESS); lista ampliada de áreas de atuação; campos de pré-preenchimento automático separados (Serviço Social e Psicologia); flexibilidade de ordenação e campos de expansão livre nos roteiros; inclusão do bloco de Território na visita; definição do WhatsApp institucional para agendamentos (exclusivo às partes); e incorporação integral do Instrumental de Entrevista Social de Guarda e Regulamentação da Convivência Familiar.                                                                                                                                                                                                                                                                                                                                                                                                          |
| **0.3** | 14/12/2026 | Alexandre Holland | Incorporação do Levantamento Normativo do NEASP/CGJ (10/12/2026) e marcos regulatórios (Resoluções CFESS nº 1.114/2025 e nº 1.098/2025, Res. CFP nº 010/2005, 01/2009, 06/2019, 09/2024 e 05/2025, Manual Orientativo CFP 2025, Res. CNJ nº 615/2025 compilada com nº 674/2026, Res. CNJ nº 667/2025, Res. Conjunta CNJ/CNMP nº 13/2025 e Relatório GT/CNJ 2025); reforço restritivo sobre gravação de entrevistas (R5), vedação a câmeras nas salas (R9), acessibilidade digital (RNF-07), prazos ampliados de guarda para crianças/adolescentes e descarte definitivo (R19), e vedação a métricas punitivas/gestão algorítmica; definição da regra de redistribuição em afastamentos pela Coordenadoria Psicossocial (sem reaproveitamento de procedimentos anteriores); ampliação das áreas de atuação; atualização do Instrumental de Guarda SS (17 blocos); inclusão dos novos instrumentais de SS (Interdição/Curatela e Substituição de Curatela; Filiação Socioafetiva e Multiparentalidade; e Alimentos — parcial); inclusão do Roteiro de Entrevista da Psicologia; e incorporação dos modelos oficiais de Laudo Social e Laudo Psicológico. |
| **0.4** | 16/12/2026 | Alexandre Holland | Ajuste do nome do produto para **E-ASP: Sistema Eletrônico de Assistência Social e Psicologia** (ainda em validação); definição do **Piloto nas Varas de Família de Campo Grande** (com expansão futura para demais varas/comarcas e previsão de teste de fluxo 100% territorial para processos de Execução/SEEU via entrada manual no piloto); definição de **transcrição facultativa sem gravação persistente** reutilizando a ferramenta de IA da STI do **Projeto Atermação Inteligente (AIA)** (R5); definição de **compartilhamento seletivo de documentos mediante autorização expressa do técnico responsável** (R15/R19); registro de diretriz operacional sobre guarda e não obrigatoriedade de retenção de documentos comprometedores das partes (R19); incorporação dos **textos-padrão oficiais de Confirmação de Entrevista Social e de Confirmação de Entrevista Conjunta (Social e Psicológica)** via WhatsApp institucional (R4); e substituição integral do Instrumental de **Ações de Alimentos, Revisão, Exoneração e Alimentos Gravídicos** pela versão completa (Blocos 1 a 6 + Anexos A a F).                                   |


---

## 1. Identificação da Demanda
* **Demanda:** [DTIC-1331](https://sti.tjms.jus.br/jira/browse/DTIC-1331)
* **Sistema:** **E-ASP: Sistema Eletrônico de Assistência Social e Psicologia** (Módulo do **ADJUS**)
* **Estratégia de Implantação:** **Piloto nas Varas de Família da Comarca de Campo Grande** (com expansão gradual posterior para demais varas, comarcas do Estado e novos instrumentais)
* **Autoras do Projeto:** Dra. Joseliza Alessandra Vanzela Turine (Juíza Coordenadora do LabJus) e Dra. Gabriela (Juíza Diretora do Foro de Campo Grande)
* **Patrocinadora do Projeto:** Dra. Joseliza Alessandra Vanzela Turine (LabJus)
* **Unidades Envolvidas:** Direção do Foro de Campo Grande, Coordenadoria Psicossocial, Núcleo Estadual de Apoio Técnico de Serviço Social e Psicologia (NEASP/CGJ), Secretaria de Tecnologia da Informação (STI) e LabJus
* **Equipe do Projeto:**
  * **Patrocinadora (LabJus):** Dra. Joseliza
  * **Demandante (Direção do Foro):** Dra. Gabriela; Vanessa Marcondes
  * **Apoio Metodológico (LabJus):** Suellen Minano Braga
  * **Requisitos (STI-DIAQ-CAR):** Alexandre Holland dos Santos Filho
  * **Área Negocial - Coordenação (Coordenadoria Psicossocial e NEASP):** Uesler; Sandra Regina; Vanessa Vieira
  * **Área Negocial - Técnicos (Coordenadoria Psicossocial):** Ana Lucia Pereira, Franciany Carvalho e Irislene Carvalho (Assistentes Sociais); Edilene Paiva e Alessandra Maciel (Psicólogas)
  * **Planejamento:** Laura Witwytzky
* **Plataforma Alvo:** **ADJUS** (Módulo Web Backend) + **TJMS Mobile** (Módulo App Mobile para Smartphones e Tablets)
* **Sistemas de Referência / Legados:** Conecta Promuse, e-Mandados, Projeto Atermação Inteligente (AIA) e **SICOP (Sistema de Controle Psicossocial)**
* **Versão:** 0.4

---

## 2. Contexto, Objetivo e Escopo do Piloto

A Direção do Foro de Campo Grande identificou a área psicossocial como a que mais cresceu em demanda nos últimos anos e buscou o LabJus e a Secretaria de TI para construir uma solução tecnológica que otimize os processos de trabalho, da análise do processo ao envio do laudo, preservando a qualidade técnica, a autonomia profissional, a saúde ocupacional e o rigor ético dos estudos:

* **Aumento expressivo da demanda:** Entre 2021 e 2026, os processos das varas de família cresceram de **25% a 30%**, com alta acentuada no pós-pandemia. Os estudos enviados aos técnicos **dobraram** no período (atingindo de 1.600 a 1.700 estudos já em 2023), fazendo com que cada técnico gerencie uma carteira de cerca de **90 processos**.
* **Desgaste dos profissionais:** Os técnicos relatam sobrecarga, ansiedade e conflito constante entre a qualidade ética do laudo e o tempo disponível.
* **Trabalho extenso e não linear:** Cada estudo envolve ler processos que chegam a **1.400 páginas**, procurar manualmente outros processos correlatos da mesma família no Estado, entrevistar diferentes atores no Fórum (ou via Teams) — incluindo adultos, terceiros, crianças e adolescentes —, visitar residências, escolas, ILPIs e demais instituições, e produzir um laudo técnico denso que frequentemente sofre contestações.
* **Falta de padrão e de apoio tecnológico:** Atualmente, há fragmentação de roteiros e formulários, necessidade de registrar manualmente a cronologia de atendimentos e lançamentos duplicados no **SICOP** e no **SAJ**, agendamentos confirmados manualmente via WhatsApp institucional e anotações de campo feitas em papel para posterior digitação.

### 2.1. Objetivo e Estratégia de Implantação em Piloto
O objetivo desta demanda é especificar e desenvolver o **E-ASP: Sistema Eletrônico de Assistência Social e Psicologia** como parte integrante do **ADJUS** (retaguarda web e aplicativo móvel para uso em tablets e celulares), substituindo integralmente o SICOP e reaproveitando soluções já consolidadas no Tribunal (como o **Promuse**, o **e-Mandados** e a ferramenta de transcrição desenvolvida pelo time de IA da STI no projeto **Atermação Inteligente — AIA**), aliadas ao uso seguro, ético, facultativo e normativamente regulado de **Inteligência Artificial institucional**.

* **Fase 1 — Piloto (Varas de Família de Campo Grande):** O sistema entrará em operação inicial em formato de **piloto nas Varas de Família da Comarca de Campo Grande**, contemplando todos os instrumentais já validados para essa competência (*Guarda e Convivência Familiar*, *Interdição, Curatela e Substituição de Curatela*, *Reconhecimento de Filiação Socioafetiva e Multiparentalidade*, *Alimentos/Revisão/Exoneração/Gravídicos* e *Entrevista Psicológica*), os modelos oficiais de *Laudo Social* e *Laudo Psicológico*, o aplicativo de visitas em campo e o fluxo completo de atendimento.
* **Validação de Fluxo Alternativo (100% Território):** Ainda durante o piloto (sem depender de integração automática com o SEEU nesta fase), o E-ASP permitirá testar o fluxo **100% em campo/território** (visita domiciliar direta sem etapa prévia de entrevista no Fórum), mediante cadastro simples/manual, para casos específicos de execução (ex.: pedidos de prisão domiciliar/liberdade de mães ou cuidadores de familiares dependentes e avaliações territoriais em casos envolvendo crimes contra crianças e adolescentes).
* **Fase 2 — Expansão (Pós-Piloto):** Expansão gradual para as demais varas (Infância e Juventude, Violência Doméstica, Criminal, Varas Residuais/Execução com futura integração ao **SEEU**) e demais comarcas do Estado, incorporando novos roteiros ao motor de formulários.

---

## 3. Personas e Diagnóstico (Quadro de Empatia)

### Persona Principal: Técnicos Psicossociais (Psicólogas e Assistentes Sociais)
* **Público-Alvo Direto:** Psicólogas e Assistentes Sociais das Varas de Família do Foro de Campo Grande no piloto (com extensão posterior às demais varas e comarcas do Estado, conforme Resolução CNJ nº 667/2025).
* **Público-Alvo Indireto:** Magistrados, partes, crianças/adolescentes/interditandos, Ministério Público, advogados e Defensoria Pública.

| Dimensão                | Aspectos Identificados na Oficina, nos Insumos Técnicos e no Levantamento Normativo (Dores e Realidade Atual)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **O que Pensa e Sente** | • Sensação de sobrecarga ("desespero"), ansiedade e angústia diante da complexidade dos casos versus o tempo disponível.<br>• Forte senso de responsabilidade ética, compromisso com a autonomia técnico-profissional (Res. CNJ nº 667/2025, CFESS e CFP) e zelo pela qualidade do "olhar técnico".<br>• Preocupação legítima com o sigilo profissional e a proteção contra acessos indevidos de terceiros (inclusive diante de episódios antiéticos já vivenciados), bem como com a vedação à gravação persistente de áudios em processos litigiosos.                                                                                                                                                              |
| **O que Vê**            | • Grande volume de dados: carteiras com cerca de 90 processos por técnico e autos de até 1.400 páginas para leitura.<br>• Prazos exíguos e necessidade constante de priorizar urgências e emergências.<br>• Cenários de alta vulnerabilidade social e dificuldades práticas nas visitas de campo (locais de risco, análise territorial/comunitária, acessibilidade de moradias, necessidade de ofício para visitar escolas, ILPIs e instituições).                                                                                                                                                                                                                                                                  |
| **O que Ouve**          | • Relatos densos de sofrimento humano, conflitos familiares, violações de direitos e angústia das partes atendidas.<br>• Cobranças frequentes por celeridade e cumprimento de prazos (oriundas das Varas/Gabinetes e partes externas).<br>• Alegações de partes e patronos justificando faltas (que geram determinação de refazimento do estudo) ou contestando falas registradas nas entrevistas.                                                                                                                                                                                                                                                                                                                  |
| **O que Fala e Faz**    | • Pratica a escuta qualificada e o acolhimento humanizado: ouve as partes primeiro no Fórum (entrevistas de 1 a 2 horas) para garantir sigilo, conduzindo as perguntas de forma dinâmica e adaptável a cada caso, e realiza visitas externas 1 dia por semana (ou 100% no território em casos de execução).<br>• Pesquisa manualmente pelo nome da parte, um a um, para achar processos correlatos da família.<br>• Realiza agendamentos via WhatsApp institucional diretamente com as partes (sem comunicação direta com advogados), anota visitas em papel na prancheta, digita tudo depois, controla a cronologia de contatos manualmente e precisa lançar os laudos tanto no **SICOP** quanto no **SAJ/eproc**. |

---

## 4. Visão da Solução e Arquitetura no ADJUS

O **E-ASP** será desenvolvido como um módulo integrante do **ADJUS** (interface Web para uso no Fórum) conectado ao aplicativo **TJMS Mobile** (interface Mobile para uso em **tablets** e **smartphones** durante as visitas técnicas domiciliares e institucionais), substituindo integralmente o SICOP, reaproveitando a arquitetura do **Promuse** e do **e-Mandados**, o motor de **transcrição sem gravação persistente** desenvolvido pelo time de IA da STI no projeto **Atermação Inteligente (AIA)** e a integração bidirecional com o **SAJ / eproc**.

As principais características arquiteturais do **E-ASP** em comparação ao modelo atual do Promuse são:

| Característica                                          | Como funciona no Promuse                                                                                                                                                                    | Como funcionará no E-ASP                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| :------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Perfis, Autonomia Técnica, Compartilhamento e Sigilo**  | Hierárquico: Um perfil *Administrador/Gestor* cadastra o atendimento, envia para a *Unidade* (Batalhão/Delegacia) e despacha para a fila geral dos *Agentes* (Policiais).                   | **Acesso Individual com Compartilhamento Autorizado (R15 e R19):** Cada técnico acessa exclusivamente sua própria *Pasta do Caso* (com acesso supervisionado opcional para estagiário sob validação do orientador). Outros técnicos (inclusive em atuação multiprofissional) **só podem acessar documentos mediante autorização expressa do profissional responsável** por sua elaboração ou inserção no sistema. A **Coordenadoria Psicossocial** realiza distribuição e redistribuição administrativa **sem acesso ao conteúdo técnico sigiloso**. Em afastamentos/licenças, o técnico substituto **não reaproveita procedimentos anteriores**, iniciando novo estudo em Pasta do Caso própria. |
| **Fluxo Integrado (Fórum + Rua) e Fluxo 100% Território**   | Etapa única de campo: Policial vai até o endereço com o aplicativo e preenche o formulário de constatação/risco.                                                                            | **Quatro Etapas Integradas (com flexibilidade para pular etapas):**<br>1. *Análise do Processo* (CPF, contatos e recebimento/distribuição);<br>2. *Dentro do Fórum* (agendamento automático via WhatsApp institucional exclusivo para a parte com textos-padrão oficiais individual e conjunto, **Roteiros Modulares de Entrevista** pré-preenchidos e flexíveis, e **transcrição facultativa em tempo real sem gravação persistente** via motor do **AIA**);<br>3. *Na Rua* (**App em Tablet/Celular** com **Formulário de Visita Domiciliar e Institucional** — podendo ser aberto diretamente sem entrevista prévia no Fórum para casos 100% territoriais);<br>4. *Relatório* (Pasta do Caso, modelos oficiais de Laudo Social e Laudo Psicológico com cronologia automática e notas de rodapé, IA auxiliar sob Res. CNJ nº 615/2025, ditado por voz e envio). |
| **Padrões por Profissão (Psicologia x Serviço Social)** | Formulário único policial (Visita Técnica, Vítima Não Localizada, Fiscalização).                                                                                                            | **Dois Padrões Distintos, Modulares e Híbridos (R6, R7, R10 e R16):** Roteiros de entrevista (híbridos com marcação rápida + texto livre, blocos condicionais e múltiplos perfis de entrevistados), cabeçalhos pré-preenchidos, formulários de visita e modelos oficiais de laudo (**Laudo Social** com notas de rodapé em todos os itens e **Laudo Psicológico** com cronologia de procedimentos, validade temporal e estrutura Res. CFP nº 06/2019) separados para **Psicologia** e **Serviço Social**. |
| **Gatilho de Envio ao Processo Judicial (eproc / SAJ)** | Imediato a partir do App: Quando o policial conclui o formulário no celular e sincroniza, o sistema já gera o documento final e protocola automaticamente no SAJ (`Enviado ao Judiciário`). | **Confirmação Humana Obrigatória, Assinatura Eletrônica e Fim do SICOP (R18):** A sincronização do App envia os dados para a **Pasta do Caso** no E-ASP. O envio do laudo ao processo judicial só ocorre na Etapa 4, exclusivamente após revisão integral, assinatura eletrônica qualificada (ICP-Brasil / Lei nº 14.063/2020) e acionamento manual de **"Concluir e Enviar"**, **substituindo integralmente o lançamento no SICOP**. |

---

## 5. Fluxo Completo do Sistema

O funcionamento do **E-ASP** acompanha as quatro etapas de um estudo psicossocial (permitindo também o fluxo direto para a Etapa 3 nos casos de atuação 100% territorial):

~~~text
+-----------------------------------------------------------------------------------+
| ETAPA 1: RECEBIMENTO, DISTRIBUIÇÃO E ANÁLISE DO PROCESSO (E-ASP WEB + COPILOT)    |
+-----------------------------------------------------------------------------------+
  [1.1] Processo é recebido automaticamente do SAJ/eproc na Coordenadoria Psicossocial
        (ou cadastrado manualmente em casos de teste 100% territorial / SEEU)
        - Coordenadoria distribui (ou redistribui em afastamentos) o processo ao técnico
          SEM acesso ao conteúdo técnico sigiloso da Pasta do Caso;
        - Em caso de redistribuição por licença/afastamento, o novo técnico inicia
          estudo do zero em sua própria Pasta do Caso (sem reaproveitamento).
         |
         v
  [1.2] Consultas Automáticas de Integração:
        - Lista todos os outros processos da parte/família pelo CPF (R2);
        - Busca telefone e endereço mais recentes das partes em outras bases (R3);
        - Registra automaticamente data de recebimento na cronologia do caso.
         |
         v
  [1.3] Técnico analisa os autos com apoio facultativo do Copilot Institucional (R1)
        para resumir o processo, a determinação do juiz e relatórios anteriores.
         |
         +---------------------------------------------------+
         | (Fluxo Padrão - Varas de Família)                 | (Fluxo Direto 100% Território)
         v                                                   |
+------------------------------------------------------+     |
| ETAPA 2: DENTRO DO FÓRUM (E-ASP WEB / TEAMS)         |     |
+------------------------------------------------------+     |
  [2.1] Confirmação Automática de Agendamento (R4):          |
        - Dispara mensagem oficial EXCLUSIVAMENTE à parte    |
          via WhatsApp institucional (modelos individual ou  |
          conjunto AS + Psicologia, sem advogados);          |
        - Registra tentativas, confirmações ou ausências     |
          na cronologia automática e nos autos judiciais.    |
         |                                                   |
         v                                                   |
  [2.2] Condução da Entrevista (Presencial ou Teams):        |
        - Abre Roteiro Modular por tipo de processo e perfil |
          do entrevistado (SS ou Psicologia) (R6/R7);        |
        - [TRANSCRIÇÃO FACULTATIVA SEM GRAVAÇÃO PERSISTENTE] |
          Utiliza ferramenta de transcrição do Projeto AIA   |
          (STI) em tempo real/efêmero, mediante consentimento|
          prévio da parte — NUNCA grava arquivo de áudio     |
          persistente (R5);                                  |
        - IA auxiliar agrupa quesitos do juiz/MP/partes (R8).|
         |                                                   |
         v                                                   v
+-----------------------------------------------------------------------------------+
| ETAPA 3: NA RUA — VISITAS DOMICILIARES E INSTITUCIONAIS (APP TJMS MOBILE)         |
+-----------------------------------------------------------------------------------+
  [3.1] Roteirização das Visitas (R12):
        - Sugere rota por urgência (ex.: 5 dias), data de audiência, distribuição
          e proximidade geográfica (apoio de planejamento, não obrigatório).
         |
         v
  [3.2] Execução da Visita no Aplicativo para Celular ou Tablet (R10, R11 e R13):
        - Abre Formulário Padrão de Visita Domiciliar ou Institucional (Escola,
          ILPI, Hospital, CRAS/CREAS, VD Execução) com cabeçalho carregado (offline);
        - Preenche Grupo Familiar, Moradia/Acessibilidade, Território, Rede de Apoio,
          Benefícios Sociais e texto livre;
        - Escrita à mão no tablet com conversão em texto e captura facultativa de
          fotos de documentos (respeitando autonomia do técnico sobre o que reter).
         |
         v
  [3.3] Sincronização do App -> Material sobe para a "Pasta do Caso" no E-ASP Web
        e atualiza automaticamente a cronologia de procedimentos do estudo.
         |
         v
+-----------------------------------------------------------------------------------+
| ETAPA 4: RELATÓRIO — ELABORAÇÃO E ENVIO DO LAUDO (E-ASP WEB NO ADJUS)             |
+-----------------------------------------------------------------------------------+
  [4.1] Pasta do Caso, Registro Documental e Compartilhamento Autorizado (R15):
        - Reúne tudo o que o técnico produziu sobre o processo (acesso individual
          por padrão; compartilhamento com outro técnico SOMENTE mediante autorização
          expressa do responsável pelo documento).
         |
         v
  [4.2] Elaboração Assistida do Laudo Oficial (R8, R16 e R17):
        - Carrega modelo oficial (Laudo Social com notas de rodapé em todos os itens;
          ou Laudo Psicológico Res. CFP 06/2019 com cronologia automática e validade);
        - IA institucional (Res. CNJ nº 615/2025) organiza rascunho auxiliar e sugere
          bibliografia, vedada transcrição literal e vedada avaliação automatizada;
        - Técnico pode ditar o laudo por voz via motor AIA (sem áudio persistente) (R17).
         |
         v
  [4.3] Envio ao Processo com Confirmação, Assinatura e Guarda Segura (R18 e R19):
        - Técnico revisa integralmente, assina eletronicamente (ICP-Brasil) e clica
          em "Concluir e Enviar" -> E-ASP junta ao SAJ/eproc;
        - Guarda eletrônica segura e inviolável (sem expurgo automático durante o
          piloto, até definição final de temporalidade ECA/CFP/CFESS).
~~~

---

## 6. Detalhamento do Funcionamento por Módulo

### 6.1. Módulo E-ASP Web (ADJUS)
1. **Recebimento Automático, Distribuição e Análise de Dados Colaterais (Etapa 1):**
   * O sistema recebe automaticamente os processos encaminhados ao setor psicossocial a partir do **eproc / SAJ** (além de permitir cadastro manual simplificado para validação de casos 100% territoriais/SEEU no piloto), extraindo dados de capa, vara, comarca, magistrado(a), classe/ação, partes (requerentes, requeridos, crianças/adolescentes/interditandos e datas de nascimento), documentos, endereços, telefones, data de distribuição, data de audiência e prazos.
   * **Distribuição e Redistribuição pela Coordenadoria Psicossocial (R19):** A Coordenadoria gerencia a distribuição inicial e eventuais redistribuições entre técnicos. Em caso de afastamento (licença/férias), **o técnico substituto não herda nem reaproveita os procedimentos iniciados pelo técnico anterior**, iniciando novo estudo em sua própria *Pasta do Caso*. A Coordenadoria visualiza exclusivamente metadados administrativos/prazos, sem acesso ao conteúdo técnico sigiloso.
   * **Consulta Automática por CPF (R2) e Contatos Atualizados (R3):** A partir do CPF das partes, lista todos os processos correlatos da família no TJMS e busca telefones e endereços mais recentes na base do Tribunal.
2. **Gestão de Agendamentos e Entrevistas no Fórum ou Remotas (Etapa 2):**
   * **Confirmação Automática de Agendamento via WhatsApp Institucional (R4):** Dispara automaticamente a confirmação do agendamento **exclusivamente para a parte via WhatsApp institucional** (sem comunicação direta com advogados), utilizando os **textos-padrão oficiais da Coordenadoria Psicossocial Forense** (detalhados na Seção 8.8), contemplando tanto o **modelo individual (Entrevista Social)** quanto o **modelo de Entrevista Conjunta (Social e Psicológica)** com identificação da Criança/Adolescente e marcação/indicação dos profissionais responsáveis (Assistente Social e/ou Psicólogo(a)). Tentativas de contato, confirmações, reagendamentos e ausências são registrados automaticamente na cronologia do estudo e nos autos judiciais.
   * **Roteiros Modulares de Entrevista Pré-Preenchidos, Híbridos e Flexíveis (R6 e R7):** Disponibiliza roteiros distintos para **Psicologia** e **Serviço Social**, segmentados por tipo de processo e perfil de entrevistado (suportando múltiplas entrevistas no mesmo caso). Cabeçalho pré-preenchido automaticamente por perfil profissional; campos híbridos (marcação rápida `☐` + texto livre com expansão ilimitada); blocos condicionais; reordenação livre de blocos/perguntas; e bloco final obrigatório de texto livre.
   * **Transcrição Facultativa em Tempo Real Sem Gravação Persistente (R5 — Motor AIA/STI):** Reutilizando a ferramenta de transcrição já desenvolvida pelo time de IA da STI no **Projeto Atermação Inteligente (AIA)** (similar à experiência testada no Microsoft Teams e Copilot), o técnico poderá ativar de forma **estritamente facultativa** a transcrição de entrevistas presenciais ou remotas. **É estritamente vedada a gravação persistente de áudio** (o áudio é processado apenas em memória efêmera para geração do texto e descartado imediatamente, sem armazenamento de arquivo de áudio). Exige confirmação prévia de consentimento da parte entrevistada (sem reporte a advogados) e mantém a vedação à inserção literal automática nos laudos (Res. CFP nº 06/2019, art. 6º, § 5º). Em atendimento remoto, exibe lembrete de identificação (CRESS/CRP) e orientação de local reservado (Art. 6º Res. CFESS nº 1.114/2025).
   * **IA para Quesitos (R8):** Agrupa os quesitos do juiz, Ministério Público e partes e auxilia o técnico na verificação/resposta após a elaboração do laudo, sob revisão humana obrigatória e conformidade com a Res. CNJ nº 615/2025.
3. **Planejamento e Roteirização de Visitas (Etapa 3 - Preparação):**
   * **Sugestão de Rota (R12):** Analisa a carteira do técnico e sugere rota considerando urgência, data de audiência, data de distribuição e proximidade por bairro (apoio de planejamento configurável e não obrigatório).
4. **Pasta do Caso, Compartilhamento Autorizado, Laudos Oficiais e Juntada (Etapa 4):**
   * **Pasta do Caso, Registro Documental e Compartilhamento Autorizado (R15 e R19):** Centraliza o material técnico do processo com **acesso individual exclusivo por padrão** (e compartimento exclusivo do psicólogo para instrumentos de avaliação psicológica — Res. CFP nº 01/2009, art. 2º, VI). **Regra de Compartilhamento:** Outros técnicos (inclusive em atuação multiprofissional no mesmo processo) **somente poderão visualizar documentos mediante autorização expressa do profissional responsável** por sua elaboração ou inserção no sistema, com controle granular por documento, registro em log de auditoria e opção de revogação a qualquer momento.
   * **Editor de Laudos Oficiais com Cronologia Automática e Notas de Rodapé (R16):** Carrega as estruturas oficiais do **Laudo Social (SS)** e do **Laudo Psicológico / Relatório Psicológico / Relatório Multiprofissional (Psicologia — Res. CFP nº 06/2019)**, com pré-preenchimento automático da linha do tempo de procedimentos, **suporte nativo a notas de rodapé em todos os itens**, numeração fracionada (`1/N`), cláusula de validade temporal na Psicologia e validação supervisionada para estagiários (Res. CFP nº 05/2025).
   * **IA Auxiliar e Ditado por Voz (R16 e R17):** IA institucional privada (Res. CNJ nº 615/2025) para organização de rascunho e sugestão bibliográfica sob revisão humana obrigatória, somada ao ditado por voz facultativo no editor (via motor AIA, sem retenção de áudio).
   * **Envio ao eproc/SAJ com Confirmação e Assinatura Eletrônica (R18):** Após revisão integral, assinatura eletrônica qualificada (**ICP-Brasil / Lei nº 14.063/2020**) e clique explícito em **"Concluir e Enviar"**, o E-ASP protocola o laudo diretamente no **eproc / SAJ** e atualiza os controles internos.
   * **Guarda Eletrônica Segura e Autonomia sobre Anexos (R19):** Guarda inviolável com prazo mínimo de 5 anos (regra geral) e suporte a prazos ampliados para crianças/adolescentes (ECA/CC/CP), operando no piloto **sem expurgo automático** até validação final da tabela de temporalidade com as áreas técnicas e o NEASP. A anexação de documentos apresentados pelas partes é estritamente facultativa, respeitando a autonomia do técnico que opte por não reter documentos comprometedores e orientar a parte a juntá-los via Defensoria Pública ou advogado.

### 6.2. Módulo E-ASP Mobile (TJMS Mobile — Smartphones e Tablets)
1. **Sincronização Offline/Online Criptografada (R11):** Permite sincronizar processos antes de sair do Fórum e operar integralmente offline durante diligências domiciliares ou institucionais, enviando os registros para a *Pasta do Caso* no E-ASP Web ao reconectar.
2. **Fluxo Direto em Campo (100% Território):** Permite iniciar uma visita domiciliar diretamente no aplicativo sem exigir preenchimento prévio de entrevista no Fórum (atendendo tanto a diligências diretas quanto aos casos de execução/SEEU).
3. **Formulários Padrão de Visita Domiciliar e Institucional (R10 e R11):** Cabeçalho pré-carregado, Tabela do Grupo Familiar Residente, Caracterização da Moradia e Acessibilidade/Barreiras Arquitetônicas, Território, Rede de Apoio e Benefícios Sociais, módulos de Visita Institucional (Unidade Escolar, ILPI/Hospital e Rede de Serviços) e espaço de texto livre final.
4. **Escrita à Mão e Captura Facultativa de Documentos (R13):** Conversão automática de escrita manuscrita em tablet para texto digital e captura/digitalização facultativa de documentos diretamente para a *Pasta do Caso* (sem persistência na galeria pessoal do aparelho).

---

## 7. Diretrizes Éticas, Normativas e de Governança de IA (RNF-01 — NEASP/CGJ, CFESS, CFP e CNJ)

Em consonância com o **Levantamento Normativo do NEASP/CGJ (10/12/2026)**, a **Lei nº 8.662/1993**, as **Resoluções CFESS nº 273/1993, nº 1.098/2025 e nº 1.114/2025**, as **Resoluções CFP nº 010/2005, nº 01/2009 (alt. 05/2010), nº 08/2010, nº 06/2019, nº 31/2022, nº 09/2024 e nº 05/2025**, a **Cartilha de IA e o Manual Orientativo do CFP (2025)**, o **Relatório Final do GT/CNJ (2025)**, a **Resolução Conjunta CNJ/CNMP nº 13/2025**, as **Resoluções CNJ nº 615/2025 (compilada com nº 674/2026) e nº 667/2025**, a **LGPD (Lei nº 13.709/2018)** e o **ECA (Lei nº 8.069/1990)**:

1. **Transcrição Facultativa Sem Gravação Persistente (R5):** O E-ASP **nunca gravará nem armazenará arquivos de áudio persistentes** das entrevistas técnicas. A transcrição efêmera em tempo real (reutilizando a ferramenta interna da STI no **Projeto AIA**) é estritamente facultativa, exige informação prévia e consentimento livre e revogável da parte entrevistada (sem reporte a advogados; com consentimento legal/assentimento para crianças, adolescentes e interditos), veda a reprodução literal automática nos documentos psicológicos (Res. CFP nº 06/2019, art. 6º, § 5º) e será submetida a **RIPD (LGPD, art. 38)**.
2. **Vedação à Instalação de Câmeras nas Salas (R9):** Em observância ao Art. 9º da Resolução CFESS nº 1.114/2025 e ao Relatório GT/CNJ, é vedada como regra a instalação de câmeras nas salas de atendimento psicossocial.
3. **Travas de IA (R1, R8 e R16):** Uso exclusivamente auxiliar sob revisão humana integral e responsabilidade técnica exclusiva do signatário; hospedagem institucional fechada ou anonimização na origem conforme **Res. CNJ nº 615/2025** (art. 19, § 3º, IV e art. 20, parágrafo único), vedado o treinamento de modelos com dados sigilosos; alertas visuais sobre alucinações e vieses algorítmicos; proibição absoluta de avaliação/diagnóstico automatizado, reconhecimento facial, detecção de emoções ou **gestão algorítmica punitiva** (Res. CNJ nº 667/2025, art. 3º, II).
4. **Sigilo, Compartilhamento Autorizado e Guarda Documental (R15 e R19):** Inviolabilidade da *Pasta do Caso*; acesso de outros técnicos condicionado à **autorização expressa do técnico responsável** pelo documento; redistribuição administrativa pela Coordenadoria sem acesso ao conteúdo técnico e sem reaproveitamento de procedimentos em afastamentos; guarda segura diferenciada (mínimo 5 anos regra geral; prazos ampliados para crianças/adolescentes conforme ECA/CC/CP, mantida sem expurgo automático durante o piloto); lacração eletrônica em desligamentos definitivos; e autonomia técnica quanto à recusa de retenção de documentos comprometedores das partes.

---

## 8. Padrões de Trabalho, Instrumentais do Piloto, Laudos e Mensagens Oficiais

### 8.1. Áreas de Atuação (Piloto vs. Expansão)
* **Escopo do Piloto (Varas de Família de Campo Grande):**
  * Guarda e Regulamentação de Visitas / Convivência Familiar;
  * Interdição, Curatela e Substituição / Remoção / Revisão de Curatela;
  * Reconhecimento de Filiação Socioafetiva e Multiparentalidade;
  * Alimentos, Revisão de Alimentos, Exoneração de Alimentos e Alimentos Gravídicos;
  * Alienação Parental *(utilizando a base de Guarda/Convivência)*;
  * *Teste opcional de fluxo 100% territorial (App Mobile):* Visita Domiciliar em processos de Execução (entrada manual no piloto).
* **Escopo da Expansão Pós-Piloto:** Habilitação e Acompanhamento de Adoção, Destituição do Poder Familiar, Violência Doméstica, Infância e Juventude (Medida de Proteção e Ato Infracional), Criminal e integração automática com o **SEEU**.

### 8.2. Campos de Pré-Preenchimento Automático nos Roteiros e Laudos (R7)
* **Serviço Social:** Número do Processo / Autos nº; Classe/Ação; Vara e Comarca; Setor de origem; Magistrado(a); Nome completo das partes (Requerentes e Requeridos); Nome completo e data de nascimento da criança, adolescente ou interditando; Endereços e telefones das partes; Data e Local da entrevista; Nome do(a) Assistente Social e **CRESS**; Nome do entrevistado e qualificação/vínculo.
* **Psicologia:** Todos os campos do Serviço Social acrescidos de **Solicitante / Requisitante**, **Finalidade** (editável), **Relatora / Relator** (Nome e **CRP**), **Estagiária(o) de Psicologia** (opcional, com validação supervisionada) e **Assunto** pré-montado para o Laudo.

### 8.3. Regras de Usabilidade do Motor de Formulários (R6)
1. **Ordenação flexível** (navegação e reordenação livre de blocos e perguntas durante a entrevista);
2. **Sem obrigatoriedade bloqueante** nas questões temáticas;
3. **Suporte a formulários híbridos** (marcação rápida `☐` + texto livre com expansão ilimitada, como em *Interdição/Curatela*) e formulários narrativos (texto livre ilimitado nos demais);
4. **Múltiplas instâncias de entrevista por processo** (por perfil de entrevistado) e **blocos/anexos condicionais expansíveis**;
5. **Bloco final obrigatório de texto livre** para Observações Técnicas em todo formulário.

---

### 8.4. Instrumentais de Entrevista do Piloto — Serviço Social

#### 8.4.1. Ações de Guarda e Regulamentação da Convivência Familiar *(Completo — 17 Blocos)*
* **Blocos:** Bloco 1 (Identificação Processual); Bloco 2 (Identificação e Contexto Atual do Entrevistado — 12 itens); Bloco 3 (Saúde, Uso de Álcool e Outras Substâncias — 7 itens); Bloco 4 (História de Vida e Trajetória Familiar); Bloco 5 (Histórico do Relacionamento Objeto da Ação — 5 itens); Bloco 6 (Pós-Separação — 8 itens); Bloco 7 (Violência, Proteção e Garantia de Direitos — 7 itens); Bloco 8 (Criança ou Adolescente: Rotina, Desenvolvimento e Necessidades — 16 itens); Bloco 9 (Exercício da Guarda, Convivência e Corresponsabilidade Parental — 9 itens); Bloco 10 (Exercício da Parentalidade — 7 itens); Bloco 11 (Posicionamento e Expectativas — 8 itens); Bloco 12 *(Modular)* — Guarda Exercida ou Pretendida por Terceiros (com submódulo próprio para Genitores); Bloco 13 *(Modular)* — Pretendente à Guarda de Criança/Adolescente em Acolhimento Institucional; Bloco 14 *(Modular)* — Escuta de Crianças e Adolescentes (com submódulo para Adolescentes e submódulo condicional de Não Desejo de Convivência); Bloco 15 *(Modular)* — Escuta de Crianças na Primeira Infância (com submódulo de Resistência à Convivência e espaços livres para outras crianças/rede); Bloco 16 *(Web/Mobile)* — Registro de Visita Institucional à Unidade Escolar; Bloco 17 — Observações Técnicas do(a) Assistente Social. *(Detalhamento integral preservado na especificação de campos do repositório do projeto).*

#### 8.4.2. Processos de Interdição, Curatela e Substituição de Curatela *(Completo — 17 Blocos + Bloco Complementar Condicional; Híbrido `☐` + Texto Livre)*
* **Blocos:** Bloco 1 (Identificação Processual e Caracterização da Demanda); Bloco 2 (Identificação do Requerente/Pretendente); Bloco 3 (Composição Familiar, Rede de Apoio e Possíveis Curadores); Bloco 4 (História de Vida, Trajetória Familiar, Social e Laboral); Bloco 5 (Condições de Saúde, Tratamentos e Necessidades de Apoio); Bloco 6 (Funcionalidade, Autonomia e Necessidades de Apoio); Bloco 7 (Organização dos Cuidados, Convivência Familiar e Participação Social); Bloco 8 (Situação Socioeconômica, Benefícios e Proteção Social); Bloco 9 (Administração Financeira e Patrimonial); Bloco 10 (Avaliação das Condições para o Exercício da Curatela); **Bloco Complementar Condicional** (Substituição, Remoção ou Alteração de Curador — Curador Atual, Motivo, Exercício Atual, Prestação de Contas e Transição); Bloco 11 (Entrevista com a Pessoa Interditada/Interditanda, incluindo concordância com substituição); Bloco 12 *(Web/Mobile)* — Visita Domiciliar, Acessibilidade/Barreiras Arquitetônicas e Análise Territorial; Bloco 13 *(Web/Mobile)* — Visitas e Contatos Institucionais Complementares; Bloco 14 *(Condicional — Web/Mobile)* — Residente em ILPI, Instituição de Acolhimento ou Hospital; Bloco 15 (Situações de Violação de Direitos e Medidas de Proteção); Bloco 16 (Procedimentos Técnico-Operativos Realizados); Bloco 17 (Observações Técnicas do Serviço Social).

#### 8.4.3. Ações de Reconhecimento de Filiação Socioafetiva e Multiparentalidade *(Completo — 3 Roteiros Integrados)*
* **Sub-roteiros:** (A) **Roteiro Principal — Requerente / Núcleo Socioafetivo** (Blocos 1 a 15: Identificação, Pessoas Envolvidas, Composição Familiar, Histórico, Constituição do Vínculo, Posse do Estado de Filho, Funções Parentais, Filiação Biológica, Multiparentalidade, Identidade/Significados, Repercussões, Rede de Apoio, Escuta da Criança/Adolescente, Visita Domiciliar, Manifestações Finais + Observações Técnicas); (B) **Entrevista com o Genitor ou Genitora Biológica Residente** (Cabeçalho + 7 seções, com marcação `Favorável / Contrário / Parcialmente favorável`); (C) **Entrevista com o Genitor ou Genitora Não Residente** (Cabeçalho + Blocos 1 a 8 + Nota Técnica).

#### 8.4.4. Ações de Alimentos, Revisão de Alimentos, Exoneração de Alimentos e Alimentos Gravídicos *(Versão Completa Incorporada na v0.4 — substitui arquivo .odt anterior)*

* **Padrão de Campos:** Todos os blocos e anexos possuem campos estruturados de identificação e **(Espaço para registro livre)** com expansão ilimitada, organizados de forma modular conforme o objeto da ação e o perfil do entrevistado:

| Módulo / Bloco | Título | Itens / Questões Contempladas |
| :------------- | :----- | :---------------------------- |
| **Cabeçalho** | **Identificação Processual** | Processo nº; Comarca; Vara; Data da entrevista; Entrevistado(a); Qualificação no processo; Assistente Social (pré-preenchido conforme R7). |
| **Bloco 1** | **Identificação do Entrevistado** | Nome completo; Data de nascimento; Idade; Estado civil/situação conjugal; Escolaridade; Profissão/Ocupação; Local de Trabalho e Expediente; Renda mensal declarada; Endereço; Telefone(s). |
| **Bloco 2** | **Composição Familiar e Condições de Moradia** | 1. Membros do núcleo familiar residentes no domicílio;<br>2. Outras pessoas que dependem financeiramente do entrevistado;<br>3. Pessoas que contribuem para a manutenção financeira do domicílio;<br>4. Condições gerais de moradia. |
| **Bloco 3** | **Histórico da Relação Familiar** | 1. Histórico da relação entre as partes;<br>2. Como ocorreu a separação ou reorganização da dinâmica familiar;<br>3. Organização dos cuidados e despesas da criança/adolescente/beneficiário antes do ajuizamento;<br>4. Conflitos familiares relevantes relacionados à demanda. |
| **Bloco 4** | **Necessidades da Criança, Adolescente ou Beneficiário** | 1. Principais necessidades atualmente apresentadas;<br>2. Necessidades específicas (saúde, educação, deficiência, tratamentos contínuos ou cuidados especiais);<br>3. Despesas permanentes ou extraordinárias que impactem significativamente a organização familiar. |
| **Bloco 5** | **Exercício das Responsabilidades Parentais** | 1. Participação na vida da criança ou adolescente;<br>2. Responsabilidades que entende serem de sua atribuição;<br>3. Condições na residência durante convivência (vestuário, alimentação adequada, brinquedos e espaços para brincar, descansar e dormir);<br>4. Avaliação da participação do outro genitor ou responsável nos cuidados e responsabilidades parentais. |
| **Bloco 6** | **Situação Socioeconômica** | 1. Fontes de renda do núcleo familiar;<br>2. Situações de desemprego, informalidade ou instabilidade laboral;<br>3. Benefícios previdenciários, assistenciais ou programas de transferência de renda;<br>4. Principais despesas ordinárias do grupo familiar;<br>5. Alteração significativa da situação econômica ou familiar nos últimos anos. |
| **Anexo A** *(Modular)* | **Entrevista com o Genitor ou Responsável com quem a Criança Reside** | Rotina e cuidadores cotidianos; quem acompanha consultas/escola/atividades; responsável em enfermidades; interferência na rotina profissional/educacional/pessoal; redução/interrupção de trabalho ou recusa de oportunidades laborais em razão dos cuidados; despesas suportadas diretamente; participação não financeira do outro genitor; responsabilidades exclusivas; avaliação da divisão parental; **Rede de Apoio e Proteção Social** (rede familiar/comunitária/institucional, uso de políticas públicas, vulnerabilidades sociais) + Observações Técnicas. |
| **Anexo B** *(Modular)* | **Entrevista com o Genitor Responsável pelo Pagamento dos Alimentos** | Identificação completa (Nome, Idade, Escolaridade, Profissão, Local/Expediente, Renda, Endereço, Telefone, Situação Habitacional, Situação Familiar); participação atual na vida da criança; acompanhamento de saúde/educação/rotina; outras contribuições materiais ou de cuidado além da pensão; participação em consultas/reuniões/eventos; avaliação da divisão parental; alterações familiares/profissionais/patrimoniais/saúde desde a fixação que impactam capacidade contributiva e repercussões para si e para o outro genitor + Observações Técnicas. |
| **Anexo C** *(Condicional)* | **Questões Específicas para Revisão de Alimentos** | Motivação do pedido de revisão; alterações desde a fixação; impacto na situação financeira/familiar ou necessidades do alimentando; reflexos na dinâmica familiar + Observações Técnicas. |
| **Anexo D** *(Condicional)* | **Questões Específicas para Exoneração de Alimentos** | Fundamento do pedido de exoneração; se o beneficiário exerce atividade remunerada; se possui meios próprios de subsistência; se ainda existe dependência econômica; elementos justificadores + Observações Técnicas. |
| **Anexo E** *(Condicional)* | **Entrevista com o Alimentando Maior de Idade** | • *Identificação:* Nome, Idade, DN, Estado civil, Endereço, Telefone.<br>• *Situação Educacional:* Se estuda, curso, instituição, modalidade (presencial/semipresencial/EAD), previsão de conclusão, interferência das exigências acadêmicas no trabalho, bolsas/auxílios/financiamento.<br>• *Situação Profissional e Financeira:* Atividade remunerada atual (ocupação, carga horária, renda) ou anterior, fatores caso não trabalhe, fonte própria de renda, auxílio de terceiros, principais despesas mensais.<br>• *Condições de Vida e Dependência Econômica:* Com quem reside, custeio das despesas, autoavaliação de independência/dependência econômica e justificativa.<br>• *Relação Familiar, Projeto de Vida e Observações Técnicas:* Relação e contato com o alimentante, outros apoios, avaliação da participação parental, objetivos acadêmicos/profissionais, previsão de autonomia financeira e fatores facilitadores/dificultadores + Observações Técnicas. |
| **Anexo F** *(Condicional)* | **Alimentos Gravídicos** | Identificação completa da gestante (Nome, Idade, Escolaridade, Profissão, Local/Expediente, Renda, Endereço, Telefone, Situação Habitacional, Situação Familiar); Nome do suposto genitor e histórico da relação; acompanhamento pré-natal (SUS, convênio ou particular); consultas e exames particulares (frequência e custos); gestação de risco e cuidados/tratamentos/medicamentos necessários; afastamento laboral ou redução de renda; despesas suportadas atualmente; contribuição do suposto genitor; rede familiar/institucional de apoio + Observações Técnicas. |
| **Bloco Final** | **Observações Técnicas do Assistente Social** | Campo de texto livre de expansão ilimitada para síntese técnica, análise da dinâmica familiar, documentos apresentados e informações complementares. |

---

### 8.5. Roteiros de Entrevista e Registro Documental do Piloto — Psicologia
* **Roteiro Padrão de Entrevista Psicológica (Família / Guarda e Convivência):**
  * **Adultos:** Abertura; I. Identificação (pessoal, companheiro(a), filhos); II. Histórico Familiar (família de origem); III. História Pessoal e Familiar (hábitos, conjugalidade, separação, rede, segunda união, visitas/alimentos, expectativas); IV. Filhos (gestação, desenvolvimento, regras/limites, saúde, rotina, parentalidade); V. Visitas; Bloco final de texto livre.
  * **Criança e/ou Adolescente:** Abertura (com explicação sobre anotações e direito ao sigilo); I. Identificação; II. História Pessoal (escola, cuidados, higiene, alimentação, sono, saúde, lazer, castigos, violência, medos); III. História Familiar; IV. Visitas e desejos/fantasias; Bloco final de texto livre.
* **Estrutura Mínima do Registro Documental na Pasta do Caso (Res. CFP nº 01/2009):** Identificação; Avaliação de demanda e objetivos; Evolução e procedimentos (síntese técnica — não transcrição literal); Encaminhamento/encerramento; e compartimento exclusivo para instrumentos de avaliação psicológica.

### 8.6. Formulário Padrão de Visita — Aplicativo Mobile (R10 e R11)
Estrutura consolidada para a primeira versão do piloto no **TJMS Mobile**: Cabeçalho pré-carregado; Tabela do Grupo Familiar Residente; Caracterização da Moradia e Acessibilidade/Barreiras Arquitetônicas; Território (estrutura do bairro, saúde, transporte, rede socioassistencial e equipamentos); Rede de Apoio e Benefícios Sociais; módulos de Visita Institucional (Unidade Escolar, ILPI/Hospital e Outros Serviços da Rede); suporte ao futuro instrumental de VD em Execução (fluxo 100% territorial); e espaço final de texto livre com escrita manuscrita em tablet e captura facultativa de fotos (R13).

### 8.7. Estruturas Oficiais de Laudos (R16 e R18)
* **Laudo Social (Serviço Social):** Cabeçalho TJMS + `LAUDO SOCIAL` + `I – IDENTIFICAÇÃO`, `II – OBJETO DO ESTUDO SOCIAL`, `III – PROCEDIMENTOS`, `IV – SÍNTESE SOCIAL`, `V – PARECER SOCIAL` + Fechamento (Local, data, Nome, Assistente Social, CRESS). Suporte obrigatório a **notas de rodapé em todos os itens** e seção opcional de Referências Bibliográficas.
* **Laudo Psicológico (Psicologia — Res. CFP nº 06/2019):** Cabeçalho TJMS + `LAUDO PSICOLÓGICO` + `1 – IDENTIFICAÇÃO` (Relatora/CRP, Requisitante, Finalidade, Estagiária opcional, Assunto), `2 – DESCRIÇÃO DA DEMANDA`, `3 – PROCEDIMENTOS` (**linha do tempo pré-preenchida automaticamente** a partir dos registros do E-ASP), `4 – ANÁLISE` (com subtópicos livres), `5 – CONCLUSÃO` (com cláusula obrigatória de validade temporal / natureza dinâmica e não definitiva do fenômeno psicológico) + Referências Bibliográficas (preferencialmente em nota de rodapé) + Numeração fracionada (`1/N`) + Assinatura eletrônica qualificada (ICP-Brasil).

### 8.8. Textos-Padrão Oficiais de Confirmação de Agendamento via WhatsApp Institucional (R4)
Incorporados a partir dos arquivos oficiais enviados pela Coordenadoria Psicossocial Forense (`SS Confirmação de Entrevista.docx` e `Confirmação de entrevista social e psicológica_2.docx`), com variáveis dinâmicas pré-preenchidas automaticamente pelo E-ASP:

#### 8.8.1. Modelo 1 — Confirmação de Agendamento de Entrevista Social (Individual)

~~~text
COMARCA DE CAMPO GRANDE — DEPARTAMENTO DE ADMINISTRAÇÃO
COORDENADORIA PSICOSSOCIAL FORENSE

Campo Grande-MS, [DATA_ENVIO].
Ao(À) Sr.(a): [NOME_PARTE]
Assunto: Confirmação de Agendamento de Entrevista Social

Prezado(a) Senhor(a),

O Núcleo Psicossocial da Comarca de Campo Grande-MS informa que sua entrevista social com a(o) Assistente Social [NOME_TECNICO] está agendada conforme as informações abaixo:

• Data: [DATA_ENTREVISTA]
• Horário: [HORARIO_ENTREVISTA]
• Local: Fórum da Comarca de Campo Grande-MS
• Processo nº: [NUMERO_PROCESSO]

A entrevista será realizada em cumprimento à determinação judicial para elaboração de estudo social referente ao processo mencionado.

ORIENTAÇÕES IMPORTANTES:
1. Acompanhamento de crianças: Caso a criança de até 12 anos também esteja agendada para atendimento, o pai, a mãe ou o responsável deverá trazer outro adulto para acompanhá-la na área de espera enquanto participa de sua própria entrevista.
2. Acesso ao Fórum:
• Período da manhã: entrada exclusivamente pela Rua Barão do Rio Branco, nº 2605, Centro.
• Período da tarde: entrada pela Rua Barão do Rio Branco, nº 2605, ou pela Rua da Paz, nº 14.

Solicitamos, por gentileza, que confirme o recebimento desta comunicação e sua presença na entrevista agendada.

Atenciosamente,
Núcleo Psicossocial — Comarca de Campo Grande-MS
~~~

#### 8.8.2. Modelo 2 — Confirmação de Agendamento de Entrevista Conjunta (Social e Psicológica)

~~~text
COMARCA DE CAMPO GRANDE — DEPARTAMENTO DE ADMINISTRAÇÃO
COORDENADORIA PSICOSSOCIAL FORENSE

Campo Grande-MS, [DATA_ENVIO].
Ao(À) Sr.(a): [NOME_PARTE]
Assunto: Confirmação de Agendamento de Entrevista Social e Psicológica

Prezado(a) Senhor(a),

O Núcleo Psicossocial da Comarca de Campo Grande-MS informa que sua entrevista social e psicológica está agendada conforme as informações abaixo:

• Data: [DATA_ENTREVISTA]
• Horário: [HORARIO_ENTREVISTA]
• Local: Fórum da Comarca de Campo Grande-MS
• Processo nº: [NUMERO_PROCESSO]
• Criança/Adolescente: [NOME_CRIANCA_ADOLESCENTE]

Profissional(is) responsável(is) pelo atendimento:
( [X] ) Assistente Social: [NOME_ASSISTENTE_SOCIAL]
( [X] ) Psicólogo(a): [NOME_PSICOLOGO]

A entrevista será realizada em cumprimento à determinação judicial para elaboração de estudo psicossocial referente ao processo mencionado.

ORIENTAÇÕES IMPORTANTES:
1. Acompanhamento de crianças: Caso a criança de até 12 anos também esteja agendada para atendimento, o pai, a mãe ou o responsável deverá trazer outro adulto para acompanhá-la na área de espera enquanto participa de sua própria entrevista.
2. Acesso ao Fórum:
• Período da manhã: entrada exclusivamente pela Rua Barão do Rio Branco, nº 2605, Centro.
• Período da tarde: entrada pela Rua Barão do Rio Branco, nº 2605, ou pela Rua da Paz, nº 14.

Solicitamos, por gentileza, que confirme o recebimento desta comunicação e sua presença na entrevista agendada.

Atenciosamente,
Núcleo Psicossocial — Comarca de Campo Grande-MS
~~~

* **Nota de Parametrização:** O E-ASP deverá preencher dinamicamente o Assunto e a finalidade ("estudo social", "estudo psicológico" ou "estudo psicossocial") conforme os profissionais selecionados no agendamento (`Assistente Social` e/ou `Psicólogo(a)`), exibindo o campo `Criança/Adolescente` sempre que houver menor vinculado ao processo.

---

## 9. Catálogo de Requisitos (Versão 0.4 — Piloto Varas de Família)

### Etapa 1: Recebimento, Distribuição e Análise do Processo

| Nº | Requisito | Tipo | Módulo / Escopo | Descrição Detalhada | Responsável |
| :-- | :-------- | :--- | :-------------- | :------------------ | :---------- |
| **R1** | **Capacitação no Copilot** | Já existe no TJMS | Institucional / IA | Uso facultativo do Copilot institucional para resumo de autos (até 1.400 páginas), determinações e relatórios anteriores, sob sigilo e normas CNJ/CFP/CFESS. | **LabJus / EJUD**. |
| **R2** | **Lista automática dos outros processos da parte** | Integração | E-ASP Web (ADJUS) | Consulta automática pelo CPF da parte na base do TJMS (eproc/SAJ) exibindo todos os processos correlatos da família no Estado. | **STI**. |
| **R3** | **Telefone e endereço atualizados das partes** | Integração | E-ASP Web (ADJUS) | Busca automática dos telefones e endereços mais recentes cadastrados em outros processos na base do TJMS. | **STI**. |

### Etapa 2: Dentro do Fórum (Agendamento e Entrevista)

| Nº | Requisito | Tipo | Módulo / Escopo | Descrição Detalhada | Responsável |
| :-- | :-------- | :--- | :-------------- | :------------------ | :---------- |
| **R4** | **Confirmação automática do agendamento via WhatsApp institucional** | A desenvolver | E-ASP Web / Integração | Envia automaticamente a confirmação **exclusivamente para a parte via WhatsApp institucional** (sem advogados) utilizando os textos-padrão oficiais (Seção 8.8 — modelos individual e conjunto AS + Psicologia, com campo de Criança/Adolescente e seleção dos profissionais responsáveis), registra a cronologia no estudo e junta certidão de confirmação/ausência nos autos. | **STI** (após priorização). |
| **R5** | **Transcrição facultativa em tempo real sem gravação persistente (Motor AIA)** | Reuso TI / Norma ética | E-ASP Web / Teams | Disponibiliza **transcrição facultativa** (presencial ou Teams) reutilizando a **ferramenta de transcrição do Projeto Atermação Inteligente (AIA)** desenvolvida pelo time de IA da STI. **Proibida a gravação persistente de áudio** (processamento apenas efêmero em memória com descarte imediato). Exige confirmação de consentimento prévio da parte (sem advogados), veda reprodução literal automática nos laudos (Res. CFP nº 06/2019, art. 6º, § 5º) e exibe lembretes de atendimento digital (Art. 6º Res. CFESS nº 1.114/2025). | **STI (Time de IA / AIA)** + validação **NEASP/DPO (RIPD)**. |
| **R6** | **Roteiros padrão de entrevista modulares, híbridos e flexíveis** | Padrão dos técnicos + Motor Web | Negócio + E-ASP Web | Roteiros distintos para Psicologia e Serviço Social, com ordenação flexível, sem obrigatoriedade bloqueante, campos híbridos (`☐` + texto livre ilimitado), múltiplos entrevistados por processo e bloco final de texto livre. **Piloto Varas de Família 100% coberto:** Guarda SS (17 blocos), Interdição/Curatela e Substituição SS (17+1 blocos), Filiação Socioafetiva/Multiparentalidade SS (3 roteiros), Alimentos/Revisão/Exoneração/Gravídicos SS (Blocos 1–6 + Anexos A–F) e Entrevista Psicologia (Adultos e Crianças/Adolescentes). | **STI** (motor) + **Técnicos** (validação no protótipo). |
| **R7** | **Preenchimento automático dos dados do cabeçalho** | Integração | E-ASP Web (ADJUS) | Pré-carrega automaticamente os dados do eproc/SAJ no cabeçalho de roteiros e laudos diferenciando **Serviço Social** e **Psicologia** (Seção 8.2). | **STI**. |
| **R8** | **IA auxiliar para os quesitos** | A desenvolver | E-ASP Web / IA + Foro | Agrupa quesitos do juiz, MP e partes e auxilia na revisão/resposta ao final do estudo, sob revisão humana obrigatória e Res. CNJ nº 615/2025. | **STI** + **Direção do Foro**. |
| **R9** | **Acústica, adequação física e vedação a câmeras nas salas** | Não tecnológica | Infraestrutura Fórum | Isolamento acústico/visual, acessibilidade e ergonomia das salas, observando a vedação à instalação de câmeras (Art. 9º Res. CFESS nº 1.114/2025). | **Direção do Foro**. |

### Etapa 3: Na Rua (Visitas Domiciliares e Institucionais)

| Nº | Requisito | Tipo | Módulo / Escopo | Descrição Detalhada | Responsável |
| :-- | :-------- | :--- | :-------------- | :------------------ | :---------- |
| **R10** | **Formulários de visita padrão (Domiciliar e Institucional)** | Padrão dos técnicos | Negócio + E-ASP Mobile | Formulários de campo distintos para SS e Psicologia (Grupo Familiar, Moradia/Acessibilidade, Território, Rede de Apoio, Benefícios, Escola, ILPI/Hospital e suporte ao fluxo 100% territorial de Execução). | **STI** (protótipo) + **Técnicos**. |
| **R11** | **Aplicativo de visita no celular ou tablet** | A desenvolver | E-ASP Mobile (App) | Módulo no **TJMS Mobile** com operação **online/offline criptografada**, abertura direta em campo (fluxo 100% territorial) e sincronização com a Pasta do Caso e cronologia. | **STI** (base *e-Mandados* / *Promuse*). |
| **R12** | **Roteirização das visitas** | A desenvolver | E-ASP Web / Mobile | Sugestão de rota por urgência, data de audiência, distribuição e proximidade por bairro (apoio configurável e não obrigatório). | **STI**. |
| **R13** | **Anotação à mão e foto facultativa de documentos** | A desenvolver | E-ASP Mobile (App) | Escrita à mão em tablet convertida em texto digital e captura/anexação facultativa de fotos diretamente na *Pasta do Caso* (sem exposição na galeria pessoal). | **STI**. |
| **R14** | **Acesso às escolas autorizado no despacho** | Não tecnológica | Fluxo Judicial / Foro | Despacho judicial que determina o estudo já autorizando acesso às instituições de ensino. | **Direção do Foro**. |

### Etapa 4: Relatório (Laudo Oficial, Substituição do SICOP e Guarda)

| Nº | Requisito | Tipo | Módulo / Escopo | Descrição Detalhada | Responsável |
| :-- | :-------- | :--- | :-------------- | :------------------ | :---------- |
| **R15** | **Pasta do Caso, Registro Documental e Compartilhamento Autorizado** | A desenvolver | E-ASP Web (ADJUS) | Repositório digital sigiloso por caso (com compartimento exclusivo de avaliação psicológica e validação para estagiários). **Acesso individual exclusivo por padrão:** outros técnicos só visualizam documentos mediante **autorização expressa do técnico responsável** (com log de auditoria e revogação). | **STI**. |
| **R16** | **Editor de Laudos Oficiais, Cronologia Automática e IA Auxiliar** | A desenvolver | E-ASP Web / IA | Modelos oficiais de *Laudo Social* e *Laudo Psicológico* (Res. CFP nº 06/2019), cronologia automática de procedimentos, **notas de rodapé em todos os itens**, numeração fracionada (`1/N`), cláusula de validade temporal na Psicologia e IA auxiliar institucional (Res. CNJ nº 615/2025) sob revisão humana integral. | **STI**. |
| **R17** | **Ditado do laudo por voz** | A desenvolver | E-ASP Web (ADJUS) | Ditado facultativo no editor utilizando o motor de transcrição do **Projeto AIA** (sem gravação persistente de áudio). | **STI**. |
| **R18** | **Envio ao eproc/SAJ com confirmação, assinatura eletrônica e substituição do SICOP** | Integração | E-ASP Web / Integração | Juntada automática no eproc/SAJ **exclusivamente** após revisão integral, assinatura eletrônica qualificada (**ICP-Brasil / Lei nº 14.063/2020**) e clique em **"Concluir e Enviar"**. **Substitui integralmente o SICOP.** | **STI**. |
| **R19** | **Guarda segura, acesso individual e redistribuição em afastamentos** | Norma ética / Sistema | E-ASP Web (Segurança) | Guarda eletrônica inviolável (mínimo 5 anos regra geral; suporte a prazos ampliados para crianças/adolescentes conforme ECA/CC/CP; operando no piloto **sem expurgo automático** até fechamento final da tabela de temporalidade). Redistribuição pela Coordenadoria sem acesso ao conteúdo técnico e **sem reaproveitamento de procedimentos** em afastamentos; lacração eletrônica em desligamentos definitivos; anexação de documentos das partes estritamente facultativa. | **STI / NEASP / Coordenação / Foro**. |

---

## 10. Premissas, Requisitos Não Funcionais (RNF) e Indicadores

### 10.1. Premissas Consolidadas do Piloto
1. O piloto ocorrerá nas **Varas de Família da Comarca de Campo Grande**, utilizando os instrumentais e laudos já validados na pasta do projeto.
2. O **E-ASP substituirá integralmente o SICOP**.
3. A transcrição de entrevistas (R5) e o ditado de laudos (R17) reutilizarão a **ferramenta de transcrição do Projeto Atermação Inteligente (AIA)** desenvolvida pela STI, **sem qualquer gravação persistente de áudio**.
4. O compartilhamento de documentos entre técnicos na *Pasta do Caso* exige **autorização expressa do técnico responsável**.
5. A comunicação de agendamento ocorre **exclusivamente com as partes via WhatsApp institucional** (sem advogados), utilizando os modelos oficiais (individual e conjunto).

### 10.2. Requisitos Não Funcionais (RNF)
* **RNF-01 — Conformidade Ética e Normativa Integral:** Atendimento pleno às normas do CFESS, CFP, CNJ (Res. nº 615/2025 e nº 667/2025), LGPD e ECA.
* **RNF-02 — Sigilo, Governança de IA e RIPD:** Ambiente institucional fechado para IA (ou anonimização na origem), proibição de treinamento com dados sigilosos e elaboração prévia de RIPD (LGPD, art. 38).
* **RNF-03 — Autonomia Técnica, Isolamento de Acesso e Vedação à Gestão Algorítmica Punitiva:** Acesso individual por padrão, compartilhamento apenas mediante autorização explícita do autor, sem reaproveitamento em afastamentos e vedação a metas quantitativas punitivas (Res. CNJ nº 667/2025, art. 3º, II).
* **RNF-04 — Transcrição Efêmera (Zero Áudio Persistente) e Guarda Segura:** Proibição técnica de persistência de arquivos de áudio; guarda eletrônica inviolável sem expurgo automático durante o piloto e suporte futuro à temporalidade diferenciada (5 anos / ECA) e lacração eletrônica.
* **RNF-05 — Duplo Padrão Profissional e Rigor Documental:** Modelos separados (SS e Psicologia), formulários híbridos/flexíveis, notas de rodapé em todos os itens de laudos, numeração fracionada e assinatura eletrônica ICP-Brasil.
* **RNF-06 — Operação Offline Segura e Ergonomia em Tablets:** Funcionamento offline criptografado no TJMS Mobile, escrita manuscrita e fotos isoladas da galeria pessoal.
* **RNF-07 — Acessibilidade Digital e Tecnologias Assistivas:** Conformidade com o Art. 4º, III da Res. CFESS nº 1.114/2025 e LBI (Lei nº 13.146/2015).

### 10.3. Indicadores de Evidência do Piloto
Para avaliação da efetividade tecnológica do piloto (vedado uso como meta punitiva individual): (1) Tempo médio de elaboração de um estudo técnico; (2) Volume agregado de estudos concluídos; (3) Redução de estudos refeitos por ausência da parte; (4) Percepção de sobrecarga e satisfação dos técnicos.