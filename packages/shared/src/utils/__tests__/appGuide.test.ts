import { describe, it, expect, afterEach, vi } from 'vitest';
import { appGuideUrl } from '../appGuide';

describe('appGuideUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    delete window.CLIC_CORE;
  });

  it('no WordPress: atalho do clic-core, no idioma do app', () => {
    window.CLIC_CORE = { app_url: 'https://site.org/sub/app/caramelo/' } as typeof window.CLIC_CORE;
    expect(appGuideUrl('pt-BR')).toBe('https://site.org/sub/app/caramelo/guide?lang=pt-BR');
    expect(appGuideUrl('en', 'quick-guide')).toBe('https://site.org/sub/app/caramelo/quick-guide?lang=en');
  });

  it('no dev, fora do WordPress: a pré-visualização dos guias', () => {
    vi.stubEnv('DEV', true);
    expect(appGuideUrl('en')).toBe('/docs/pt-BR/guide.html');
  });

  it('build offline ou fora do WordPress: sem guia', () => {
    vi.stubEnv('MODE', 'offline');
    window.CLIC_CORE = { app_url: '/app/caramelo/' } as typeof window.CLIC_CORE;
    expect(appGuideUrl('pt-BR')).toBeUndefined();
    vi.unstubAllEnvs();
    delete window.CLIC_CORE;
    vi.stubEnv('DEV', false);
    expect(appGuideUrl('pt-BR')).toBeUndefined();
  });
});
