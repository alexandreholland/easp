# DESIGN.md — Especificação Visual e Técnica do E-ASP (TJMS)

> **Fonte de Verdade Visual:** Projeto Google Stitch **"E-ASP"** (`projects/11971873876514953510`, última atualização `2026-12-17T20:38:31Z`, Design System `assets/canvas_node_node_7118605105364067301` + 9 telas completas: 7 Web Desktop + 2 Tablet/Mobile).
> **Fonte de Verdade Negocial:** `docs/requisitos.md` (Versão `0.4` — Demanda `DTIC-1331` — Piloto nas Varas de Família da Comarca de Campo Grande/MS, Módulo **ADJUS Web** + **TJMS Mobile**).

---

## 1. Visão Geral, Direção Visual e Assets Institucionais

### 1.1. Filosofia de Interface
O **E-ASP (Sistema Eletrônico de Assistência Social e Psicologia)** adota estética **Corporate / Modern Institucional**, projetada para jornadas prolongadas de leitura de autos extensos, escuta qualificada, visitas em campo e redação técnica de laudos oficiais:
- **Conforto cognitivo e contraste WCAG AA:** Fundo em cinza gelo suave (`#F4F6F9`), cartões brancos nítidos (`#FFFFFF`) delimitados por bordas sutis de `1px` (`#E2E8F0`) e texto primário em ardósia escura (`#0F172A`).
- **Sobriedade sem ruído decorativo:** Ausência total de *glassmorphism*, gradientes decorativos ou animações contínuas. A profundidade é construída por contraste tonal de superfícies, bordas finas e sombras leves (`shadow-sm` / `shadow-md` / `shadow-2xl` apenas em folhas A4 e drawers).
- **Transparência ética visível na UI:** Banners e badges explícitos comunicam sigilo profissional (Res. CFESS nº 1.098/2025, CEPP), ausência de gravação persistente de áudio (Motor AIA/STI), governança de IA institucional (Res. CNJ nº 615/2025) e vedação ao envio automático de registros de campo ao processo judicial.
- **Idioma e tom de voz:** `pt-BR`, institucional, claro, respeitoso e humanizado, com verbos de desfecho explícitos nos CTAs.

### 1.2. Mapeamento dos Assets Oficiais (Ajustes Visuais Recentes no Stitch)
Os três arquivos oficiais presentes em `assets/` foram incorporados diretamente nas telas do Stitch com regras precisas de aplicação:

| Asset no Workspace | Origem no Stitch | Onde é Aplicado | Especificação de Container e Dimensões |
| :--- | :--- | :--- | :--- |
| `assets/Logo E-ASP.jpeg` | `logo-e-asp-562256.jpg` | **Topo da Sidebar Web** (Telas 1, 2, 3, 4 e 6) e **Cabeçalho Tablet** (Tela 8) | **Web:** Dentro de cartão branco `bg-surface-container-lowest rounded px-gutter-md py-gutter-sm flex items-center justify-center shadow-sm`, imagem `h-14 w-auto object-contain`.<br>**Tablet (Tela 8):** Dentro de badge branco `flex items-center gap-2 bg-surface-container-lowest px-2.5 py-1 rounded shadow-sm`, imagem `h-8 w-auto object-contain` + texto `"Campo"` (`font-headline text-label-md text-primary`). |
| `assets/logo-rodape-tjms.svg` | `logo-rodape-tjms-af99f7.svg` | **Rodapé da Sidebar Web** (Telas 1, 2, 3, 4 e 6) e **Cabeçalho Tablet** (Tela 8) | Versão clara/monocromática para fundos escuros (`#10325B`).<br>**Web:** Abaixo de `border-t border-on-primary/15 pt-gutter-sm`, imagem `h-10 w-auto object-contain`.<br>**Tablet (Tela 8):** À esquerda do cabeçalho `#10325B`, imagem `h-8 w-auto object-contain`. |
| `assets/logotjms.svg` | `logotjms-328b0a.svg` | **Folha A4 do Editor de Laudo Oficial** (Tela 7) | Versão institucional para fundo branco. No topo esquerdo do cabeçalho da folha A4 (`flex items-center justify-between border-b-2 border-primary pb-gutter-md`), imagem `h-12 w-auto object-contain`. |

> **Nota sobre telas de foco imersivo:** As Telas **5** (Entrevista Modular), **7** (Editor de Laudo) e **9** (Formulário de Visita em Campo) removem propositalmente a sidebar/cabeçalho institucional completo para ampliar a área útil de trabalho, mantendo uma barra superior sticky com botão de retorno (`arrow_back`).

---

## 2. Design System & Tokens Globais

Todos os tokens abaixo estão definidos no `tailwind.config.js` compartilhado pelas 9 telas e no manifesto do Design System do Stitch.

### 2.1. Paleta de Cores (37 Tokens Semânticos)

#### Marca e Ações Institucionais
| Token | Hex | Aplicação Semântica |
| :--- | :--- | :--- |
| `primary` | `#10325B` | Azul institucional TJMS/E-ASP: sidebar fixa, cabeçalhos mobile, botões primários, aba ativa, passo atual do stepper, marcadores de rota (pontos 1–4), títulos de seções do laudo A4. |
| `on-primary` | `#FFFFFF` | Texto e ícones sobre `primary`. |
| `primary-container` | `#1E467A` | Item ativo na sidebar, hover de botão primário, faixa de status offline no header do Tablet (Tela 8), borda direita da sidebar. |
| `on-primary-container` | `#EBF1FF` | Itens inativos e textos secundários na sidebar e cabeçalho escuro. |
| `primary-tint` | `#D5E3FF` | Fundo suave de badges de classe/ação (`Guarda e Convivência`, `Ambos (SS + Psicologia)`, `Domiciliar`). |
| `on-primary-tint` | `#001D3E` | Texto de alto contraste sobre `primary-tint`. |
| `secondary` | `#1A6B35` | Verde institucional: ações de confirmação final (WhatsApp, Assinar ICP-Brasil e Enviar, Salvar Visita), avatar de Assistente Social (`FC`), etapa concluída no stepper, marcador de origem `Fórum` no mapa, selo `Modo Offline Ativo`. |
| `on-secondary` | `#FFFFFF` | Texto e ícones sobre `secondary`. |
| `secondary-container` | `#DCFCE7` | Badges de sucesso/confirmado, `Pasta Privada`, `Serviço Social`, `Alimentos`, `Sincronizada`, `Veículo Oficial TJMS`, `Habitabilidade Adequada`, `Ativa` (transcrição), área verde do mapa. |
| `on-secondary-container` | `#14532D` | Texto sobre `secondary-container`. |
| `tertiary` | `#1D4ED8` | Azul médio interativo: links, anel de foco (`focus-visible`), contador de processos correlatos, sobrescrito de nota de rodapé (`[1]`), ícones de voz/IA, falas do entrevistado na transcrição, checkbox Psicologia. |
| `on-tertiary` | `#FFFFFF` | Texto sobre `tertiary`. |
| `tertiary-container` | `#DBEAFE` | Badges da `Psicologia`, `Interdição / Curatela`, `ILPI`. |
| `on-tertiary-container` | `#1E3A8A` | Texto sobre `tertiary-container`. |

#### Estados Semânticos, Sigilo, IA e Urgência
| Token | Hex | Aplicação Semântica |
| :--- | :--- | :--- |
| `info-container` | `#EFF6FF` | Banners informativos de sigilo administrativo (Tela 1), aviso WhatsApp exclusivo à parte (Tela 4), barra de transcrição ativa (Tela 5), opção selecionada em cards/botões toggle e checkboxes ativos. |
| `on-info-container` | `#1E3A8A` | Texto sobre `info-container`. |
| `warning` | `#D97706` | Âmbar institucional: botão `Redistribuir` (Tela 1), marcador `100% Território` no mapa (Tela 6), bordas de alerta ético/IA (`/30`). |
| `on-warning` | `#2A2A2A` | Texto sobre `warning`. |
| `warning-container` | `#FEF3C7` | Badges e alertas de `Afastamento / Licença`, `Requer Redistribuição`, `5 dias • Próximo`, `Execução / Território`, `Salva Offline`, banner de governança IA (`Res. CNJ 615/2025`), rodapé de descarte de áudio e regra de sigilo na redistribuição. |
| `on-warning-container` | `#92400E` | Texto sobre `warning-container`. |
| `error` | `#DC2626` | Vermelho institucional: hover de botão destrutivo (`Pausar / Encerrar Transcrição`) e hover de `Remover da rota`. |
| `on-error` | `#FFFFFF` | Texto sobre `error`. |
| `error-container` | `#FEE2E2` | Badges de urgência (`≤ 5 dias`, `Prioridade Máxima`, `Atenção`), botão `Revogar acesso` e botão `Pausar / Encerrar Transcrição`. |
| `on-error-container` | `#991B1B` | Texto sobre `error-container`. |

