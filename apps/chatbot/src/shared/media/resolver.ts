import { inject, provide, type InjectionKey } from 'vue';
import type { MediaSource } from '../types/chatbot';

/** Converte a origem de uma mídia na URL exibível. Cada entrypoint fornece a sua. */
export type MediaResolver = (source: MediaSource) => string | undefined;

const MEDIA_RESOLVER: InjectionKey<MediaResolver> = Symbol('mediaResolver');

/**
 * - Editor: arquivos enviados vêm do assetStore (blob local ou URL pública).
 * - Runtime: só existem arquivos já publicados (URL pública em `project.assets`).
 */
export function provideMediaResolver(resolver: MediaResolver) {
  provide(MEDIA_RESOLVER, resolver);
}

export function useMediaResolver(): MediaResolver {
  return inject(MEDIA_RESOLVER, source => (source.kind === 'url' ? source.url : undefined));
}

const MISSING_IMAGE_KEY: InjectionKey<string> = Symbol('missingImageKey');

/**
 * Aviso (chave de i18n) no lugar de uma imagem que não carrega. No replay, a falta da imagem não quer
 * dizer que o aluno a viu quebrada: a enviada e ainda não salva só existia no navegador dele.
 */
export function provideMissingImageKey(key: string) {
  provide(MISSING_IMAGE_KEY, key);
}

export function useMissingImageKey(): string {
  return inject(MISSING_IMAGE_KEY, 'chatbot.properties.media_broken');
}
