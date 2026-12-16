import type { Component } from 'vue';

/** Como um app mostra um evento na linha do tempo do replay. `kind` escolhe a cor (padrão: o `event_type`). */
export interface ReplayEventView {
  icon: Component;
  label: string;
  details?: string;
  kind?: 'mutation' | 'semantic' | 'system';
}