#### Superfícies, Bordas e Neutros
| Token | Hex | Aplicação Semântica |
| :--- | :--- | :--- |
| `background` / `surface` | `#F4F6F9` | Fundo base (canvas) de todas as telas Web e Mobile. |
| `on-background` / `on-surface` | `#0F172A` | Texto principal (títulos, dados primários, corpo do laudo). |
| `on-surface-variant` | `#475569` | Textos secundários, subtítulos, cabeçalhos de tabela, metadados, ícones neutros. |
| `surface-container-lowest` | `#FFFFFF` | Superfície de cartões, tabelas, top bars, modais, folha A4 e caixas de logo. |
| `surface-container-low` | `#F8FAFC` | `thead` de tabelas, fundo de inputs/textareas, hover de linhas, cards internos, rodapé de modal. |
| `surface-container` | `#F1F5F9` | Chips inativos, badges neutros (`Pendente`, `12 dias`, `Varas de Família CG`), inputs `readonly`, fundo urbano do mapa SVG. |
| `surface-container-high` | `#E2E8F0` | Botões desabilitados, passos futuros do stepper, hover de chips neutros. |
| `outline` | `#64748B` | Borda tracejada (`border-2 border-dashed`) da área de escrita à mão (Stylus/Touch na Tela 9). |
| `outline-variant` | `#E2E8F0` | Borda padrão de `1px` em cartões, tabelas, inputs, divisores e cabeçalhos. |
| `inverse-surface` | `#0F172A` | Superfície inversa (tooltips/contrastes escuros). |
| `inverse-on-surface` | `#F8FAFC` | Texto sobre `inverse-surface`. |

> **Acentos vetoriais auxiliares do mapa (Tela 6):** `#CBD5E1` (vias arteriais de Campo Grande) e `#86EFAC` (contorno da área verde do Parque das Nações).

---

### 2.2. Tipografia
- **Família Primária (`display`, `headline`, `title`, `body`, `label`):** `Inter` (Google Fonts, pesos `400`, `500`, `600`, `700`), fallback `sans-serif`, `antialiased`.
- **Família Monoespaçada (`mono`):** `JetBrains Mono` (peso `500`), fallback `monospace` — obrigatória para **números de processo no padrão CNJ** (`0812345-67.2026.8.12.0001`) e **telefones WhatsApp**.
- **Regra Numérica:** Classe `tabular-nums` aplicada sistematicamente em contadores KPI, prazos em dias, números de processo, datas, horários, idades, valores monetários, distâncias/tempos de rota e paginação (`Página 1 de 4`).

| Token | Família | Tamanho | Line-Height | Peso | Letter-Spacing | Uso Principal |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `display-md` | Inter | `28px` | `34px` | `700` | `-0.4px` | Números KPI dos cards de resumo (Telas 1 e 2). |
| `headline-lg` | Inter / Mono* | `22px` | `28px` | `700` | `-0.25px` | Título principal (`h1`) da página (Telas 1, 2, 3*, 6) e título `LAUDO SOCIAL` (Tela 7). (*Na Tela 3 usa `font-mono text-headline-lg`). |
| `headline-md` | Inter / Mono* | `18px` | `24px` | `600` | `-0.15px` | Títulos de seções/cards principais, títulos de modais, header de Tela 4*, Tela 5, Tela 9 e cabeçalhos de cards da Tela 9. |
| `title-md` | Inter / Mono* | `15px` | `22px` | `600` | `0px` | Subtítulos de painéis (Blocos, Transcrição, Observações), seções do laudo (`I – IDENTIFICAÇÃO`), nomes nos cards do Tablet. |
| `body-lg` | Inter | `15px` | `24px` | `400` | `0px` | Texto corrido ampliado para leitura de documentos longos. |
| `body-md` | Inter | `14px` | `20px` | `400` | `0px` | Texto padrão de tabelas, formulários, corpo do laudo (`leading-relaxed`), banners e itens de menu inativos. |
| `body-sm` | Inter | `13px` | `18px` | `400` | `0px` | Metadados secundários (Vara/Comarca, subtítulos, timestamps, notas de rodapé, mensagens de pré-visualização, transcrição). |
| `label-lg` | Inter | `14px` | `20px` | `600` | `0px` | Botões principais, abas horizontais, item ativo da sidebar, status destacados. |
| `label-md` | Inter | `12px` | `16px` | `600` | `0.1px` | Labels de campos de formulário, cabeçalhos de tabela (`th`), botões compactos de tabela, títulos de itens da timeline, opções de seleção no Tablet. |
| `label-sm` | Inter | `12px` | `14px` | `600` | `0.2px` | Badges, chips de filtro, pills de status/profissão/sigilo, breadcrumbs, tags do stepper. |
| `mono-md` | JetBrains Mono | `13px` | `18px` | `500` | `0px` | Números de processo CNJ em tabelas, listas e cards; telefone WhatsApp `readonly`. |

---

### 2.3. Espaçamentos, Formas, Elevação, Iconografia e Movimento

- **Escala de Espaçamento (base 4px/8px):**
  - `gutter-xs`: `4px` | `gutter-sm`: `8px` | `gutter-md`: `12px` | `gutter-lg`: `16px` | `gutter-xl`: `24px` | `section`: `32px` | `page-margin`: `24px`.
- **Raios de Borda (`borderRadius`):**
  - `sm`: `6px` (folha A4 digital na Tela 7)
  - `DEFAULT`: `8px` (botões, inputs, selects, textareas, itens de menu, boxes internos, badge de logo)
  - `md`: `12px` (cartões principais, tabelas, banners, painéis laterais, mapa, CTAs full-width do Tablet)
  - `lg`: `16px` (containers especiais)
  - `full`: `9999px` (badges/pílulas, chips de filtro, avatares, passos numéricos circulares, pinos do mapa)
- **Elevação e Sombras:**
  - Cartões e tabelas: `bg-surface-container-lowest border border-outline-variant shadow-sm`
  - Folha A4 do Laudo (Tela 7): `shadow-md`
  - Rodapé fixo do Tablet (Tela 9): `shadow-lg`
  - Drawer/Modal lateral direito (Tela 1): `shadow-2xl z-30`
- **Iconografia:** `Material Symbols Outlined` (`wght 100..700, FILL 0..1`), alinhados com `inline-block; width: 1em; height: 1em; line-height: 1 !important; vertical-align: middle`. Tamanhos padronizados: `14px` (badges), `16px` (drag handles, chips, status compactos), `18px` (botões padrão), `20px` (sidebar, busca, timeline/avisos, botões tablet), `22px` (banners de destaque e CTAs principais do tablet).
- **Transições:**
  - `state-change`: `150ms ease-out` (hover de linhas, botões, bordas de cards interativos, links da sidebar).
  - `surface-enter`: `200ms cubic-bezier(0.2, 0, 0, 1)` (entrada de modais/drawers e superfícies).

---

## 3. Arquitetura de Shells e Biblioteca de Componentes Canônicos

### 3.1. Os Três Arquétipos de Layout
1. **Arquétipo A — Web Shell Institucional com Sidebar Fixa (`1440×1024`) — Telas 1, 2, 3, 4 e 6:**
   - Container raiz `min-h-screen flex bg-surface`.
   - `<aside>` esquerda fixa `w-[260px] shrink-0 bg-primary text-on-primary min-h-screen flex flex-col justify-between border-r border-primary-container`.
     - **Topo (`p-gutter-lg`):** Cartão branco contendo `Logo E-ASP.jpeg` (`h-14`), separado por `border-b border-on-primary/15 pb-gutter-lg`, seguido de `<nav>` com `gap-gutter-xs`. Item ativo em `bg-primary-container text-on-primary font-label text-label-lg`; inativos em `text-on-primary-container hover:bg-primary-container/60 font-body text-body-md`.
     - **Rodapé (`p-gutter-lg border-t border-on-primary/15`):** Avatar circular `w-9 h-9` (`bg-primary-container` na Coordenadoria; `bg-secondary` no Técnico SS), nome + cargo/registro, badge translúcida (`bg-on-primary/10`), divisor e `logo-rodape-tjms.svg` (`h-10`).
   - `<main class="flex-1 min-w-0 flex flex-col">` com `<header>` branco (`border-b border-outline-variant`) e área de trabalho com padding `p-gutter-xl` (`24px`).
