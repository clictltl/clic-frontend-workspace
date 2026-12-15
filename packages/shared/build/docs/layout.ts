import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { icons } from './icons.ts';

/**
 * Visual da página dos guias: o esqueleto do HTML (aqui), o CSS (page.css), o script (page.js) e os ícones.
 * O gerador (../appDocs.ts) converte o Markdown e entrega os dados prontos; mudanças de visual e de
 * layout ficam nesta pasta e valem para todos os apps.
 */

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));
// Lidos a cada página: no dev, mudanças no visual aparecem ao recarregar
const pageCss = () => readFileSync(here('./page.css'), 'utf8');
const pageJs = () => readFileSync(here('./page.js'), 'utf8');

/**
 * Links relativos, para funcionar em qualquer domínio ou subpasta do site. A página fica em
 * /app/{slug}/docs/<locale>/<guia>.html (o atalho /app/{slug}/guide redireciona para lá).
 */
const APP_PATH = '../../';
const SITE_PATH = '../../../../';

export const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export interface TocEntry { level: number; id: string; text: string }

/** Pedaços de HTML que o gerador insere no meio do texto convertido do Markdown. */
export const markup = {
  /** Ícone de link no fim dos títulos ## e ### */
  anchor: (id: string, label: string) =>
    `<a class="anchor" href="#${id}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">${icons.link}</a>`,
  /** Tabelas largas rolam de lado */
  tableOpen: '<div class="table-wrap"><table>\n',
  tableClose: '</table></div>\n',
  /** Imagens dentro de tabelas (blocos, exemplos): as capturas são feitas com zoom */
  tableImageScale: 0.5
};

export interface LayoutData {
  locale: string;
  guide: string;
  app: { name: string; slug: string; version: string };
  title: string;
  description?: string;
  /** Se há ícone da aba (docs/assets/app-icon.png, o mesmo ícone do app) */
  icon?: boolean;
  /** Texto do guia já convertido para HTML */
  content: string;
  toc: TocEntry[];
  /** Idiomas e guias que existem (os links do cabeçalho só aparecem quando há outro) */
  locales: string[];
  guides: string[];
  updated?: Date;
  /** Só no dev: problemas da conferência */
  issues?: { errors: string[]; warnings: string[] };
  /** Textos fixos no idioma da página (chaves docs.* e header.made_by do @clic/shared) */
  t: (key: string, params?: Record<string, string>) => string;
  /** Endereço de um arquivo de docs/assets/ (fonte, logos), relativo à página e com ?v=<hash> */
  asset: (name: string) => string;
}

const languageName = (code: string) => {
  try {
    return new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code;
  } catch {
    return code;
  }
};

// Caixa de problemas na pré-visualização (dev). Texto para quem escreve o guia, nunca publicado.
function devIssues(issues?: LayoutData['issues']): string {
  if (!issues || (issues.errors.length === 0 && issues.warnings.length === 0)) return '';
  const items = [
    ...issues.errors.map((m) => `<li class="error">${escapeHtml(m)}</li>`),
    ...issues.warnings.map((m) => `<li>${escapeHtml(m)}</li>`)
  ];
  return `<div class="dev-issues"><strong>Conferência do guia (só na pré-visualização): ${issues.errors.length} erro(s), ${issues.warnings.length} aviso(s)</strong><ul>${items.join('')}</ul></div>\n`;
}

/** Página completa de um guia: cabeçalho, sumário, texto e rodapé. */
export function renderLayout(d: LayoutData): string {
  const { t, app } = d;

  // Cabeçalho: idioma e o outro guia só aparecem quando existem
  const actions: string[] = [];
  for (const other of d.locales.filter((l) => l !== d.locale)) {
    const name = escapeHtml(languageName(other));
    actions.push(`<a class="action-btn" href="../${other}/${d.guide}.html" hreflang="${other}" lang="${other}" title="${name}">${icons.languages}<span class="label">${name}</span></a>`);
  }
  const otherGuide = d.guides.find((g) => g !== d.guide);
  if (otherGuide) {
    const label = escapeHtml(t(otherGuide === 'quick-guide' ? 'docs.quick_guide' : 'docs.full_guide'));
    actions.push(`<a class="action-btn" href="${otherGuide}.html" title="${label}">${icons.bookOpen}<span class="label">${label}</span></a>`);
  }
  // Imprimir: abre a janela de impressão do navegador (que oferece "Salvar como PDF"); o clique fica no page.js
  const print = escapeHtml(t('docs.print'));
  const preparing = escapeHtml(t('docs.preparing_print'));
  actions.push(`<button type="button" class="action-btn" data-print="${preparing}" title="${print}">${icons.printer}<span class="label">${print}</span></button>`);
  // Aberto pelo botão "Guia" do app, o page.js troca para "Voltar ao app", que fecha a aba
  const openApp = escapeHtml(t('docs.open_app', { app: app.name }));
  const backToApp = escapeHtml(t('docs.back_to_app', { app: app.name }));
  actions.push(`<a class="action-btn primary" href="${APP_PATH}editor" title="${openApp}" data-back-to-app="${backToApp}">${icons.play}${icons.arrowLeft}<span class="label">${openApp}</span></a>`);

  const tocLabel = escapeHtml(t('docs.toc'));
  const toc = d.toc.length === 0 ? '' : `<nav class="toc" aria-label="${tocLabel}">
<details open><summary>${icons.listTree}<span>${tocLabel}</span>${icons.chevronDown}</summary>
<ol>
${d.toc.map((e) => `<li class="level-${e.level}"><a href="#${e.id}">${escapeHtml(e.text)}</a></li>`).join('\n')}
</ol>
</details>
</nav>`;

  // Versão e data: no rodapé da tela e, na impressão, no topo da primeira página
  const versionLine = [`${escapeHtml(app.name)} ${escapeHtml(app.version)}`];
  if (d.updated) versionLine.push(escapeHtml(t('docs.updated', { date: new Intl.DateTimeFormat(d.locale).format(d.updated) })));
  const footer = [...versionLine, `<a href="${SITE_PATH}">CLIC</a>`];
  const description = d.description ? `\n<meta name="description" content="${escapeHtml(d.description)}">` : '';
  // Ícone da aba: o mesmo do app, para reconhecer o guia ao lado do editor
  const icon = d.icon
    ? `\n<link rel="icon" type="image/png" href="${d.asset('app-icon.png')}">\n<link rel="apple-touch-icon" href="${d.asset('app-icon.png')}">`
    : '';

  return `<!DOCTYPE html>
<html lang="${escapeHtml(d.locale)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(d.title)}</title>${description}${icon}
<style>
${pageCss().replace(/\.\.\/assets\/([\w.-]+)/g, (_, name) => d.asset(name))}</style>
</head>
<body>
<header class="doc-header">
<div class="brand-card">
<img class="app-logo" src="${d.asset('app-logo.svg')}" alt="${escapeHtml(app.name)}">
<span class="made-by"><span class="made-by-text">${escapeHtml(t('header.made_by'))}</span><a href="${SITE_PATH}"><img class="clic-logo" src="${d.asset('logo-clic.svg')}" alt="CLIC"></a></span>
</div>
<p class="print-meta">${versionLine.join(' · ')}</p>
<nav class="doc-actions">
${actions.join('\n')}
</nav>
</header>
<div class="doc-layout">
${toc}
<main class="doc">
${devIssues(d.issues)}${d.content}</main>
</div>
<footer class="doc-footer">${footer.join(' · ')}</footer>
<script>
${pageJs()}</script>
</body>
</html>
`;
}
