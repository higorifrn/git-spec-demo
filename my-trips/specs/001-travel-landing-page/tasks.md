# Tasks: Travel Landing Page MVP

**Input**: Design documents from `/specs/001-travel-landing-page/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Inicializar o projeto Next.js, estrutura de arquivos e dependências para o MVP.

- [ ] T001 [P] Inicializar projeto Next.js TypeScript e criar `package.json`, `tsconfig.json`, `next.config.js`
- [ ] T002 [P] Adicionar dependências principais em `package.json` (`next`, `react`, `react-dom`, `typescript`)
- [ ] T003 [P] Criar diretórios iniciais: `components/`, `pages/`, `data/`, `public/assets/`
- [ ] T004 Criar arquivo de dados mock `data/trips.ts` com estrutura vazia (esqueleto)
- [ ] T005 [P] Configurar lint/format: adicionar `eslint` e `prettier` config files (`.eslintrc.json`, `.prettierrc`)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Implementar componentes reutilizáveis e dados iniciais que bloqueiam a implementação das user stories.

- [ ] T006 [P] Implementar `components/SiteLayout.tsx` (estrutura de layout e SEO base)
- [ ] T007 [P] Implementar `components/TripCard.tsx` (cartão com imagem, título e excerpt) — `components/TripCard.tsx`
- [ ] T008 [P] Implementar `components/PhotoGallery.tsx` (galeria responsiva com legendas) — `components/PhotoGallery.tsx`
- [ ] T009 [P] Preencher `data/trips.ts` com 3-6 viagens mock focadas em cidades do Nordeste do Brasil (`data/trips.ts`)
- [ ] T010 [P] Criar `components/Carousel.tsx` para uso na home (3 itens) — `components/Carousel.tsx`

**Checkpoint**: Após completar esta fase, todas as páginas podem consumir componentes e dados mock.

---

## Phase 3: User Story 1 - Discover recent trips (Priority: P1) 🎯 MVP

**Goal**: Home com carrossel das últimas três viagens e destaque para a última viagem.

**Independent Test**: Abrir `pages/index.tsx` e confirmar que o carrossel mostra as três viagens mais recentes e que existe um destaque abaixo para a viagem mais recente.

- [ ] T011 [US1] Implementar `pages/index.tsx` com o `Carousel` e a seção de destaque para a viagem mais recente — `pages/index.tsx`
- [ ] T012 [US1] Conectar `Carousel` a `data/trips.ts` para selecionar as 3 viagens mais recentes — `pages/index.tsx`
- [ ] T013 [US1] Implementar a seção de destaque (cover image, título, resumo, link para detalhe) — `pages/index.tsx`
- [ ] T014 [US1] Adicionar estilos responsivos para o layout da home — `styles/home.module.css` ou `styles/globals.css`

---

## Phase 4: User Story 2 - Browse all completed trips (Priority: P2)

**Goal**: Página `/viagens` listando todas as viagens com imagem e trecho inicial da descrição.

**Independent Test**: Abrir `pages/viagens.tsx` e verificar a lista ordenada do mais novo para o mais antigo, cada item com imagem e excerpt.

- [ ] T015 [US2] Implementar `pages/viagens.tsx` que renderiza uma lista de `TripCard` ordenada do mais novo para o mais antigo — `pages/viagens.tsx`
- [ ] T016 [US2] Integrar `TripCard` com dados de `data/trips.ts` e link para `/viagens/[slug]` — `components/TripCard.tsx`
- [ ] T017 [US2] Implementar paginação simples ou carregamento incremental se necessário (opcional) — `pages/viagens.tsx`

---

## Phase 5: User Story 3 - View trip photo galleries (Priority: P2)

**Goal**: Página de detalhe da viagem com narrativa e galeria de fotos com legendas.

**Independent Test**: Abrir `pages/viagens/[slug].tsx` e verificar a galeria com legendas e a narrativa completa.

- [ ] T018 [US3] Implementar rota dinâmica `pages/viagens/[slug].tsx` exibindo título, data, descrição completa e `PhotoGallery` — `pages/viagens/[slug].tsx`
- [ ] T019 [US3] Conectar a galeria com `data/trips.ts` para exibir fotos e legendas na ordem correta — `components/PhotoGallery.tsx`
- [ ] T020 [US3] Lidar com caso de viagem sem fotos (mostrar mensagem/placeholder) — `pages/viagens/[slug].tsx`

---

## Phase 6: User Story 4 - Contact the site owner (Priority: P3)

**Goal**: Página de contato com forma de contato acessível (mailto ou formulário simples).

**Independent Test**: Abrir `pages/contato.tsx` e verificar a presença de pelo menos um método de contato.

- [ ] T021 [US4] Implementar `pages/contato.tsx` contendo informações de contato (email) e/ou formulário simples — `pages/contato.tsx`
- [ ] T022 [US4] Validar acessibilidade do formulário e estados de sucesso/erro (frontend) — `pages/contato.tsx`

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Documentação, qualidade, acessibilidade e entrega.

- [ ] T023 [P] Adicionar `README.md` com Quickstart e instruções de deploy — `README.md`
- [ ] T024 [P] Documentar fontes de imagens e créditos em `public/assets/credits.md` — `public/assets/credits.md`
- [ ] T025 [P] Executar verificação de acessibilidade e correções (WCAG basics) — `components/*`, `pages/*`
- [ ] T026 [P] Testes de smoke (render pages) e verificação manual das user stories — `tests/` (opcional)

---

## Dependencies & Execution Order

- Phase 1 → Phase 2 → Phase 3/4/5 (podem rodar em paralelo após Foundation) → Phase 6 → Phase 7
- Dentro de cada story: Models/data → Components → Pages → Styles → Tests

## Parallel Opportunities

- `T001`, `T002`, `T003`, `T005` podem ser executadas em paralelo por diferentes desenvolvedores.
- Implementação de componentes (`T006`-`T010`) pode ser paralelizada.
- Páginas de user stories (US1, US2, US3) podem ser desenvolvidas em paralelo após Phase 2.

## Independent Test Criteria (por user story)

- US1: `pages/index.tsx` mostra 3 itens no `Carousel` e título/resumo do destaque. (Manual)
- US2: `pages/viagens.tsx` lista viagens com imagem e excerpt, ordenadas do mais novo.
- US3: `pages/viagens/[slug].tsx` exibe galeria com legendas e narrativa completa.
- US4: `pages/contato.tsx` oferece pelo menos um método de contato funcional.

## Suggested MVP Scope

- Entregar apenas US1 (Home com carousel + destaque) como MVP mínimo para demonstração.

## Implementation Strategy

1. Completar Phase 1 e Phase 2 (blocking). 2. Entregar US1 como MVP. 3. Depois entregar US2 e US3 em paralelo. 4. Finalizar US4 e Phase 7.

---

## Task Counts & Summary

- Total tasks: 26
- Tasks per story: US1:4, US2:3, US3:3, US4:2, Setup/Foundation/Polish:14
- Parallel opportunities: Muitos componentes e setup tasks marcados `[P]`


**Generated by**: `/speckit.tasks` workflow
