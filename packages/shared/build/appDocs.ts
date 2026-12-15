import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import type { Plugin } from 'vite';
import ptBR from '../src/i18n/locales/pt-BR.ts';
import en from '../src/i18n/locales/en.ts';
import { markup, renderLayout, type TocEntry } from './docs/layout.ts';

/**
 * Guias das ferramentas (documentação para professores), escritos em Markdown no próprio app.
 * - Fonte: apps/<app>/docs/<locale>/<guia>.md (guide.md, quick-guide.md) e as imagens em docs/<locale>/img/.
 * - Dados do app (nome, slug da rota, logo e, opcional, ícone da aba): campo "clicDocs" do package.json do app;
 *   versão: "version". Ícone da aba: public/pwa-192x192.png (o mesmo do app), se não houver "icon".
 * - build: gera docs/<locale>/<guia>.html, as imagens e docs/assets/ (fonte e logos) no dist.
 *   Página estática, sem o JS do app. O visual (esqueleto do HTML, CSS, script, ícones) fica em build/docs/.
 * - Em produção o clic-core serve dist/docs/ em /app/{slug}/docs/ (o atalho /app/{slug}/guide redireciona
 *   para lá). Fora o .html, tudo vai com cache de 1 ano: imagens, fonte e logos são pedidos com ?v=<hash>.
 * - dev: serve as mesmas páginas em {base}docs/..., geradas a cada acesso (pré-visualização).
 * - offline (single-file): não gera nada.
 * - docsOnly (comandos docs:dev e docs:build, via docsConfig.ts): só os guias, sem o app.
 *   No build, regrava apenas dist/docs/ e não mexe no resto do dist.
 */
const DOCS_DIR = 'docs';
const ASSETS = 'assets';
const GUIDES = ['guide', 'quick-guide'];
/** Pastas de idioma: ll ou ll-RR (pt-BR, en, es-ES); o atalho /guide do clic-core só encontra esse formato */
const LOCALE_DIR = /^[a-z]{2}(-[A-Z]{2})?$/;
/** Imagens devem ser .webp (menores; cada imagem passa pelo PHP na primeira visita) */
const PREFER_WEBP = ['png', 'jpg', 'jpeg', 'gif'];

const MIME: Record<string, string> = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml',
  woff2: 'font/woff2'
};

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export interface DocsAppInfo { name: string; slug: string; logo: string; version: string; /** Ícone da aba (opcional) */ icon?: string }
export interface DocMeta { title?: string; description?: string }
interface DocFile { path: string; source: string }
interface PageContext {
  locale: string;
  guide: string;
  app: DocsAppInfo;
  /** Outros idiomas e guias que existem, para os links do cabeçalho */
  locales: string[];
  guides: string[];
  updated?: Date;
  /** Pasta do .md, para ler o tamanho e a versão (?v=) das imagens */
  dir?: string;
  /** Fonte e logos (nome em docs/assets/ -> arquivo de origem), para a versão (?v=) */
  assets?: Record<string, string>;
  /** Só no dev: problemas encontrados pela conferência, mostrados no topo da página */
  issues?: { errors: string[]; warnings: string[] };
}

// --- Textos fixos da página (regra 4): chaves docs.* e header.made_by do @clic/shared ---
const MESSAGES: Record<string, any> = { 'pt-BR': ptBR, en };
function t(locale: string, key: string, params: Record<string, string> = {}): string {
  const lookup = (messages: any) => key.split('.').reduce((node, part) => node?.[part], messages);
  const text: string = lookup(MESSAGES[locale]) ?? lookup(ptBR) ?? key;
  return text.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? '');
}

/** Bloco de metadados no topo do .md: linhas `chave: valor` entre `---`. */
export function parseFrontMatter(source: string): { meta: DocMeta & Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  if (!match) return { meta: {}, body: source };
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const sep = line.indexOf(':');
    if (sep > 0) meta[line.slice(0, sep).trim()] = line.slice(sep + 1).trim();
  }
  return { meta, body: source.slice(match[0].length) };
}

/** Endereço da seção a partir do título: "A área de execução" -> "a-area-de-execucao". */
export function slugify(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'secao';
}