2. **Arquétipo B — Web Workspace Focado sem Sidebar (`1440×1024`) — Telas 5 e 7:**
   - Container raiz `min-h-screen flex flex-col bg-surface`.
   - `<header>` branco `sticky top-0 z-20` com botão quadrado `arrow_back` (`w-9 h-9`) à esquerda, contexto/seletores e ações principais à direita.
   - Grade fluida `grid-cols-12` aproveitando 100% dos `1440px` horizontais.
3. **Arquétipo C — Tablet / Mobile TJMS Mobile (`834px` retrato) — Telas 8 e 9:**
   - Container centralizado `max-w-[834px] mx-auto min-h-screen flex flex-col bg-surface`.
   - `<header>` em `bg-primary text-on-primary px-6 py-4 shadow-sm` (com `sticky top-0 z-20` na Tela 9).
   - Alvos de toque mínimos `≥ 44px` (`py-3` / `py-3.5`, `w-10 h-10`, checkboxes `w-5 h-5`), cartões com `p-5` (`20px`) e `gap-gutter-lg` (`16px`).

### 3.2. Componentes Canônicos do Design System
- **Buttons (`button.html`):**
  - `button-primary`: `bg-primary text-on-primary hover:bg-primary-container rounded px-gutter-lg py-2.5 text-label-lg` (foco `outline-tertiary`).
  - `button-secondary-action`: `bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container-low rounded`.
  - `button-confirm`: `bg-secondary text-on-secondary hover:opacity-95 rounded` com ícone (ex.: `verified`, `send`, `save`).
  - `button-destructive`: `bg-error-container text-on-error-container border border-error/20 hover:bg-error hover:text-on-error rounded`.
  - `button-warning` (Tela 1): `bg-warning text-on-warning rounded px-gutter-md py-1.5 text-label-md`.
  - `button-icon`: `w-9 h-9 rounded bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:bg-surface-container` (`w-10 h-10` no Tablet).
  - `button-primary-disabled`: `bg-surface-container-high text-on-surface-variant opacity-70 cursor-not-allowed`.
- **Badges (`badge.html`):** Pílulas `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-sm` nas variantes `success` (`secondary-container`), `error` (`error-container`), `warning` (`warning-container`), `info` (`info-container`), `psychology` (`tertiary-container`), `social-work` (`secondary-container`), `primary-tint` e `neutral` (`surface-container`).
- **Cards (`card.html`):**
  - `card-elevated`: `bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm`.
  - `card-action` (Tablet): cabeçalho com número circular + CNJ + badge + endereço, rodapé `border-t` com grade `grid-cols-2` de ações grandes.
  - `card-interactive`: hover `hover:border-tertiary cursor-pointer`.
- **Tables (`table.html`):** Wrapper `bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm`; `thead` em `bg-surface-container-low border-b`; `tbody` com `divide-y divide-outline-variant` e linhas `hover:bg-surface-container-low transition-colors duration-state-change`.
- **Tabs (`tabs.html`):** Barra horizontal `role="tablist"` com `border-b-2`: aba ativa `border-primary text-primary`, inativas `border-transparent text-on-surface-variant hover:text-on-surface`, `whitespace-nowrap`.
- **Banners Éticos e de Governança:**
  - Sigilo/Informativo: `bg-info-container border border-tertiary/20 text-on-info-container` com ícone `shield_lock` ou `verified_user`.
  - Alerta Ético/IA/Sigilo Crítico: `bg-warning-container border border-warning/30 text-on-warning-container` com ícone `gavel`, `policy` ou `delete_forever`.

---

## 4. Especificação Detalhada das 9 Telas

---

### Tela 1 (Web) — Painel da Coordenadoria Psicossocial
- **Stitch Screen ID:** `node_899966040275741075` | **Viewport:** `1440×1024` (Desktop) | **Arquétipo:** A (Sidebar Fixa 260px)
- **Perfil:** Coordenadoria Psicossocial (`Perfil Administrativo`) | **Requisitos:** `R19`, `RNF-01`, `RNF-03`

#### Estrutura de Layout e Hierarquia Visual
1. **Sidebar Esquerda (`260px`, `#10325B`):**
   - Logo `E-ASP` em cartão branco (`h-14`).
   - Menu com 4 itens:
     1. `Fila de Distribuição` (`assignment_ind`) — **Ativo** (`bg-primary-container`)
     2. `Processos Distribuídos` (`folder_shared`)
     3. `Redistribuição / Afastamentos` (`swap_horiz`)
     4. `Indicadores Agregados` (`bar_chart`) *(vedadas métricas punitivas individuais — Res. CNJ 667/2025)*
   - Rodapé do perfil: Avatar `US` (`bg-primary-container`), **Uesler Souza** / `Coordenadoria Psicossocial`, badge `Perfil Administrativo`, logo `logo-rodape-tjms.svg` (`h-10`).
2. **Top Bar (`px-gutter-xl py-gutter-lg`, branco, borda inferior):**
   - Esquerda: `h1` `"Painel da Coordenadoria Psicossocial"` (`headline-lg`) + subtítulo `"Distribuição e redistribuição administrativa • Piloto Varas de Família de Campo Grande - MS"` (`body-sm`).
   - Direita: Pill neutra `sync` `"eproc / SAJ conectado"`.
3. **Área de Conteúdo (`p-gutter-xl flex flex-col gap-gutter-xl`):**
   - **Banner de Sigilo Profissional (`role="note"`, `bg-info-container border-tertiary/20`):** Ícone `shield_lock` (`22px`, `tertiary`) + texto: *"Perfil Administrativo: visualização restrita a metadados processuais e prazos. O conteúdo técnico das Pastas do Caso é sigiloso e inacessível à coordenação (Res. CFESS nº 1.098/2025 e CEPP)."*
   - **Grade de 3 KPI Cards (`grid-cols-3 gap-gutter-lg items-stretch`):**
     - Card 1: `Aguardando Distribuição (eproc/SAJ)` → **`14`** (`display-md text-primary`) + pill neutra `Varas de Família CG`.
     - Card 2: `Urgentes (≤ 5 dias)` → **`3`** (`display-md text-on-surface`) + `badge-error` (`priority_high`) `Prioridade Máxima`.
     - Card 3: `Técnicos em Afastamento / Licença` → **`1`** (`display-md text-on-surface`) + `badge-warning` (`event_busy`) `Requer Redistribuição`.
   - **Tabela `Fila de Processos Recebidos do eproc/SAJ`:**
     - Header interno com `h2` (`headline-md`) e contador `"Exibindo 4 de 14 processos"`.
     - 5 Colunas: `Prazo / Urgência` | `Nº do Processo e Vara` | `Classe / Ação` | `Profissão Requisitada` | `Ações` (alinhada à direita).
     - **Estados de Linha e Badges:**
       - Urgente (`2 dias • Urgente`, `error-container`), profissão `Ambos (SS + Psicologia)` (`primary-tint`), ação `Distribuir` (`bg-primary`).
       - **Linha destacada de Afastamento:** fundo `bg-warning-container/20 hover:bg-warning-container/30`, badge `4 dias • Afastamento` (`warning-container`), profissão `Serviço Social` (`secondary-container`), ação `Redistribuir` (`bg-warning text-on-warning`).
       - Prazo regular (`12 dias`, `18 dias`, `surface-container`), profissões `Serviço Social` (`secondary-container`) e `Psicologia` (`tertiary-container`), ação `Distribuir`.
