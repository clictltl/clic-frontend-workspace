// @vitest-environment node
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { buildDocs, checkDocs, formatIssue, imageSize, parseFrontMatter, renderDocPage, slugify } from '../appDocs';
import { docsConfig } from '../docsConfig';

/** PNG mínimo: só a assinatura e o cabeçalho IHDR, que é o que o gerador lê. */
function fakePng(width: number, height: number): Buffer {
  const buf = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(buf, 0);
  buf.writeUInt32BE(13, 8);
  buf.write('IHDR', 12, 'ascii');
  buf.writeUInt32BE(width, 16);
  buf.writeUInt32BE(height, 20);
  return buf;
}

/** Cabeçalho RIFF/WEBP com o primeiro bloco (VP8X, VP8 ou VP8L), que é de onde sai o tamanho. */
function fakeWebp(width: number, height: number, chunk: 'VP8X' | 'VP8 ' | 'VP8L' = 'VP8X'): Buffer {
  const buf = Buffer.alloc(40);
  buf.write('RIFF', 0, 'ascii');
  buf.writeUInt32LE(32, 4);
  buf.write('WEBP', 8, 'ascii');
  buf.write(chunk, 12, 'ascii');
  if (chunk === 'VP8X') {
    buf.writeUIntLE(width - 1, 24, 3);
    buf.writeUIntLE(height - 1, 27, 3);
  } else if (chunk === 'VP8 ') {
    Buffer.from([0x9d, 0x01, 0x2a]).copy(buf, 23);
    buf.writeUInt16LE(width, 26);
    buf.writeUInt16LE(height, 28);
  } else {
    buf[20] = 0x2f;
    buf.writeUInt32LE((width - 1) | ((height - 1) << 14), 21);
  }
  return buf;
}

const app = { name: 'Teste', slug: 'teste', logo: 'logo.svg', version: '1.2.3' };
const page = (md: string, extra: Partial<Parameters<typeof renderDocPage>[1]> = {}) =>
  renderDocPage(md, { locale: 'pt-BR', guide: 'guide', app, locales: ['pt-BR'], guides: ['guide'], ...extra });

describe('parseFrontMatter', () => {
  it('lê title e description e devolve o resto do texto', () => {
    const { meta, body } = parseFrontMatter('---\ntitle: Guia: completo\ndescription: Uma frase\n---\n# Olá\n');
    expect(meta).toEqual({ title: 'Guia: completo', description: 'Uma frase' });
    expect(body).toBe('# Olá\n');
  });
  it('sem bloco de metadados, tudo é texto', () => {
    expect(parseFrontMatter('# Olá')).toEqual({ meta: {}, body: '# Olá' });
  });
});

describe('slugify', () => {
  it('tira acentos e pontuação', () => {
    expect(slugify('A área de execução')).toBe('a-area-de-execucao');
    expect(slugify('Blocos: Ação, Repetição!')).toBe('blocos-acao-repeticao');
  });
});

describe('imageSize', () => {
  it('lê WebP (com e sem perda, estendido), PNG e GIF', () => {
    expect(imageSize(fakeWebp(1200, 675, 'VP8 '))).toEqual({ width: 1200, height: 675 });
    expect(imageSize(fakeWebp(240, 96, 'VP8L'))).toEqual({ width: 240, height: 96 });
    expect(imageSize(fakeWebp(5000, 3000, 'VP8X'))).toEqual({ width: 5000, height: 3000 });
    expect(imageSize(fakePng(400, 200))).toEqual({ width: 400, height: 200 });
    const gif = Buffer.alloc(13);
    gif.write('GIF89a', 0, 'ascii');
    gif.writeUInt16LE(64, 6);
    gif.writeUInt16LE(32, 8);
    expect(imageSize(gif)).toEqual({ width: 64, height: 32 });
    expect(imageSize(Buffer.from('<svg/>'))).toBeNull();
  });
});