/** Largura e altura de um WebP, PNG ou GIF, lidas do cabeçalho; null para outros formatos. */
export function imageSize(buf: Buffer): { width: number; height: number } | null {
  const ascii = (start: number, end: number) => buf.toString('ascii', start, end);
  if (buf.length >= 30 && ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') {
    const chunk = ascii(12, 16);
    if (chunk === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === 'VP8L') {
      const bits = buf.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
    if (chunk === 'VP8X') return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
    return null;
  }
  if (buf.length >= 24 && buf.readUInt32BE(0) === 0x89504e47 && ascii(12, 16) === 'IHDR') {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.length >= 10 && ascii(0, 4) === 'GIF8') return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  return null;
}

/** Versão de um arquivo para o ?v= (muda só quando o conteúdo muda). */
const contentHash = (buf: Buffer) => createHash('sha256').update(buf).digest('hex').slice(0, 10);
/** Endereço do arquivo com ?v=<hash>; sem o arquivo, o endereço como está (a conferência aponta o erro). */
function versioned(url: string, file: string): { url: string; buf?: Buffer } {
  if (!existsSync(file)) return { url };
  const buf = readFileSync(file);
  return { url: `${url}?v=${contentHash(buf)}`, buf };
}

// HTML cru desligado: o Markdown não consegue inserir HTML na página
function createMarkdown(): MarkdownIt {
  const md = new MarkdownIt({ html: false, linkify: true });

  // Títulos ## e ###: id único (para o sumário e os links de seção); imagens: tamanho, ?v= e carregamento
  md.core.ruler.push('clic_docs', (state) => {
    const env = state.env as { toc: TocEntry[]; dir?: string };
    const used = new Map<string, number>();
    let inTable = false;
    let images = 0;
    state.tokens.forEach((token, i) => {
      if (token.type === 'table_open') inTable = true;
      if (token.type === 'table_close') inTable = false;
      if (token.type === 'heading_open' && (token.tag === 'h2' || token.tag === 'h3')) {
        const text = (state.tokens[i + 1].children ?? [])
          .filter((c) => c.type === 'text' || c.type === 'code_inline').map((c) => c.content).join('').trim();
        const base = slugify(text);
        const count = (used.get(base) ?? 0) + 1;
        used.set(base, count);
        const id = count === 1 ? base : `${base}-${count}`;
        token.attrSet('id', id);
        env.toc.push({ level: Number(token.tag[1]), id, text });
      }
      if (token.type === 'inline') {
        for (const child of token.children ?? []) {
          if (child.type !== 'image') continue;
          const src = child.attrGet('src') ?? '';
          if (env.dir && !/^([a-z]+:|\/)/i.test(src)) {
            const { url, buf } = versioned(src, join(env.dir, decodeURIComponent(src)));
            child.attrSet('src', url);
            // Tamanho no HTML: o espaço fica reservado antes de a imagem chegar (a página não pula,
            // e um link com #secao para no lugar certo mesmo com as imagens ainda carregando)
            const size = buf && imageSize(buf);
            if (size) {
              const scale = inTable ? markup.tableImageScale : 1;
              child.attrSet('width', String(Math.round(size.width * scale)));
              child.attrSet('height', String(Math.round(size.height * scale)));
            }
          }
          // Em produção cada imagem passa pelo PHP: a primeira (perto do topo) carrega na hora; as outras
          // só quando chegam perto da tela. A impressão carrega todas antes (page.js).
          if (images++ === 0) child.attrSet('fetchpriority', 'high');
          else {
            child.attrSet('loading', 'lazy');
            child.attrSet('decoding', 'async');
          }
        }
      }
    });
  });

  // Ícone de link da seção no fim dos títulos ## e ###
  md.renderer.rules.heading_close = (tokens, idx, options, env, self) => {
    const open = tokens[idx - 2];
    const id = open?.attrGet('id');
    if (!id) return self.renderToken(tokens, idx, options);
    return `${markup.anchor(id, env.labels.sectionLink)}</${tokens[idx].tag}>\n`;
  };

  md.renderer.rules.table_open = () => markup.tableOpen;
  md.renderer.rules.table_close = () => markup.tableClose;

  // Links externos abrem em outra aba
  const defaultLink = md.renderer.rules.link_open ?? ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const href = tokens[idx].attrGet('href') ?? '';
    if (/^https?:\/\//.test(href)) {
      tokens[idx].attrSet('target', '_blank');
      tokens[idx].attrSet('rel', 'noopener noreferrer');
      // Na impressão o endereço aparece ao lado do texto, menos quando o texto já é o endereço
      if (tokens[idx + 1]?.type === 'text' && tokens[idx + 2]?.type === 'link_close' && tokens[idx + 1].content === href) {
        tokens[idx].attrSet('class', 'bare-link');
      }
    }
    return defaultLink(tokens, idx, options, env, self);
  };
  return md;
}
const markdown = createMarkdown();