4. **Drawer/Modal Lateral Direito Aberto (`fixed inset-y-0 right-0 w-[440px] shadow-2xl z-30`):**
   - **Cabeçalho:** Tag `Afastamento / Licença` (`warning-container`), título `"Redistribuir Processo"` (`headline-md`), CNJ + Vara (`mono-md`), botão fechar (`button-icon`, `close`).
   - **Técnico Afastado:** Box `surface-container-low` com nome (`Ana Lucia Pereira`) e pill `Licença Médica • 15 dias` (`warning-container`).
   - **Seleção de Novo Técnico (Radio Cards):** Lista de colegas da mesma especialidade (`Franciany Carvalho • CRESS/MS 1234` selecionada com `border-2 border-primary bg-info-container/40` e chip `87 processos`; `Irislene Carvalho • CRESS/MS 1488` com `91 processos`).
   - **Alerta Obrigatório (`role="alert"`, `bg-warning-container border-warning/30`):** Ícone `gavel` + texto: *"Regra de Sigilo: em caso de redistribuição por afastamento, o novo técnico iniciará um estudo do zero em sua própria Pasta do Caso, sem acesso ou reaproveitamento dos procedimentos do colega anterior."*
   - **Rodapé (`bg-surface-container-low border-t`):** Botões `Cancelar` (secundário) e `Confirmar Redistribuição` (`button-primary`).

---

### Tela 2 (Web) — Painel do Técnico (Minha Carteira)
- **Stitch Screen ID:** `node_15849714162805278358` | **Viewport:** `1440×1024` (Desktop) | **Arquétipo:** A (Sidebar Fixa 260px)
- **Perfil:** Técnico Psicossocial (Assistente Social ou Psicólogo(a)) | **Requisitos:** `R2`, `R15`, `R19`, Fluxo `100% Território`

#### Estrutura de Layout e Hierarquia Visual
1. **Sidebar Esquerda (`260px`, `#10325B` — Shell Padrão do Técnico):**
   - Logo `E-ASP` em cartão branco (`h-14`).
   - Menu com 5 itens:
     1. `Minha Carteira` (`work`) — **Ativo**
     2. `Agenda de Entrevistas` (`calendar_month`)
     3. `Roteiro de Visitas` (`route`)
     4. `Novo Caso Manual (Território)` (`add_location_alt`)
     5. `Modelos de Instrumentais` (`description`)
   - Rodapé do perfil: Avatar `FC` (`bg-secondary` para Serviço Social; usar `bg-tertiary` para Psicologia), **Franciany Carvalho** / `Assistente Social • CRESS/MS 1234`, badge `Piloto • Varas de Família CG`, logo `logo-rodape-tjms.svg` (`h-10`).
2. **Top Bar Branca:**
   - Esquerda: `h1` `"Minha Carteira de Estudos Psicossociais"` (`headline-lg`).
   - Direita: Botão `button-secondary-action` com ícone `add_location_alt` + `"+ Novo Caso Manual (100% Território)"` (permite entrada manual para testes de Execução/SEEU no piloto).
3. **Grade de 4 Cards de Resumo Rápido (`grid-cols-4 gap-gutter-lg`, `p-gutter-lg`):**
   - `Processos na Carteira` → **`87`** (`text-primary`)
   - `Prazos Urgentes (≤ 5 dias)` → **`4`** + pill `Atenção` (`error-container`)
   - `Entrevistas Hoje` → **`3`** + pill `check_circle` `WhatsApp confirmado` (`secondary-container`)
   - `Visitas Planejadas na Semana` → **`6`**
4. **Barra de Busca e Filtros (`bg-surface-container-lowest border rounded-md p-gutter-lg flex-wrap`):**
   - Campo de busca (`flex-1 min-w-[280px]`): ícone `search` à esquerda + input `"Buscar por nº do processo, nome da parte ou CPF..."`.
   - 6 Chips de filtro por tipo de ação (`rounded-full px-3 py-1.5 text-label-sm`): `Todas as Ações` (ativo `bg-primary text-on-primary`), `Guarda`, `Alimentos`, `Interdição/Curatela`, `Filiação Socioafetiva`, `Execução/Território` (inativos `bg-surface-container hover:bg-surface-container-high`).
5. **Tabela `Processos da Carteira` (6 Colunas):**
   - Colunas: `Prioridade / Prazo` | `Nº do Processo e Vara` | `Tipo de Ação` | `Partes Envolvidas` | `Etapa Atual` | `Ações`.
   - **Indicadores Contextuais na Coluna de Processo:**
     - Link/aviso `account_tree` em `text-tertiary`: `"2 processos correlatos (CPF)"` (`R2`).
     - Badge `vpn_key` em `secondary-container`: `"Compartilhamento Autorizado"` (`R15`).
     - Subtítulo `"Cadastro Manual • Teste Piloto"` para casos `100% Território`.
   - **Mini-Stepper Inline na Coluna `Etapa Atual`:**
     - 4 tags compactas (`px-2 py-0.5 rounded text-label-sm`): `Análise` | `Fórum` | `Visita` | `Laudo`.
     - **Estados:** Concluída = `bg-secondary-container text-on-secondary-container`; Atual = `bg-primary text-on-primary`; Pendente = `bg-surface-container text-on-surface-variant`; **Etapa Pulada (Fluxo 100% Território)** = `bg-surface-container text-on-surface-variant line-through` em `Fórum` (evidenciando visita direta em campo sem entrevista prévia no Fórum).
   - **Ação por linha:** Botão `bg-primary` `"Abrir Pasta do Caso"`.

---

### Tela 3 (Web) — Pasta do Caso (Visão 360º)
- **Stitch Screen ID:** `node_2659356879961306689` | **Viewport:** `1440×1024` (Desktop) | **Arquétipo:** A (Sidebar Fixa 260px — `Minha Carteira` ativa)
- **Perfil:** Técnico Psicossocial | **Requisitos:** `R2`, `R3`, `R7`, `R8`, `R15`, `R16`, `R19`

#### Estrutura de Layout e Hierarquia Visual
1. **Cabeçalho do Caso (`card-elevated`, `p-gutter-xl flex flex-col gap-gutter-lg`):**
   - **Linha Superior:**
     - Esquerda: Número CNJ em `font-mono text-headline-lg tabular-nums` (`0812345-67.2026.8.12.0001`) + 3 badges: `4ª Vara de Família - Campo Grande` (`surface-container`), `Guarda e Convivência Familiar` (`primary-tint`) e `badge-success` (`lock`) `"Pasta Privada — Acesso Exclusivo"`.
     - Direita: Botão `button-secondary-action` com ícone `vpn_key` `"Gerenciar Compartilhamento"`.
   - **Stepper Horizontal das 4 Etapas (`grid-cols-4 gap-gutter-md pt-gutter-sm border-t`):**
     - `1. Análise (Concluída)` — círculo `w-6 h-6 bg-secondary text-on-secondary`, texto `text-secondary label-md`.
     - `2. Entrevistas (Fórum)` — círculo `bg-primary text-on-primary`, texto `text-primary label-md`.
     - `3. Visitas (App)` — círculo `bg-surface-container-high`, texto `on-surface-variant body-sm`.
     - `4. Laudo Oficial` — círculo `bg-surface-container-high`, texto `on-surface-variant body-sm`.
2. **Barra de Abas Internas (`tabs-horizontal`, 6 Abas):**
   - `Visão Geral e Dados Colaterais` (**Ativa**) | `Agendamentos (WhatsApp)` | `Entrevistas` | `Visitas e Campo` | `Anexos e Registro Documental` | `Laudo Oficial`.
   - *(Nota: manter todas as 6 abas sincronizadas entre Tela 3 e Tela 4 na implementação).*