describe('renderDocPage', () => {
  it('dá id aos títulos ## e ### e monta o sumário só com eles', () => {
    const html = page('# Título\n\n## Seção\n\n### Sub seção\n\n#### Detalhe\n\n## Seção\n');
    expect(html).toContain('<h2 id="secao">');
    expect(html).toContain('<h3 id="sub-secao">');
    expect(html).toContain('<h2 id="secao-2">'); // título repetido
    expect(html).not.toMatch(/<h4 id=/);
    expect(html).toContain('<li class="level-2"><a href="#secao">Seção</a></li>');
    expect(html).toContain('<li class="level-3"><a href="#sub-secao">Sub seção</a></li>');
    expect(html).not.toContain('href="#detalhe"');
    expect(html).toContain('class="anchor" href="#secao"');
  });

  it('HTML escrito no Markdown aparece como texto, não roda', () => {
    const html = page('Oi <script>alert(1)</script> <img src=x onerror=alert(1)>');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).not.toContain('<img src=x');
  });

  it('links externos abrem em outra aba; o que já mostra o endereço é marcado para a impressão', () => {
    const html = page('[site](https://clic.tltlab.org) e <https://clic.tltlab.org/app/x>');
    expect(html).toContain('<a href="https://clic.tltlab.org" target="_blank" rel="noopener noreferrer">site</a>');
    expect(html).toContain('class="bare-link">https://clic.tltlab.org/app/x</a>');
  });

  it('põe o tamanho das imagens no HTML, com metade dentro das tabelas, e a versão no endereço', () => {
    const dir = mkdtempSync(join(tmpdir(), 'clic-docs-'));
    writeFileSync(join(dir, 'a.webp'), fakeWebp(400, 200));
    const html = page('![A](a.webp)\n\n| Bloco |\n| --- |\n| ![B](a.webp) |\n', { dir });
    const v = /src="a\.webp\?v=([0-9a-f]{10})"/.exec(html)?.[1];
    expect(v).toBeDefined();
    expect(html).toContain(`<img src="a.webp?v=${v}" alt="A" width="400" height="200" fetchpriority="high">`);
    expect(html).toContain(`<img src="a.webp?v=${v}" alt="B" width="200" height="100" loading="lazy" decoding="async">`);
    // A versão só muda quando o conteúdo muda
    expect(page('![A](a.webp)', { dir })).toContain(`a.webp?v=${v}"`);
    writeFileSync(join(dir, 'a.webp'), fakeWebp(401, 200));
    expect(page('![A](a.webp)', { dir })).not.toContain(`a.webp?v=${v}"`);
    rmSync(dir, { recursive: true, force: true });
  });

  it('só a primeira imagem do texto carrega na hora; as outras, perto da tela; logos sempre na hora', () => {
    const html = page('# Oi\n\n![A](a.webp)\n\n![B](b.webp) ![C](c.webp)\n');
    expect(html).toContain('<img src="a.webp" alt="A" fetchpriority="high">');
    expect(html).toContain('<img src="b.webp" alt="B" loading="lazy" decoding="async">');
    expect(html).toContain('<img src="c.webp" alt="C" loading="lazy" decoding="async">');
    expect(html).not.toMatch(/<img class="(app|clic)-logo"[^>]*loading=/);
    // O botão de imprimir carrega todas antes de abrir a impressão
    expect(html).toContain('data-print="Carregando imagens…"');
  });

  it('cabeçalho e rodapé: textos no idioma da página, nome, versão e link do app', () => {
    const html = page('---\ntitle: Guia do Teste\n---\n# Oi\n', { updated: new Date(2026, 11, 15) });
    expect(html).toContain('<title>Guia do Teste</title>');
    expect(html).toContain('<html lang="pt-BR">');
    // Links relativos: a página fica em /app/{slug}/docs/<locale>/<guia>.html
    expect(html).toContain('href="../../editor"');
    expect(html).toContain('<a href="../../../../">CLIC</a>');
    expect(html).not.toMatch(/(href|src)="\//);
    expect(html).toContain('Abrir o Teste');
    // Aberto pelo botão "Guia" do app, o page.js troca para este texto
    expect(html).toContain('data-back-to-app="Voltar ao Teste"');
    expect(html).toContain('Imprimir ou salvar PDF');
    expect(html).toContain('Teste 1.2.3 · Atualizado em 15/12/2026');
    expect(page('# Hi', { locale: 'en', locales: ['en'] })).toContain('Open Teste');
  });

  it('idioma sem tradução usa os textos em pt-BR', () => {
    expect(page('# Hola', { locale: 'es', locales: ['es'] })).toContain('Abrir o Teste');
  });

  it('o outro guia e os outros idiomas só aparecem no cabeçalho quando existem', () => {
    expect(page('# Oi')).not.toContain('quick-guide.html');
    const html = page('# Oi', { guides: ['guide', 'quick-guide'], locales: ['pt-BR', 'en'] });
    expect(html).toContain('href="quick-guide.html"');
    expect(html).toContain('Guia rápido');
    expect(html).toContain('href="../en/guide.html"');
  });

  it('mostra os problemas da conferência só quando recebe a lista (pré-visualização)', () => {
    expect(page('# Oi')).not.toContain('class="dev-issues"');
    expect(page('# Oi', { issues: { errors: ['docs/x.md:3: imagem não encontrada'], warnings: [] } }))
      .toContain('<li class="error">docs/x.md:3: imagem não encontrada</li>');
  });
});