/** Página completa de um guia: converte o Markdown e entrega os dados ao layout (docs/layout.ts). */
export function renderDocPage(source: string, ctx: PageContext): string {
  const { meta, body } = parseFrontMatter(source);
  const env = { toc: [] as TocEntry[], dir: ctx.dir, labels: { sectionLink: t(ctx.locale, 'docs.section_link') } };
  const content = markdown.render(body, env);
  return renderLayout({
    locale: ctx.locale,
    guide: ctx.guide,
    app: ctx.app,
    title: meta.title ?? /<h1>(.*?)<\/h1>/.exec(content)?.[1] ?? ctx.app.name,
    description: meta.description,
    icon: Boolean(ctx.assets?.['app-icon.png']),
    content,
    toc: env.toc,
    locales: ctx.locales,
    guides: ctx.guides,
    updated: ctx.updated,
    issues: ctx.issues,
    t: (key, params) => t(ctx.locale, key, params),
    asset: (name) => {
      const file = ctx.assets?.[name];
      return file ? versioned(`../${ASSETS}/${name}`, file).url : `../${ASSETS}/${name}`;
    }
  });
}

// --- Arquivos ---

/** Arquivos da pasta docs: páginas (.md) e imagens, com caminhos relativos a ela (ex.: pt-BR/img/x.png). */
function listDocFiles(docsRoot: string): { pages: DocFile[]; assets: string[] } {
  const pages: DocFile[] = [];
  const assets: string[] = [];
  if (!existsSync(docsRoot)) return { pages, assets };
  const walk = (rel: string) => {
    for (const name of readdirSync(join(docsRoot, rel))) {
      const child = rel ? `${rel}/${name}` : name;
      const full = join(docsRoot, child);
      if (statSync(full).isDirectory()) walk(child);
      else if (name.endsWith('.md')) pages.push({ path: child, source: readFileSync(full, 'utf8') });
      else if (MIME[name.split('.').pop()?.toLowerCase() ?? '']) assets.push(child);
    }
  };
  walk('');
  return { pages, assets };
}

// pt-BR/guide.md -> { locale: 'pt-BR', guide: 'guide', out: 'pt-BR/guide.html' }; outros .md são ignorados
const pageTarget = (path: string) => {
  const match = /^([^/]+)\/([^/]+)\.md$/.exec(path);
  if (!match || !GUIDES.includes(match[2])) return null;
  return { locale: match[1], guide: match[2], out: `${match[1]}/${match[2]}.html` };
};