3. **Grade Principal Assimétrica (`grid-cols-12 gap-gutter-lg items-start` → 8 cols / 4 cols, ~65% / 35%):**
   - **Coluna Esquerda (`col-span-8`, pilha vertical `gap-gutter-lg`):**
     1. **Card `Dados Pré-Preenchidos (eproc/SAJ)` (`R3`/`R7`):** Badge verde `"Atualizado automaticamente na base TJMS"` + grade 2×2 exibindo `Requerente` (nome, CPF mascarado, WhatsApp e endereço), `Requerido` (nome, CPF mascarado, WhatsApp e endereço), `Criança / Adolescente` (nome, DN, idade) e `Magistrado(a)`. *(Para Psicologia, adicionar Solicitante/Requisitante, Finalidade e Estagiária opcional conforme Seção 8.2 de `requisitos.md`).*
     2. **Card `Processos Correlatos da Família (Busca Automática por CPF)` (`R2`):** Contador `text-tertiary` (`2 registros encontrados`) + lista de cards `surface-container-low` com CNJ (`mono-md`), Vara, Classe, Parte vinculada e pill de status (`Em andamento` em `warning-container`, `Sentenciado` em `secondary-container`).
     3. **Card `Apoio IA — Quesitos Agrupados (R8)`:** Badge âmbar `verified_user` `"IA Institucional • Apoio auxiliar sob revisão humana obrigatória"` + lista numerada (`list-decimal`) com origem e folhas dos autos (`Juízo — fls. 142`, `MP — fls. 189`).
   - **Coluna Direita (`col-span-4`, pilha vertical `gap-gutter-lg`):**
     1. **Card `Linha do Tempo Automática de Procedimentos`:** Subtítulo `"Pré-preenche automaticamente o item Procedimentos do Laudo."` + timeline vertical (`border-l-2 border-outline-variant pl-gutter-lg ml-2`) com pontos `w-3 h-3 rounded-full` (`bg-secondary` para concluídos, `bg-primary` para o mais recente): `Autos recebidos do eproc`, `WhatsApp enviado à parte` (`Sem advogados`), `Presença confirmada pela parte`, `Entrevista realizada (Fórum)`.
     2. **Card `Controle de Acesso e Compartilhamento` (`R15`):**
        - Faixa de confirmação `bg-secondary-container/50 border-secondary/20` (`lock`): *"Apenas você (Franciany Carvalho) tem acesso a esta pasta."*
        - Botão full-width outline `border-primary text-primary`: `"+ Autorizar colega para documento específico"`.
        - Seção `Log de Auditoria (Compartilhamento Granular)` abaixo de `border-t`: item exibindo colega autorizado (`Edilene Paiva (Psicologia)`), documento específico (`Anexo: Certidão Escolar • 15/12`) e botão `Revogar acesso` (`bg-error-container text-on-error-container`).

---

### Tela 4 (Web) — Agendamento via WhatsApp Institucional
- **Stitch Screen ID:** `node_9017462001882916295` | **Viewport:** `1440×1024` (Desktop) | **Arquétipo:** A (Sidebar Fixa 260px)
- **Perfil:** Técnico Psicossocial | **Requisitos:** `R4`, Seção 8.8 de `requisitos.md` (Modelos Oficiais Individual e Conjunto)

#### Estrutura de Layout e Hierarquia Visual
1. **Cabeçalho Compacto do Caso + Abas:**
   - Linha superior com CNJ (`font-mono text-headline-md`), badge `4ª Vara de Família - CG` e badge `Pasta Privada`.
   - Aba `Agendamentos (WhatsApp)` **ativa** (`border-b-2 border-primary text-primary`).
2. **Grade Principal em 2 Colunas Iguais (`grid-cols-12 gap-gutter-lg` → `col-span-6` / `col-span-6`):**
   - **Coluna Esquerda — Card `Formulário de Agendamento` (`p-gutter-xl gap-gutter-lg`):**
     - Título `"Agendamento via WhatsApp Institucional"` (`headline-md`).
     - Faixa de aviso ético (`bg-info-container text-on-info-container`, ícone `verified_user`): *"Comunicação enviada exclusivamente à parte via WhatsApp institucional do TJMS, sem envio a advogados."*
     - **Campos do formulário:**
       - Select `Parte a ser ouvida` (`Maria Aparecida Oliveira (Requerente)` / `João Carlos Silva (Requerido)`).
       - Grade 2 colunas `readonly` (`bg-surface-container`): `Telefone WhatsApp da Parte` (`font-mono`) e `Criança / Adolescente` (nome + DN).
       - **Seletor Segmentado `Modalidade de Entrevista` (`grid-cols-3 gap-gutter-sm`):** `Entrevista Social` | `Entrevista Psicológica` | `Conjunta (Social e Psicológica)` (selecionada: `border-2 border-primary bg-info-container text-primary`).
       - **Checkboxes `Profissional(is) responsável(is) pelo atendimento`** em caixa `surface-container-low`:
         - `[x]` Assistente Social: **Franciany Carvalho** (`text-secondary`)
         - `[x]` Psicólogo(a): **Edilene Paiva** (`text-tertiary`)
       - Grade 3 colunas: `Data`, `Horário`, `Local` (`Fórum de Campo Grande-MS`).
     - **CTA Full-Width (`button-confirm`, `bg-secondary py-3`):** Ícone `send` + `"Enviar Confirmação via WhatsApp Institucional"`.
   - **Coluna Direita — Pré-visualização Oficial + Certidão (`flex flex-col gap-gutter-lg`):**
     1. **Card `Pré-visualização da Mensagem Oficial (TJMS)`:**
        - Badge verde `"Modelo Conjunto Oficial"` (dinâmico conforme modalidade selecionada).
        - Balão/bloco institucional (`bg-secondary-container/30 border border-secondary/25 rounded-md p-gutter-lg text-body-sm leading-relaxed`) reproduzindo fielmente o texto-padrão oficial da Coordenadoria Psicossocial Forense (Seção 8.8 de `requisitos.md`), incluindo: cabeçalho Comarca/Coordenadoria, data/horário/local, Processo nº, Criança/Adolescente, checkboxes `(x) Assistente Social` e `(x) Psicólogo(a)` e as **ORIENTAÇÕES IMPORTANTES** (1. Acompanhamento de crianças até 12 anos; 2. Acesso ao Fórum — Manhã: Rua Barão do Rio Branco, 2605; Tarde: Barão do Rio Branco, 2605 ou Rua da Paz, 14).
     2. **Card `Status e Certidão Automática`:**
        - Esquerda: Label `Status e Certidão Automática` + status verde (`check_circle`) `"Confirmado pela parte em 15/12/2026 às 14:22"`.
        - Direita: Botão outline `border-primary text-primary` `"Visualizar Certidão Juntada nos Autos"`.

---

### Tela 5 (Web) — Entrevista Modular + Transcrição (Motor AIA/STI)
- **Stitch Screen ID:** `node_14572029618892561417` | **Viewport:** `1440×1024` (Desktop) | **Arquétipo:** B (Workspace Focado sem Sidebar)
- **Perfil:** Técnico Psicossocial | **Requisitos:** `R5`, `R6`, `R7`, `RNF-04`, Seções 8.3–8.5 de `requisitos.md`

#### Estrutura de Layout e Hierarquia Visual
1. **Barra Superior Fixa (`sticky top-0 z-20 bg-surface-container-lowest border-b px-gutter-xl py-gutter-md`):**
   - **Esquerda:** Botão quadrado `arrow_back` + breadcrumb (`Pasta do Caso > Nova Entrevista > Guarda e Convivência Familiar (Serviço Social)`) + `h1` `"Entrevista Técnica Modular"` (`headline-md`).
   - **Direita:**
     - Select `Entrevistado:` (`Requerente / Genitor`, `Terceiro`, `Criança/Adolescente`, `Primeira Infância`).
     - Pill informativa (`bg-info-container`, `graphic_eq`): `"Transcrição em tempo real • Sem gravação de áudio"`.
     - Botão primário (`mic`): `"Iniciar Transcrição"`.
2. **Banner de Controle da Transcrição Ativa (`role="status"`, `bg-info-container border-b border-tertiary/20 px-gutter-xl py-gutter-sm`):**
   - Esquerda (`verified_user`, `tertiary`): **"Transcrição facultativa (Motor AIA/STI) ativa — O áudio NÃO está sendo gravado nem armazenado. Consentimento prévio da parte confirmado."**
   - Direita: `button-destructive` (`stop_circle`) `"Pausar / Encerrar Transcrição"`.
