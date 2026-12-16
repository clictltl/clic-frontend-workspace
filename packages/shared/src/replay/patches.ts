import { applyPatch, type Operation } from 'fast-json-patch';
import type { TelemetryEvent } from '../types/telemetry';

/**
 * Evento que muda o projeto pelo plugin de histórico (action do store, UNDO ou REDO):
 * leva o patch JSON do gesto em `payload.mutations`.
 */
export function isPatchMutation(event: TelemetryEvent): boolean {
  return event.event_type === 'mutation' && Array.isArray(event.payload?.mutations);
}

/**
 * Aplica o patch de uma mutação sobre o projeto (alterando-o). Os operadores são copiados:
 * os objetos do log nunca entram no projeto (senão um patch seguinte mudaria o próprio log,
 * e voltar no tempo daria outro resultado). Devolve o documento resultante: o mesmo objeto,
 * salvo se o patch trocar a raiz.
 */
export function applyPatchMutation<T>(project: T, event: TelemetryEvent): T {
  const operations = JSON.parse(JSON.stringify(event.payload.mutations)) as Operation[];
  return applyPatch(project, operations, false, true).newDocument;
}
