# Projeto CLIC

CLIC (Computer Literacy Integrated into the Curriculum) — iniciativa do Transformative Learning
Technologies Lab (TLTL) da Universidade de Columbia. Plataforma para professores do Ensino
Fundamental de escolas públicas criarem sequências didáticas e artefatos computacionais
(chatbots, visualizações dinâmicas) alinhados à BNCC, sem precisar programar.
Base pedagógica: construcionismo e letramento computacional.

## Arquitetura
Headless CMS híbrido: WordPress (PHP/MySQL) no back-end + Vue 3, TypeScript, Vite e Pinia no front.
- Comunicação via API centralizada; autenticação com `X-WP-Nonce`; erros 401/403 tratados globalmente.

### Front-end: `clic-frontend-workspace` (monorepo, npm workspaces)
- `@clic/shared`: componentes globais, motor de i18n, utilitários de API e telemetria.
- `apps/`: SPAs `chatbot` (Novelo; a v1 foi substituída e está na tag `chatbot-v1-final`),
  `graph-builder` e `emoji-coder`. Todas multi-idioma, com múltiplos entrypoints no Vite
  (`editor`, `runtime`, `replay`). O modo `form` (`/app/{slug}/form/{token}`) não tem
  entrypoint próprio: o core carrega o `runtime`, que detecta a rota.

### Back-end: plugins WordPress (repositórios separados)
- `clic-core`: tabelas customizadas (`projects`, `forms` etc.), REST API em `/wp-json/clic/v1/`
  e roteador dinâmico (lê o `manifest.json` do Vite e injeta o entrypoint de `/app/{slug}/{mode}`).
  - Schema versionado: ao alterar uma tabela em `includes/install.php`, suba `CLIC_CORE_DB_VERSION`
    no mesmo arquivo; o `dbDelta` roda sozinho na primeira requisição após a publicação.
  - `mu-plugins/clic-rest-lean.php`: não carrega plugins sem uso nas rotas `clic/v1` e `clic-auth/v1`.
    Não é carregado a partir do plugin: em produção é **copiado à mão** para `wp-content/mu-plugins/`
    (no local é um symlink). Ao instalar um plugin novo, avalie se ele entra na lista.
- `clic-auth`: sessão, cookies e login via REST.
- `clic-{app}`: empacota e serve cada app.
- `clic-class-manager`: gestão de turmas e alunos.
- `clic-admin-analytics`: monitoramento da plataforma para prevenir problemas (código-fonte Vue em `admin-app/`).
- `clic`: tema customizado que amarra a plataforma.

Os plugins não estão neste repositório. Os builds (`dist`) de cada app são gerados aqui e
empacotados no plugin correspondente; nunca edite um `dist` diretamente.

## Regras
1. **JSON limpo:** o JSON de `getProjectData()` é a fonte da verdade e deve ser 100% portável.
   Nunca salve nele dados de infraestrutura (URLs de compartilhamento, tokens, ID do banco).
   Isso fica no Pinia/refs ou nas tabelas do WP.
2. **Sem suposições:** leia os arquivos envolvidos (componentes, stores, rotas, endpoints)
   antes de propor qualquer mudança. Se algo estiver fora deste repositório (ex.: plugins WP),
   pergunte em vez de supor como está escrito.
3. **Consistência do monorepo:** soluções para um app devem servir aos outros ou ser
   extraídas para `@clic/shared`.
4. **i18n obrigatório:** nunca escreva texto visível ao usuário direto no código.
   Use `t('app.feature.chave')`. Ao final, liste as chaves novas com o valor em pt-br.
5. **Planos:** para features ou refatorações, o plano deve cobrir: pacotes afetados,
   impacto no JSON/Pinia (respeitando a regra 1), eventos de telemetria e impacto no replay
   (regra 6), mudanças em APIs ou props, e se é preciso nova rota REST ou mudança nas
   tabelas do `clic-core`. Aguarde aprovação antes de implementar.
