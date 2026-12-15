/**
 * Endereço do guia do app (páginas geradas de apps/<app>/docs/, ver packages/shared/build/docs/README.md).
 * - No WordPress: o atalho do clic-core (/app/{slug}/guide), no idioma do app. O servidor cai em pt-BR
 *   quando não há tradução.
 * - No `npm run dev`: a pré-visualização dos guias servida pelo Vite (só pt-BR).
 * - Build offline (arquivo único) ou fora do WordPress: sem guia (undefined), e o botão não aparece.
 */
export type AppGuide = 'guide' | 'quick-guide';

export function appGuideUrl(locale: string, guide: AppGuide = 'guide'): string | undefined {
  if (import.meta.env.MODE === 'offline') return undefined;
  const appUrl = window.CLIC_CORE?.app_url;
  if (appUrl) return `${appUrl}${guide}?lang=${encodeURIComponent(locale)}`;
  if (import.meta.env.DEV) return `/docs/pt-BR/${guide}.html`;
  return undefined;
}

/** Nome da aba dos guias: o app a reaproveita, e o guia sabe que foi aberto pelo app (botão "Voltar"). */
export const GUIDE_WINDOW = 'clic-guide';