3. **Grade Principal em 3 Colunas (`grid-cols-12 gap-gutter-lg p-gutter-lg items-start` → `3 / 6 / 3`):**
   - **Coluna Esquerda (`col-span-3`) — Navegação Flexível de Blocos:**
     - Header `"Blocos (1 a 17)"` + tag `"Reordenável"`.
     - Toggle/checkbox em caixa `surface-container-low`: `"Blocos Condicionais"`.
     - Lista reordenável (`drag_indicator`, `cursor-grab`) sem obrigatoriedade bloqueante:
       - Concluído: `bg-secondary-container/50 text-on-secondary-container` (`Bloco 1 • Identificação e Vínculo`).
       - Ativo: `bg-primary text-on-primary` (`Bloco 4 • Situação Habitacional`).
       - Pendente: `text-on-surface hover:bg-surface-container-low` (`Bloco 6`, `Bloco 9`, `Bloco 12`, `Bloco 17 • Observações Técnicas`).
       - Condicional: `text-on-surface-variant` (`Bloco 15 • Guarda por Terceiros (Cond.)`).
   - **Coluna Central (`col-span-6`) — Formulário Híbrido e Expansível:**
     1. **Card Cabeçalho Pré-Preenchido (`grid-cols-3 gap-gutter-md p-gutter-lg`):** `Processo` (`mono-md`), `Vara / Comarca`, `Técnico(a)` (`CRESS`/`CRP`).
     2. **Card do Bloco Ativo (`p-gutter-xl gap-gutter-lg`):** Título (`Bloco 4 — Situação Habitacional e Rotina`) + questões no **padrão híbrido** (`R6`):
        - Opções de marcação rápida (`Sim` / `Não` / `Parcialmente`) em pílulas/cards checkbox (`border-primary bg-info-container text-primary` quando marcado; `border-outline-variant` quando desmarcado).
        - `<textarea>` expansível abaixo de cada questão (`bg-surface-container-low`) para relato narrativo livre ilimitado.
     3. **Card `Bloco Final — Observações Técnicas (Texto Livre Ilimitado)`:** Campo obrigatório de espaço livre em todos os roteiros (Seção 8.3).
   - **Coluna Direita (`col-span-3`) — Painel Lateral da Transcrição Ao Vivo:**
     - Header `"Transcrição (Ao Vivo)"` + badge `Ativa` (`secondary-container`).
     - Feed de falas identificadas por locutor e horário:
       - Fala do Técnico (`bg-surface-container-low border`, rótulo `text-primary`).
       - Fala do Entrevistado (`bg-info-container/40 border-tertiary/20`, rótulo `text-tertiary`) com botão de transferência manual `content_copy` `"Copiar trecho para o campo"` *(vedada inserção automática no laudo — Res. CFP 06/2019)*.
     - Rodapé fixo do painel (`bg-warning-container/60 text-on-warning-container`, ícone `delete_forever`): *"Apenas apoio de registro. Áudio descartado em tempo real."*

---

### Tela 6 (Web) — Planejamento e Roteirização de Visitas
- **Stitch Screen ID:** `node_4986062295050287297` | **Viewport:** `1440×1024` (Desktop) | **Arquétipo:** A (Sidebar Fixa 260px — `Roteiro de Visitas` ativo)
- **Perfil:** Técnico Psicossocial | **Requisitos:** `R12`, integração com `R11` (envio ao TJMS Mobile)

#### Estrutura de Layout e Hierarquia Visual
1. **Top Bar Branca:**
   - Esquerda: `h1` `"Planejamento de Visitas em Campo"` (`headline-lg`), chip de data `today` `"Quinta-feira, 17/12/2026"` e subtítulo de autonomia: *"Apoio de planejamento — você pode reordenar ou remover visitas livremente."*
   - Direita: `button-primary` (`tablet_mac`) `"Enviar Rota para o App TJMS Mobile (Offline)"`.
2. **Grade Principal em 2 Colunas (`grid-cols-12 gap-gutter-lg p-gutter-xl` → `5 / 7`, ~42% / 58%):**
   - **Coluna Esquerda (`col-span-5`) — Lista de Visitas Reordenáveis:**
     - **3 Chips de Critérios de Ordenação:** `Urgência (≤ 5 dias)` (`error-container`), `Audiência Próxima` (`info-container`), `Proximidade por Bairro` (ativo `bg-primary text-on-primary`).
     - **Cards de Paradas (1 a 5):** Cada card (`p-gutter-md flex items-start gap-gutter-md`) contém:
       - Esquerda: `drag_indicator` (`cursor-grab`) + círculo numerado `w-6 h-6 bg-primary text-on-primary`.
       - Centro: CNJ (`mono-md`) + badge de urgência/tipo (`3 dias` em `error-container`, `Escolar` em `info-container`, `5 dias` ou `100% Território` em `warning-container`, `11 dias` em `surface-container`), linha em destaque (`Visita Domiciliar • Maria Oliveira`, `Unidade Escolar • E.M. Prof. Carlos`, `ILPI • Lar São Francisco`, `Execução 100% Território • Fernanda Costa`) e endereço com bairro.
       - Direita: Ação discreta `"Remover da rota"` (`text-on-surface-variant hover:text-error`).
   - **Coluna Direita (`col-span-7`) — Mapa Interativo de Campo Grande - MS:**
     - Header: `"Mapa de Campo Grande - MS (Rota Otimizada)"`, resumo numérico `tabular-nums` (`5 paradas • Distância estimada: 24,6 km • Tempo com veículo oficial: ~52 min`) e badge verde `"Veículo Oficial TJMS"`.
     - Container do mapa (`h-[520px] rounded-md border bg-surface-container-low overflow-hidden`):
       - Vias principais em `#CBD5E1` (Av. Afonso Pena, Av. Calógeras / Ceará, Av. Mato Grosso, Av. Eduardo Elias Zahran) e Parque das Nações (`#DCFCE7` / `#86EFAC`).
       - Trajeto da rota: polilinha tracejada (`stroke="#10325B" stroke-width="3.5" stroke-dasharray="8 5"`).
       - Marcador de origem `Fórum`: pílula verde `#1A6B35` com texto branco.
       - Pinos numerados `r="15"` com borda branca `2.5px`: pontos 1–4 em `#10325B` (Santa Fé, Jd. dos Estados, Vilas Boas ILPI, Tiradentes) e ponto 5 em `#D97706` (`Aero Rancho (100% Território)`).

---

### Tela 7 (Web) — Editor de Laudo Oficial
- **Stitch Screen ID:** `node_10652980083563232775` | **Viewport:** `1440×1024` (Desktop) | **Arquétipo:** B (Workspace Focado sem Sidebar)
- **Perfil:** Técnico Psicossocial | **Requisitos:** `R8`, `R16`, `R17`, `R18`, `RNF-01`, `RNF-02`, `RNF-05`, Seção 8.7 de `requisitos.md`

#### Estrutura de Layout e Hierarquia Visual
1. **Barra de Ações Superior Fixa (`sticky top-0 z-20 bg-surface-container-lowest border-b px-gutter-xl py-gutter-md`):**
   - **Esquerda:** Botão `arrow_back` + seletor de modelo oficial: `Laudo Social (SS)` (ativo `bg-primary text-on-primary`) | `Laudo Psicológico (Res. CFP 06/2019)` (`bg-surface-container`).
   - **Direita (4 ações):**
     1. `Ditar por Voz` (`mic` em `text-tertiary` — Motor AIA sem áudio persistente, `R17`)
     2. `Inserir Nota de Rodapé` (`format_list_numbered` — obrigatório em todos os itens, `R16`)
     3. `Salvar Rascunho`
     4. `button-confirm` (`bg-secondary`, ícone `verified`): **"Assinar (ICP-Brasil) e Concluir/Enviar ao eproc"** (`R18` — confirmação humana obrigatória, substitui SICOP).
