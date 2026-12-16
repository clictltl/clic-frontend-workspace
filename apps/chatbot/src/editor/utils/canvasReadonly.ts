import { computed, inject, type ComputedRef, type InjectionKey } from 'vue';

/**
 * Canvas só de leitura (replay): o Canvas fornece, os blocos leem. Sem arrastar, ligar,
 * editar, menus nem atalhos; zoom, movimento do fundo e minimapa continuam.
 */
export const CANVAS_READONLY: InjectionKey<ComputedRef<boolean>> = Symbol('canvasReadonly');

export function useCanvasReadonly(): ComputedRef<boolean> {
  return inject(CANVAS_READONLY, computed(() => false));
}