/** Data do último commit do .md; se ele tem alterações sem commit, a data de modificação do arquivo. */
function updatedAt(file: string): Date {
  const git = (cmd: string) => {
    try {
      return execSync(`git ${cmd} -- "${file}"`, { cwd: dirname(file), stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    } catch {
      return '';
    }
  };
  const committed = git('log -1 --format=%cI');
  if (committed && git('status --porcelain') === '') return new Date(committed);
  return statSync(file).mtime;
}

function readAppInfo(appRoot: string): DocsAppInfo {
  const pkg = JSON.parse(readFileSync(join(appRoot, 'package.json'), 'utf8'));
  const info = pkg.clicDocs;
  if (!info?.name || !info?.slug || !info?.logo) {
    throw new Error(`[clic-app-docs] Falta o campo "clicDocs": { "name", "slug", "logo" } no package.json de ${appRoot}`);
  }
  if (info.icon && !existsSync(join(appRoot, info.icon))) {
    throw new Error(`[clic-app-docs] Ícone do "clicDocs" não encontrado: ${info.icon} (em ${appRoot})`);
  }
  return { name: info.name, slug: info.slug, logo: info.logo, version: pkg.version, icon: info.icon };
}

function renderPage(docsRoot: string, appRoot: string, page: DocFile, pages: DocFile[], issues?: DocCheck): string {
  const target = pageTarget(page.path)!;
  const targets = pages.map((p) => pageTarget(p.path)).filter((p) => p !== null);
  return renderDocPage(page.source, {
    locale: target.locale,
    guide: target.guide,
    app: readAppInfo(appRoot),
    locales: [...new Set(targets.filter((p) => p.guide === target.guide).map((p) => p.locale))],
    guides: GUIDES.filter((g) => targets.some((p) => p.locale === target.locale && p.guide === g)),
    updated: updatedAt(join(docsRoot, page.path)),
    dir: dirname(join(docsRoot, page.path)),
    assets: sharedAssets(appRoot),
    issues: issues && {
      errors: issues.errors.filter((i) => !i.page || i.page === page.path).map(formatIssue),
      warnings: issues.warnings.filter((i) => !i.page || i.page === page.path).map(formatIssue)
    }
  });
}

const DEFAULT_ICON = 'public/pwa-192x192.png';

// Fonte, logos e ícone da aba, em docs/assets/ (compartilhados por todos os idiomas)
function sharedAssets(appRoot: string): Record<string, string> {
  const require = createRequire(import.meta.url);
  const info = readAppInfo(appRoot);
  const assets: Record<string, string> = {
    'rubik.woff2': require.resolve('@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2'),
    'logo-clic.svg': here('../src/assets/logo-clic.svg'),
    'app-logo.svg': join(appRoot, info.logo)
  };
  const icon = join(appRoot, info.icon ?? DEFAULT_ICON);
  if (existsSync(icon)) assets['app-icon.png'] = icon;
  return assets;
}

/** Tudo o que vai para dist/docs/: nome do arquivo (relativo a docs/) e conteúdo. */
export function buildDocs(docsRoot: string, appRoot: string): { fileName: string; source: string | Buffer }[] {
  const { pages, assets } = listDocFiles(docsRoot);
  const files: { fileName: string; source: string | Buffer }[] = [];
  const guides = pages.filter((p) => pageTarget(p.path));
  if (guides.length === 0) return files;
  for (const page of guides) {
    files.push({ fileName: pageTarget(page.path)!.out, source: renderPage(docsRoot, appRoot, page, guides) });
  }
  for (const asset of assets) files.push({ fileName: asset, source: readFileSync(join(docsRoot, asset)) });
  for (const [name, path] of Object.entries(sharedAssets(appRoot))) {
    files.push({ fileName: `${ASSETS}/${name}`, source: readFileSync(path) });
  }
  return files;
}

// --- Conferência ---

/** Problema encontrado num guia: `file` relativo à pasta do app (ex.: docs/pt-BR/guide.md). */
export interface DocIssue { file: string; line?: number; message: string; /** .md a que se refere (relativo a docs/) */ page?: string }
export interface DocCheck { errors: DocIssue[]; warnings: DocIssue[] }

const MAX_IMAGE_KB = 300;
export const formatIssue = (i: DocIssue) => `${i.file}${i.line ? `:${i.line}` : ''}: ${i.message}`;

/**
 * Confere os guias antes de gerar. Erros param o build: pasta de idioma fora do formato, imagem que não
 * existe, link para seção ou guia que não existe, falta de `title`. Avisos não param: imagem sem uso,
 * imagem grande, imagem que não é .webp, falta de `description`.
 */
export function checkDocs(docsRoot: string): DocCheck {
  const { pages, assets } = listDocFiles(docsRoot);
  const errors: DocIssue[] = [];
  const warnings: DocIssue[] = [];
  const used = new Set<string>();

  const analyzed = pages.filter((p) => pageTarget(p.path)).map((page) => {
    const { meta, body } = parseFrontMatter(page.source);
    // Linhas do bloco de metadados, para o número da linha bater com o arquivo
    const offset = page.source.slice(0, page.source.length - body.length).split('\n').length - 1;
    const env = { toc: [] as TocEntry[] };
    const tokens = markdown.parse(body, env);
    const images: { src: string; line: number }[] = [];
    const links: { href: string; line: number }[] = [];
    let line = 0;
    for (const token of tokens) {
      if (token.map) line = token.map[0];
      for (const child of token.children ?? []) {
        if (child.type === 'image') images.push({ src: child.attrGet('src') ?? '', line: offset + line + 1 });
        if (child.type === 'link_open') links.push({ href: child.attrGet('href') ?? '', line: offset + line + 1 });
      }
    }
    return { page, target: pageTarget(page.path)!, meta, ids: new Set(env.toc.map((e) => e.id)), images, links };
  });

  for (const doc of analyzed) {
    const file = `${DOCS_DIR}/${doc.page.path}`;
    const issue = (message: string, line?: number): DocIssue => ({ file, line, message, page: doc.page.path });
    if (!LOCALE_DIR.test(doc.target.locale)) {
      errors.push(issue(`pasta de idioma fora do formato ll ou ll-RR: ${doc.target.locale} (ex.: pt-BR, en, es-ES)`));
    }
    if (!doc.meta.title) errors.push(issue('falta o "title" no bloco de metadados (--- no topo do arquivo)', 1));
    if (!doc.meta.description) warnings.push(issue('falta a "description" no bloco de metadados (prévia do link)', 1));

    for (const image of doc.images) {
      if (/^([a-z]+:|\/)/i.test(image.src)) {
        errors.push(issue(`imagem fora da pasta do guia: ${image.src} (use img/...)`, image.line));
        continue;
      }
      const rel = posix.normalize(posix.join(posix.dirname(doc.page.path), decodeURIComponent(image.src)));
      if (assets.includes(rel)) used.add(rel);
      else errors.push(issue(`imagem não encontrada: ${image.src}`, image.line));
    }

    for (const { href, line } of doc.links) {
      if (href.startsWith('#')) {
        if (!doc.ids.has(decodeURIComponent(href.slice(1)))) errors.push(issue(`link para uma seção que não existe: ${href}`, line));
        continue;
      }
      const guideLink = /^([\w-]+)\.html(?:#(.*))?$/.exec(href);
      if (!guideLink) continue;
      const other = analyzed.find((d) => d.target.locale === doc.target.locale && d.target.guide === guideLink[1]);
      if (!other) errors.push(issue(`link para um guia que não existe: ${href}`, line));
      else if (guideLink[2] && !other.ids.has(decodeURIComponent(guideLink[2]))) {
        errors.push(issue(`link para uma seção que não existe: ${href}`, line));
      }
    }
  }

  for (const asset of assets) {
    const file = `${DOCS_DIR}/${asset}`;
    if (!used.has(asset)) warnings.push({ file, message: 'imagem que nenhum guia usa' });
    else {
      const ext = asset.split('.').pop()!.toLowerCase();
      if (PREFER_WEBP.includes(ext)) warnings.push({ file, message: `imagem em .${ext}: converta para .webp (veja o README dos guias)` });
      const kb = Math.round(statSync(join(docsRoot, asset)).size / 1024);
      if (kb > MAX_IMAGE_KB) warnings.push({ file, message: `imagem grande (${kb} KB; limite sugerido ${MAX_IMAGE_KB} KB)` });
    }
  }
  return { errors, warnings };
}

export function appDocs({ offline = false, docsOnly = false }: { offline?: boolean; docsOnly?: boolean } = {}): Plugin {
  let appRoot = '';
  let docsRoot = '';
  let outDir = '';

  return {
    name: 'clic-app-docs',
    configResolved(config) {
      appRoot = config.root;
      docsRoot = join(config.root, DOCS_DIR);
      outDir = resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      const prefix = server.config.base + DOCS_DIR + '/';
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url ?? '').split('?')[0]);
        const { pages, assets } = listDocFiles(docsRoot);
        const guides = pages.filter((p) => pageTarget(p.path));
        // docs:dev não tem o app: a raiz leva ao primeiro guia
        if (docsOnly && url === server.config.base && guides.length > 0) {
          res.statusCode = 302;
          res.setHeader('Location', prefix + pageTarget(guides[0].path)!.out);
          return res.end();
        }
        if (!url.startsWith(prefix)) return next();
        const rel = url.slice(prefix.length);
        // Só responde com arquivos que existem (nada de caminhos montados a partir da URL)
        const page = guides.find((p) => pageTarget(p.path)!.out === rel);
        if (page) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          return res.end(renderPage(docsRoot, appRoot, page, guides, checkDocs(docsRoot)));
        }
        const shared = rel.startsWith(`${ASSETS}/`) ? sharedAssets(appRoot)[rel.slice(ASSETS.length + 1)] : undefined;
        const file = shared ?? (assets.includes(rel) ? join(docsRoot, rel) : undefined);
        if (file) {
          res.setHeader('Content-Type', MIME[rel.split('.').pop()!.toLowerCase()] ?? 'application/octet-stream');
          return createReadStream(file).pipe(res);
        }
        next();
      });
    },
    generateBundle() {
      if (offline) return;
      // Conferência: avisos no terminal; erros param o build
      const { errors, warnings } = checkDocs(docsRoot);
      for (const warning of warnings) this.warn(formatIssue(warning));
      if (errors.length > 0) {
        this.error(`Guias com ${errors.length} erro(s):\n` + errors.map((e) => '  ' + formatIssue(e)).join('\n'));
      }
      const files = buildDocs(docsRoot, appRoot);
      if (!docsOnly) {
        for (const file of files) this.emitFile({ type: 'asset', fileName: `${DOCS_DIR}/${file.fileName}`, source: file.source });
        return;
      }
      // docs:build: o build do Vite não grava nada (write: false); só dist/docs/ é regravado
      const target = join(outDir, DOCS_DIR);
      rmSync(target, { recursive: true, force: true });
      for (const file of files) {
        const path = join(target, file.fileName);
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, file.source);
      }
      this.info(`${files.length} arquivos gravados em ${target}`);
    }
  };
}