2. **Área de Trabalho em 2 Colunas (`grid-cols-12 gap-gutter-xl p-gutter-xl items-start` → `8 / 4`, ~67% / 33%):**
   - **Área Central (`col-span-8 flex justify-center`) — Folha Digital A4 (`max-w-[780px] min-h-[820px] bg-surface-container-lowest border rounded-sm shadow-md p-10`):**
     - **Cabeçalho Oficial TJMS:** `assets/logotjms.svg` (`h-12`) à esquerda + `"COMARCA DE CAMPO GRANDE"` (`label-sm text-primary uppercase`) e `"Coordenadoria Psicossocial Forense"` à direita, sobre `border-b-2 border-primary`.
     - **Título Centralizado:** `LAUDO SOCIAL` (`headline-lg uppercase tracking-wide`) *(ou `LAUDO PSICOLÓGICO` quando selecionado o modelo CFP)*.
     - **Seções Estruturadas (`text-title-md text-primary uppercase`):**
       - `I – IDENTIFICAÇÃO`: Box `surface-container-low` em grade 2 colunas (`Autos nº`, `Ação`, `Partes`, `Criança`).
       - `II – OBJETO / DESCRIÇÃO DA DEMANDA`
       - `III – PROCEDIMENTOS`: Cronologia pré-preenchida automaticamente a partir da Linha do Tempo do E-ASP (`tabular-nums`).
       - `IV – SÍNTESE SOCIAL / ANÁLISE`: Suporte a referências de nota de rodapé sobrescritas em azul (`<sup class="font-label text-tertiary">[1]</sup>`).
       - `V – PARECER SOCIAL / CONCLUSÃO`: Texto conclusivo com ressalva de validade temporal.
     - **Rodapé da Folha A4 (`border-t`):**
       - Área de Notas de Rodapé formatadas em ABNT (`[1] FÁVERO, Eunice Teresinha...`).
       - Faixa final com numeração fracionada (`Página 1 de 4`, `tabular-nums`) à esquerda e bloco de assinatura à direita (`Franciany Carvalho` / `Assistente Social • CRESS/MS 1234 • Assinatura Eletrônica ICP-Brasil`).
   - **Painel Lateral Direito (`col-span-4`) — `Assistente de IA Institucional`:**
     - **Banner de Governança (`bg-warning-container border-warning/30`, ícone `policy`):** *"IA Institucional (Res. CNJ 615/2025) • Ambiente Privado • Revise integralmente antes de incorporar. Autoria exclusiva do técnico."*
     - **3 Botões de Apoio Auxiliar (pilha vertical `gap-gutter-sm`):**
       1. `auto_awesome` `"Estruturar rascunho a partir das entrevistas"`
       2. `menu_book` `"Sugerir Referências Bibliográficas (Nota de Rodapé)"`
       3. `fact_check` `"Conferir Quesitos Respondidos"` (destaque verde `bg-secondary-container/40 border-secondary/30` + badge `4/4` em `bg-secondary text-on-secondary`).
     - **Card `Sugestão de Síntese (Editável)`:** `<textarea>` branco editável + botão `bg-primary` `"Inserir no Laudo"` (garantindo revisão prévia humana).

---

### Tela 8 (Tablet/Mobile) — Lista de Visitas do Dia (TJMS Mobile Offline)
- **Stitch Screen ID:** `node_9381160137976276597` | **Viewport:** `834×1024` (iPad Retrato) | **Arquétipo:** C (TJMS Mobile Offline)
- **Perfil:** Técnico Psicossocial em Campo | **Requisitos:** `R11`, `R12`, `RNF-06`, Fluxo `100% Território`

#### Estrutura de Layout e Hierarquia Visual
1. **Cabeçalho Mobile/Tablet (`bg-primary text-on-primary px-6 py-4 flex flex-col gap-gutter-md shadow-sm`):**
   - **Linha Superior:**
     - Esquerda: `assets/logo-rodape-tjms.svg` (`h-8`) + pill branca contendo `assets/Logo E-ASP.jpeg` (`h-8`) e rótulo `"Campo"` (`font-headline text-label-md text-primary`).
     - Direita: Botão translúcido (`bg-on-primary/15 hover:bg-on-primary/25`) com ícone `sync` `"Sincronizar Agora"`.
   - **Faixa de Status Offline (`bg-primary-container rounded px-3.5 py-2 flex justify-between`):**
     - Esquerda: ícone `cloud_done` (`text-secondary-container`) + `"Sincronizado para Uso Offline • 5 visitas baixadas"`.
     - Direita: Data (`17/12/2026`, `tabular-nums`).
2. **Área Principal (`p-6 flex flex-col gap-gutter-lg`):**
   - **CTA de Destaque no Topo (Full-Width, `py-3.5 rounded-md bg-primary`):** Ícone `add_location_alt` (`22px`) + `"+ Nova Visita Direta (100% Território)"` (permite abrir formulário em campo sem entrevista prévia no Fórum).
   - **Lista de Cards das Visitas do Dia (`card-action`, `p-5 gap-gutter-md`):**
     - Cada card apresenta círculo numerado `w-9 h-9` (`bg-primary` para pendentes/em andamento; `bg-secondary` para sincronizadas), CNJ (`mono-md`), badge do tipo (`Domiciliar` em `primary-tint`, `Unidade Escolar` em `info-container`, `ILPI` em `tertiary-container`), nome do local/pessoa (`title-md`), endereço (`body-md`), badge de status à direita (`Pendente` em `surface-container`, `Salva Offline` em `warning-container`, `Sincronizada` em `secondary-container`) e rodapé `grid-cols-2` com botões touch-friendly (`py-3`):
       - Esquerda: `directions` `"Abrir Rota"` (secundário branco).
       - Direita: `play_arrow` `"Iniciar Visita"` (`bg-primary`) | `edit_note` `"Continuar Visita"` (`bg-primary`) | `visibility` `"Visualizar Registro"` (outline `border-primary`).

---

### Tela 9 (Tablet/Mobile) — Formulário de Visita em Campo (Offline)
- **Stitch Screen ID:** `node_10163171405286464158` | **Viewport:** `834×1540` (iPad Retrato com rolagem) | **Arquétipo:** C (TJMS Mobile Offline)
- **Perfil:** Técnico Psicossocial em Campo | **Requisitos:** `R10`, `R11`, `R13`, `R18`, `R19`, `RNF-06`, Seção 8.6 de `requisitos.md`

#### Estrutura de Layout e Hierarquia Visual
1. **Cabeçalho Fixo (`sticky top-0 z-20 bg-primary text-on-primary px-6 py-4`):**
   - Esquerda: Botão touch `w-10 h-10 bg-on-primary/15` (`arrow_back`) + `h1` `"Visita em Campo"` (`headline-md`).
   - Direita: Pill verde (`bg-secondary text-on-secondary`, ícone `lock`): `"Modo Offline Ativo • Dados Criptografados"`.
2. **Corpo Rolável (`p-6 flex flex-col gap-gutter-lg pb-28` — margem inferior para não sobrepor ao rodapé fixo):**
   - **Card de Identificação da Diligência (`p-5`):**
     - CNJ + Vara (`font-mono text-title-md`), endereço completo e botão outline `map` `"Abrir Rota no Mapa"`.
     - **Tabs Touch-Friendly (`grid-cols-4 gap-2 pt-2 border-t`):** `Domiciliar` (ativa `bg-primary text-on-primary`) | `Unidade Escolar` | `ILPI / Hospital` | `Rede de Serviços` (`py-3` em todas).
   - **Card 1 — `1. Grupo Familiar Residente`:**
     - Header com botão compacto `bg-primary` `"+ Adicionar Morador"`.
     - Tabela responsiva (`overflow-x-auto`) com 4 colunas: `Nome / Vínculo`, `Idade`, `Escolaridade / Ocupação`, `Renda / Saúde`.
   - **Card 2 — `2. Moradia e Acessibilidade`:**
     - Grupos de botões grandes (`py-3`) de seleção única:
       - `Tipo de Imóvel` (`grid-cols-3`): `Próprio` | `Alugado` (selecionado `border-2 border-primary bg-info-container text-primary`) | `Cedido`.
       - `Habitabilidade` (`grid-cols-3`): `Adequada` (selecionado `border-2 border-secondary bg-secondary-container text-on-secondary-container`) | `Parcial` | `Inadequada`.
       - `Barreiras Arquitetônicas` (`grid-cols-2`): `Sim` | `Não` (selecionado `border-2 border-primary bg-info-container text-primary`).
   - **Card 3 — `3. Território e Rede Socioassistencial`:**
     - Grade `grid-cols-2 gap-gutter-sm` de checkboxes grandes (`p-3.5`, input `w-5 h-5`, cards marcados em `border-primary bg-info-container/40`): `Unidade de Saúde (UBS)`, `Transporte Público`, `CRAS / CREAS`, `Escola Próxima`, `Farmácia`.
     - `<textarea>` livre `"Observações sobre o território e rede de apoio..."`.
   - **Card 4 — `4. Anotações à Mão e Documentos` (`R13`):**
     - **Canvas de Escrita à Mão (`border-2 border-dashed border-outline rounded-md bg-surface-container-low p-4`):** Rótulo `stylus_note` `"Área de Escrita à Mão (Stylus / Touch)"`, botão `bg-primary` `"Converter Caligrafia em Texto"` e área de desenho/texto (`h-24`).
     - **Botão de Captura Facultativa (`w-full py-3.5 border-primary text-primary`):** Ícone `photo_camera` + `"Fotografar Documento (Opcional — salvo direto na Pasta do Caso, fora da galeria)"`.