describe('guias de um app (checkDocs, buildDocs e docs:build)', () => {
  let root: string;
  let docs: string;
  const write = (path: string, content: string | Buffer) => {
    mkdirSync(join(root, path, '..'), { recursive: true });
    writeFileSync(join(root, path), content);
  };
  const GOOD = '---\ntitle: Guia\ndescription: Frase\n---\n# Guia\n\n## Uma seção\n\n![A](img/a.webp)\n\nVeja [a seção](#uma-secao).\n';

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'clic-app-'));
    docs = join(root, 'docs');
    write('package.json', JSON.stringify({ version: '1.0.0', clicDocs: { name: 'Teste', slug: 'teste', logo: 'logo.svg' } }));
    write('logo.svg', '<svg xmlns="http://www.w3.org/2000/svg"/>');
    write('docs/pt-BR/img/a.webp', fakeWebp(10, 10));
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it('guia correto: sem erros nem avisos', () => {
    write('docs/pt-BR/guide.md', GOOD);
    expect(checkDocs(docs)).toEqual({ errors: [], warnings: [] });
  });

  it('erros com arquivo e linha: imagem, seção e guia que não existem, falta de title', () => {
    write('docs/pt-BR/guide.md', '# Guia\n\n![X](img/nao-existe.png)\n\n[ir](#sumiu) e [rápido](quick-guide.html)\n\n![Y](https://x.org/y.png)\n');
    const { errors, warnings } = checkDocs(docs);
    expect(errors.map(formatIssue)).toEqual([
      'docs/pt-BR/guide.md:1: falta o "title" no bloco de metadados (--- no topo do arquivo)',
      'docs/pt-BR/guide.md:3: imagem não encontrada: img/nao-existe.png',
      'docs/pt-BR/guide.md:7: imagem fora da pasta do guia: https://x.org/y.png (use img/...)',
      'docs/pt-BR/guide.md:5: link para uma seção que não existe: #sumiu',
      'docs/pt-BR/guide.md:5: link para um guia que não existe: quick-guide.html'
    ]);
    expect(warnings.map(formatIssue)).toEqual([
      'docs/pt-BR/guide.md:1: falta a "description" no bloco de metadados (prévia do link)',
      'docs/pt-BR/img/a.webp: imagem que nenhum guia usa'
    ]);
  });

  it('a linha considera o bloco de metadados', () => {
    write('docs/pt-BR/guide.md', '---\ntitle: G\ndescription: D\n---\n# G\n\n![A](img/a.webp) ![B](img/b.webp)\n');
    expect(checkDocs(docs).errors.map(formatIssue)).toEqual(['docs/pt-BR/guide.md:7: imagem não encontrada: img/b.webp']);
  });

  it('erro para pasta de idioma fora do formato ll ou ll-RR', () => {
    write('docs/pt-br/guide.md', GOOD);
    write('docs/pt-br/img/a.webp', fakeWebp(10, 10));
    write('docs/en/guide.md', GOOD.replace('img/a.webp', '../pt-BR/img/a.webp'));
    write('docs/es-ES/guide.md', GOOD.replace('img/a.webp', '../pt-BR/img/a.webp'));
    expect(checkDocs(docs).errors.map(formatIssue)).toEqual([
      'docs/pt-br/guide.md: pasta de idioma fora do formato ll ou ll-RR: pt-br (ex.: pt-BR, en, es-ES)'
    ]);
  });

  it('aviso para imagem que não é .webp', () => {
    write('docs/pt-BR/guide.md', GOOD.replace('img/a.webp', 'img/b.png'));
    write('docs/pt-BR/img/b.png', fakePng(10, 10));
    expect(checkDocs(docs).warnings.map(formatIssue)).toEqual([
      'docs/pt-BR/img/a.webp: imagem que nenhum guia usa',
      'docs/pt-BR/img/b.png: imagem em .png: converta para .webp (veja o README dos guias)'
    ]);
  });

  it('aviso para imagem grande', () => {
    write('docs/pt-BR/guide.md', GOOD);
    write('docs/pt-BR/img/a.webp', Buffer.concat([fakeWebp(10, 10), Buffer.alloc(301 * 1024)]));
    expect(checkDocs(docs).warnings.map(formatIssue)).toEqual(['docs/pt-BR/img/a.webp: imagem grande (301 KB; limite sugerido 300 KB)']);
  });

  it('link para seção de outro guia do mesmo idioma', () => {
    write('docs/pt-BR/guide.md', GOOD + '\n[rápido](quick-guide.html#cartoes) [errado](quick-guide.html#nao)\n');
    write('docs/pt-BR/quick-guide.md', '---\ntitle: Rápido\ndescription: D\n---\n# Rápido\n\n## Cartões\n');
    expect(checkDocs(docs).errors.map((e) => e.message)).toEqual(['link para uma seção que não existe: quick-guide.html#nao']);
  });

  it('buildDocs: páginas, imagens, fonte e logos; .md fora do padrão é ignorado', () => {
    write('docs/pt-BR/guide.md', GOOD);
    write('docs/pt-BR/notas.md', '# rascunho');
    const files = buildDocs(docs, root);
    expect(files.map((f) => f.fileName).sort()).toEqual([
      'assets/app-logo.svg', 'assets/logo-clic.svg', 'assets/rubik.woff2', 'pt-BR/guide.html', 'pt-BR/img/a.webp'
    ]);
    // Tudo que não é HTML vai com cache de 1 ano no servidor: imagens, logos e fonte levam ?v=<hash>
    const html = String(files.find((f) => f.fileName === 'pt-BR/guide.html')!.source);
    expect(html).toMatch(/src="img\/a\.webp\?v=[0-9a-f]{10}"/);
    expect(html).toMatch(/src="\.\.\/assets\/app-logo\.svg\?v=[0-9a-f]{10}"/);
    expect(html).toMatch(/src="\.\.\/assets\/logo-clic\.svg\?v=[0-9a-f]{10}"/);
    expect(html).toMatch(/url\('\.\.\/assets\/rubik\.woff2\?v=[0-9a-f]{10}'\)/);
    expect(html.match(/(img|assets)\/[\w.-]+\.(webp|svg|woff2)(?!\?v=)/g)).toBeNull();
  });

  it('ícone da aba: o do app (public/pwa-192x192.png) ou o do "clicDocs"; sem arquivo, sem ícone', () => {
    write('docs/pt-BR/guide.md', GOOD);
    const iconLink = /<link rel="icon" type="image\/png" href="\.\.\/assets\/app-icon\.png\?v=([0-9a-f]{10})">/;
    const html = () => String(buildDocs(docs, root).find((f) => f.fileName === 'pt-BR/guide.html')!.source);
    expect(html()).not.toContain('rel="icon"');

    write('public/pwa-192x192.png', fakePng(192, 192));
    const files = buildDocs(docs, root);
    expect(files.map((f) => f.fileName)).toContain('assets/app-icon.png');
    const v = iconLink.exec(html())?.[1];
    expect(v).toBeDefined();
    expect(html()).toContain(`<link rel="apple-touch-icon" href="../assets/app-icon.png?v=${v}">`);

    write('icone.png', fakePng(64, 64));
    write('package.json', JSON.stringify({ version: '1.0.0', clicDocs: { name: 'Teste', slug: 'teste', logo: 'logo.svg', icon: 'icone.png' } }));
    expect(iconLink.exec(html())?.[1]).not.toBe(v);

    write('package.json', JSON.stringify({ version: '1.0.0', clicDocs: { name: 'Teste', slug: 'teste', logo: 'logo.svg', icon: 'nao-existe.png' } }));
    expect(() => buildDocs(docs, root)).toThrow(/Ícone do "clicDocs" não encontrado: nao-existe\.png/);
  });

  it('docs:build regrava só dist/docs e para com erro', async () => {
    write('docs/pt-BR/guide.md', GOOD);
    write('dist/version.json', '{}');
    write('dist/docs/velho.html', 'apagar');
    const config = { ...docsConfig(pathToFileURL(root + '/')), logLevel: 'silent' as const };
    await build(config);
    expect(existsSync(join(root, 'dist/docs/pt-BR/guide.html'))).toBe(true);
    expect(existsSync(join(root, 'dist/docs/velho.html'))).toBe(false);
    expect(readFileSync(join(root, 'dist/version.json'), 'utf8')).toBe('{}');

    write('docs/pt-BR/guide.md', GOOD + '\n![X](img/nao-existe.png)\n');
    await expect(build(config)).rejects.toThrow(/imagem não encontrada: img\/nao-existe\.png/);
  });
});