6. **Session replay:** toda ferramenta deve permitir reconstruir a sessão do aluno só pelos
   logs (Frame Zero `project_loaded` + eventos em ordem; referência: `emoji-coder/src/replay`).
   Mudanças no JSON passam por actions de store com `history`, nunca por mutação direta.
   Estado fora do Pinia (ex.: Blockly) e ações sem mutação (executar, navegar) são logados
   via `telemetryService`, com payload JSON autossuficiente e determinístico. Não logue eventos
   contínuos (hover, arraste, cada tecla). Nomes e payloads de eventos são contrato com os
   logs gravados: se mudarem, o replay mantém compatibilidade com o formato antigo.
7. **Ícones:** na interface, use sempre `@lucide/vue` ou um SVG. Nunca coloque emojis
   direto no HTML/template, para garantir consistência entre navegadores.
8. **Guias:** cada app tem guias para professores em `apps/<app>/docs/<locale>/` (Markdown → páginas
   estáticas no build; detalhes em `packages/shared/build/docs/README.md`). Mudança visível no app
   atualiza o guia no mesmo commit; capturas desatualizadas são apontadas para o usuário refazer.
   Os `#id` das seções saem dos títulos e podem estar colados no site: não renomeie títulos de guias
   publicados sem avisar.

## Versões
- **Versão do app** (`version` no `package.json` de cada app): sobe a cada publicação em produção, com
  `npm version patch|minor|major -w apps/<app>` (correção / recurso novo / mudança de formato ou troca grande).
  O build grava a versão, o commit (com `+` se havia alterações não commitadas) e a data no modal de Info,
  no `dist/version.json` e no `project_loaded` da telemetria (`packages/shared/build/appBuildInfo.ts`).
  Publique builds feitos de um commit limpo (passo a passo em "Publicação").
- **Versão do projeto** (`meta.version` no JSON): só muda quando o formato do JSON muda, junto com uma migração.

## Publicação
Um app por vez. `<app>` é o nome da pasta em `apps/` (`chatbot`, `graph-builder`, `emoji-coder`).
1. **Mudanças:** commits normais, já revisados.
2. **Versão:** `npm version patch|minor|major -w apps/<app>`, comparando com a tag da última versão
   publicada (`git log <app>-vX.Y.Z..HEAD -- apps/<app> packages/shared`). Mudanças no `@clic/shared`
   contam para todos os apps que as usam.
3. **Release:** commit próprio `chore(<app>): release x.y.z` e tag anotada
   `git tag -a <app>-vx.y.z -m "<app> x.y.z"`. A tag precisa ser anotada para o Sync do VS Code
   enviá-la (`git.followTagsWhenSync`).
4. **Build:** `npm run build -w apps/<app>` com o repositório limpo. O `dist/version.json` não pode
   ter `+` no commit.
5. **Teste local:** copiar o `dist` para o plugin `clic-<app>` do WordPress local e conferir o app.
6. **Produção:** apagar a pasta `dist` inteira do plugin e enviar a nova. Conferir
   `https://clic.tltlab.org/wp-content/plugins/clic-<app>/dist/version.json`.
7. **Plugin:** no repositório do plugin, `git add -A dist` (o `-A` registra os arquivos removidos) e
   `git commit -m "build: <App> x.y.z (workspace <commit>, tag <app>-vx.y.z)"`.
8. **Push:** dos dois repositórios, com o Sync do VS Code. Pelo terminal, `git push --follow-tags`.
   No workspace, conferir com `git ls-remote --tags origin` se a tag nova chegou.

Correções só de texto nos guias podem ser publicadas sem release do app: passo a passo no
README dos guias.

## Git
- Commits no padrão Conventional Commits (`feat(app): ...`, `fix(shared): ...`), em inglês.
  Título sempre; corpo com detalhes só quando for importante dar mais contexto.
- Não inclua `Co-Authored-By` nem outras linhas de atribuição em commits e PRs.