3. **Rodapé Fixo (`fixed bottom-0 inset-x-0 max-w-[834px] mx-auto bg-surface-container-lowest border-t px-6 py-3 shadow-lg z-20`):**
   - Botão full-width `bg-secondary text-on-secondary py-3.5 rounded-md` (`save`): **"Salvar Visita na Pasta do Caso"**.
   - Legenda obrigatória de segurança (`text-body-sm text-on-surface-variant`): **"Não envia automaticamente ao processo judicial"** *(garantindo a regra `R18`: sincronização envia apenas à Pasta do Caso; a juntada ao eproc ocorre exclusivamente na Tela 7 após assinatura ICP-Brasil)*.

---

## 5. Rastreabilidade de Regras de Negócio (`docs/requisitos.md` v0.4)

A tabela abaixo consolida as regras críticas do documento de requisitos que devem ser rigorosamente preservadas na implementação fiel das 9 telas:

| Requisito / Norma | Regra de Negócio Crítica | Materialização nas Telas do Stitch |
| :--- | :--- | :--- |
| **Escopo do Piloto** | Piloto nas **Varas de Família de Campo Grande/MS** (Guarda, Interdição/Curatela, Filiação Socioafetiva, Alimentos/Gravídicos, Entrevista Psicológica) + teste opcional **100% Território** (entrada manual, sem entrevista no Fórum). | Telas 1, 2, 6, 8 (tags de piloto, filtros de ações, botão `+ Novo Caso Manual (100% Território)` e etapa `Fórum` tachada na Tela 2). |
| **R1 / R8 / R16 (Governança de IA — Res. CNJ 615/2025)** | Uso exclusivamente auxiliar em ambiente institucional fechado, sob revisão humana integral, vedado diagnóstico automatizado e vedada transcrição literal no laudo. | Telas 3 e 7 (badge/banner âmbar `Res. CNJ 615/2025`, quesitos agrupados `R8`, sugestão de síntese sempre editável antes de `Inserir no Laudo`). |
| **R2 / R3 / R7 (Integração eproc/SAJ)** | Busca automática de processos correlatos por CPF, telefones/endereços mais recentes e cabeçalhos pré-preenchidos separados para **Serviço Social** e **Psicologia**. | Telas 2, 3, 4, 5 e 7 (alerta de processos correlatos, card `Dados Pré-Preenchidos`, cabeçalhos automáticos com `CRESS`/`CRP`). |
| **R4 (WhatsApp Institucional)** | Envio **exclusivo às partes** (nunca a advogados), com os 2 modelos oficiais (Individual e Conjunto AS + Psicologia, com Criança/Adolescente e orientações de acesso ao Fórum) e certidão automática nos autos. | Tela 4 (aviso ético, seletor de modalidade, checkboxes dos profissionais, preview fiel do texto oficial e status/certidão) + Tela 3 (timeline). |
| **R5 / R17 / RNF-04 (Motor AIA — Zero Áudio Persistente)** | Transcrição facultativa em tempo real e ditado por voz reutilizando o motor do **Projeto AIA/STI**, com **proibição técnica de gravação persistente de áudio**, consentimento prévio da parte e transferência manual de trechos. | Tela 5 (pill e banner de transcrição sem gravação, botão `Pausar / Encerrar`, botão `Copiar trecho para o campo`, rodapé de descarte em tempo real) + Tela 7 (`Ditar por Voz`). |
| **R6 (Motor de Formulários Modulares)** | Roteiros distintos (SS e Psicologia), ordenação flexível (drag & drop), sem obrigatoriedade bloqueante, campos híbridos (`☐` + texto livre ilimitado), múltiplos entrevistados, blocos condicionais e Bloco Final livre. | Tela 5 (seletor de perfil de entrevistado, sidebar de blocos reordenáveis + toggle de condicionais, questões híbridas e Bloco Final de Observações Técnicas). |
| **R10 / R11 / R12 / R13 / RNF-06 (App Mobile Offline)** | Roteirização configurável não obrigatória (Web), operação 100% offline criptografada em tablet/smartphone, 4 tipos de visita (Domiciliar, Escolar, ILPI/Hospital, Rede), escrita à mão convertida em texto e fotos facultativas isoladas da galeria pessoal. | Telas 6, 8 e 9 (mapa + lista reordenável, selo `Modo Offline Ativo • Dados Criptografados`, tabs touch-friendly, canvas stylus e botão de foto fora da galeria). |
| **R15 / R19 (Sigilo, Compartilhamento e Afastamentos)** | Acesso individual exclusivo à Pasta do Caso (com compartimento exclusivo do psicólogo — Res. CFP 01/2009); compartilhamento apenas mediante **autorização expressa granular** com auditoria e revogação; Coordenadoria sem acesso ao conteúdo técnico; redistribuição por afastamento **sem reaproveitamento** de procedimentos anteriores; guarda segura sem expurgo automático no piloto. | Tela 1 (banner de sigilo da Coordenadoria + modal de redistribuição com aviso obrigatório âmbar) e Tela 3 (badge `Pasta Privada`, card `Controle de Acesso e Compartilhamento` com log e botão `Revogar acesso`). |
| **R16 / R18 / RNF-05 (Laudos Oficiais e Fim do SICOP)** | Modelos oficiais separados (**Laudo Social** e **Laudo Psicológico Res. CFP 06/2019**), cronologia automática, notas de rodapé em todos os itens, numeração fracionada (`Página 1 de N`), validade temporal, assinatura qualificada **ICP-Brasil** e envio ao eproc somente após clique explícito (substituindo o SICOP). | Tela 7 (seletor SS/Psicologia, folha A4 oficial com logo TJMS, notas de rodapé `[1]`, paginação `1 de 4` e CTA verde `Assinar (ICP-Brasil) e Concluir/Enviar ao eproc`) + Tela 9 (rodapé `Não envia automaticamente ao processo judicial`). |
| **RNF-03 / RNF-07 (Ética e Acessibilidade)** | Vedação absoluta à gestão algorítmica punitiva (Res. CNJ 667/2025) e conformidade com acessibilidade digital (WCAG AA / LBI / Res. CFESS 1.114/2025). | Todo o Design System: contraste WCAG AA, foco visível (`focus-visible:outline-tertiary`), semântica ARIA (`role`, `aria-label`, `aria-modal`, `aria-selected`), `Indicadores Agregados` sem ranking punitivo individual. |

---

## 6. Notas de Consistência para a Futura Implementação
1. **Unificação das Abas da Pasta do Caso (Telas 3 e 4):** A Tela 3 exibe 6 abas (`Visão Geral e Dados Colaterais`, `Agendamentos (WhatsApp)`, `Entrevistas`, `Visitas e Campo`, `Anexos e Registro Documental`, `Laudo Oficial`), enquanto a Tela 4 omitiu a aba `Anexos e Registro Documental` por brevidade de protótipo. Na implementação, manter sempre as **6 abas completas** em todas as subvisões da Pasta do Caso.
2. **Parametrização por Profissão (SS × Psicologia):** A maioria dos exemplos no Stitch está populada com a persona de Serviço Social (`Franciany Carvalho • CRESS/MS 1234`, avatar `bg-secondary`). Ao alternar para Psicologia (`CRP`, avatar `bg-tertiary`), adaptar automaticamente: (a) campos extras do cabeçalho (Requisitante, Finalidade, Estagiária supervisionada); (b) compartimento exclusivo de instrumentos de avaliação psicológica na Pasta do Caso; (c) roteiros de Adulto e Criança/Adolescente; e (d) modelo `Laudo Psicológico (Res. CFP 06/2019)` com seções `1 – IDENTIFICAÇÃO` a `5 – CONCLUSÃO` e cláusula obrigatória de validade temporal.
3. **Atendimento Remoto (Teams):** Na Tela 5, ao selecionar modalidade remota, exibir lembrete discreto de identificação profissional (`CRESS`/`CRP`) e orientação de local reservado (Art. 6º Res. CFESS nº 1.114/2025).
