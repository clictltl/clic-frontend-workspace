import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { VitePWA } from 'vite-plugin-pwa'
import { appBuildInfo } from '../../packages/shared/build/appBuildInfo.ts'
import { blocklyMedia } from '../../packages/shared/build/blocklyMedia.ts'
import { appDocs } from '../../packages/shared/build/appDocs.ts'

export default defineConfig(({ mode }) => {
  const isGithub = mode === 'github'
  const isOffline = mode === 'offline'
  
  const getBasePath = () => {
    if (isGithub) return '/clic-frontend-workspace/emoji-coder/'
    return (mode === 'production' || isOffline) ? '' : './'
  }

  // Se o base path for vazio (WordPress), usamos o diretório atual './' para o PWA entender as rotas virtuais
  const pwaScope = getBasePath() || './'
  // Versão, commit e data do build: modal de Info, telemetria e dist/version.json
  const buildInfo = appBuildInfo(new URL('./package.json', import.meta.url))

  return {
    define: buildInfo.define,
    plugins: [
      vue(),
      buildInfo.plugin,
      blocklyMedia({ offline: isOffline }),
      // Guias em docs/ -> dist/docs/ (páginas estáticas, sem o JS do app)
      appDocs({ offline: isOffline }),
      ...(isOffline ? [viteSingleFile()] : [
        VitePWA({
          registerType: 'autoUpdate',
          // Diz ao Vite para não gerar o arquivo de registro inútil (pois o PHP já faz isso)
          injectRegister: false,
          manifest: {
            name: 'CLIC Caramelo',
            short_name: 'Caramelo',
            description: 'Programe com blocos e crie emojis no CLIC Caramelo',
            theme_color: '#FFCC00',
            background_color: '#ffffff',
            display: 'standalone',
            id: 'clic-emoji-coder',
            // Pula o redirecionamento (302) do WordPress e vai direto pro HTML final (200 OK)
            start_url: pwaScope === './' ? './editor' : pwaScope, 
            scope: pwaScope,
            icons: [
              { src: 'pwa-192x192.png?v=2', sizes: '192x192', type: 'image/png', purpose: 'any' },
              { src: 'pwa-512x512.png?v=2', sizes: '512x512', type: 'image/png', purpose: 'any' },
              { src: 'pwa-maskable-512x512.png?v=2', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
            ]
          },
          workbox: {
            navigateFallback: null,
            inlineWorkboxRuntime: true,
            // Diz ao PWA para ignorar o arquivo físico index.html, pois o HTML verdadeiro é gerado pelo PHP do WordPress!
            globIgnores: ['**/index.html', 'docs/**'],
            // Padrão do plugin + mídia do Blockly (lixeira, zoom, sons), para funcionar sem rede
            globPatterns: ['**/*.{js,css,html}', 'assets/blockly-media/*'],
            runtimeCaching: [
              {
                // Em vez de adivinhar a URL, intercepta QUALQUER pedido de página HTML!
                urlPattern: ({ request }) => request.mode === 'navigate',
                handler: 'NetworkFirst', 
                options: {
                  cacheName: 'clic-html-cache',
                  expiration: {
                    maxAgeSeconds: 60 * 60 * 24 * 30
                  },
                  cacheableResponse: {
                    statuses: [0, 200]
                  }
                }
              }
            ]
          }
        })
      ])
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    base: getBasePath(),
    build: {
      outDir: isOffline ? 'dist-offline' : 'dist',
      assetsDir: 'assets',
      sourcemap: false,
      manifest: !isOffline,
      chunkSizeWarningLimit: 1000,
      rolldownOptions: isOffline ? undefined : {
        input: {
          index: fileURLToPath(new URL('./index.html', import.meta.url)),
          editor: fileURLToPath(new URL('./src/editor/main-editor.ts', import.meta.url)),
          runtime: fileURLToPath(new URL('./src/runtime/main-runtime.ts', import.meta.url)),
          replay: fileURLToPath(new URL('./src/replay/main-replay.ts', import.meta.url)),
        },
      },
    }
  }
})