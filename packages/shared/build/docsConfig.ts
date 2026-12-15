import { fileURLToPath } from 'node:url';
import type { UserConfig } from 'vite';
import { appDocs } from './appDocs.ts';

/**
 * Configuração do Vite só para os guias (comandos docs:dev e docs:build de cada app), sem o app.
 * Uso no vite.docs.config.ts do app:
 *   export default docsConfig(new URL('.', import.meta.url))
 * - docs:dev: servidor só com os guias; a raiz leva ao primeiro guia.
 * - docs:build: regrava só dist/docs/ (o resto do dist fica como está).
 */
const ENTRY_ID = '\0clic-docs-entry';

export function docsConfig(appRoot: URL): UserConfig {
  return {
    root: fileURLToPath(appRoot),
    // 'custom': o Vite não serve o index.html do app
    appType: 'custom',
    base: '/',
    publicDir: false,
    plugins: [
      appDocs({ docsOnly: true }),
      // O build do Vite precisa de uma entrada; esta é vazia e nada é gravado (write: false)
      {
        name: 'clic-docs-entry',
        resolveId: (id) => (id === ENTRY_ID ? id : undefined),
        load: (id) => (id === ENTRY_ID ? 'export {};' : undefined)
      }
    ],
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      write: false,
      rolldownOptions: { input: ENTRY_ID }
    }
  };
}
