// @vitest-environment node
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { buildDocs, checkDocs, formatIssue, parseFrontMatter, renderDocPage, slugify } from '../appDocs';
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

  it('põe o tamanho das imagens no HTML, com metade dentro das tabelas', () => {
    const dir = mkdtempSync(join(tmpdir(), 'clic-docs-'));
    writeFileSync(join(dir, 'a.png'), fakePng(400, 200));
    const html = page('![A](a.png)\n\n| Bloco |\n| --- |\n| ![B](a.png) |\n', { dir });
    expect(html).toContain('<img src="a.png" alt="A" width="400" height="200">');
    expect(html).toContain('<img src="a.png" alt="B" width="200" height="100">');
    rmSync(dir, { recursive: true, force: true });
  });

  it('cabeçalho e rodapé: textos no idioma da página, nome, versão e link do app', () => {
    const html = page('---\ntitle: Guia do Teste\n---\n# Oi\n', { updated: new Date(2026, 11, 15) });
    expect(html).toContain('<title>Guia do Teste</title>');
    expect(html).toContain('<html lang="pt-BR">');
    expect(html).toContain('href="/app/teste/editor"');
    expect(html).toContain('Abrir o Teste');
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
  const GOOD = '---\ntitle: Guia\ndescription: Frase\n---\n# Guia\n\n## Uma seção\n\n![A](img/a.png)\n\nVeja [a seção](#uma-secao).\n';

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'clic-app-'));
    docs = join(root, 'docs');
    write('package.json', JSON.stringify({ version: '1.0.0', clicDocs: { name: 'Teste', slug: 'teste', logo: 'logo.svg' } }));
    write('logo.svg', '<svg xmlns="http://www.w3.org/2000/svg"/>');
    write('docs/pt-BR/img/a.png', fakePng(10, 10));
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
      'docs/pt-BR/img/a.png: imagem que nenhum guia usa'
    ]);
  });

  it('a linha considera o bloco de metadados', () => {
    write('docs/pt-BR/guide.md', '---\ntitle: G\ndescription: D\n---\n# G\n\n![A](img/a.png) ![B](img/b.png)\n');
    expect(checkDocs(docs).errors.map(formatIssue)).toEqual(['docs/pt-BR/guide.md:7: imagem não encontrada: img/b.png']);
  });

  it('aviso para imagem grande', () => {
    write('docs/pt-BR/guide.md', GOOD);
    write('docs/pt-BR/img/a.png', Buffer.concat([fakePng(10, 10), Buffer.alloc(301 * 1024)]));
    expect(checkDocs(docs).warnings.map(formatIssue)).toEqual(['docs/pt-BR/img/a.png: imagem grande (301 KB; limite sugerido 300 KB)']);
  });

  it('link para seção de outro guia do mesmo idioma', () => {
    write('docs/pt-BR/guide.md', GOOD + '\n[rápido](quick-guide.html#cartoes) [errado](quick-guide.html#nao)\n');
    write('docs/pt-BR/quick-guide.md', '---\ntitle: Rápido\ndescription: D\n---\n# Rápido\n\n## Cartões\n');
    expect(checkDocs(docs).errors.map((e) => e.message)).toEqual(['link para uma seção que não existe: quick-guide.html#nao']);
  });

  it('buildDocs: páginas, imagens, fonte e logos; .md fora do padrão é ignorado', () => {
    write('docs/pt-BR/guide.md', GOOD);
    write('docs/pt-BR/notas.md', '# rascunho');
    expect(buildDocs(docs, root).map((f) => f.fileName).sort()).toEqual([
      'assets/app-logo.svg', 'assets/logo-clic.svg', 'assets/rubik.woff2', 'pt-BR/guide.html', 'pt-BR/img/a.png'
    ]);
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
