import { ref, shallowRef } from 'vue';
import { applyPatchMutation, isPatchMutation } from '@clic/shared';
import type { ReplayEngine, TelemetryEvent } from '@clic/shared';
import type { ChatbotProject } from '../shared/types/chatbot';
import type { ChatChoice, ChatState } from '../shared/engine/types';
import { selectChoice, startChat, submitText } from '../shared/engine/engine';
import { useProjectStore } from '../shared/stores/projectStore';
import { isV1Project } from '../shared/domain/migrations/v1';

/**
 * SESSION REPLAY DO NOVELO
 *
 * Reconstrói a sessão só pelos logs (regra 6):
 * - Frame Zero (`project_loaded`): o projeto como estava ao abrir;
 * - mutações (actions do store, UNDO e REDO): o patch JSON de cada gesto, aplicado em ordem;
 * - testes (`preview_*`): o motor da conversa refaz cada teste com a semente gravada,
 *   sobre uma cópia do projeto no instante em que o teste começou (como no Testar).
 *
 * Sessões gravadas pela v1 (Frame Zero com `blocks`) usam outro formato: só a linha do tempo.
 */

/** Teste da conversa em andamento no replay (o mesmo que o painel Testar tinha). */
export interface ReplayChat {
  project: ChatbotProject;   // Cópia do projeto no início do teste
  state: ChatState;
  fromNodeId: string | null;
  openedLink: ChatChoice | null;
}

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));

/** Sessão gravada pelo Novelo v1: o mesmo app_type, mas o projeto tem `blocks` (mesma regra da migração). */
export function isV1Session(initialState: unknown): boolean {
  return !!initialState && typeof initialState === 'object' && isV1Project(initialState as Record<string, unknown>);
}

/** Campos do projeto que são dicionários (por ID). */
const RECORD_FIELDS = ['nodes', 'edges', 'variables', 'assets'] as const;

/**
 * Projeto do Frame Zero como o servidor devolve. O PHP grava um objeto vazio (`{}`) como lista
 * vazia (`[]`): sem a correção, o patch "adicionar variável" cairia numa lista e sumiria.
 */
export function projectFromFrameZero(initialState: unknown): ChatbotProject {
  const project = clone(initialState) as Record<string, unknown>;
  for (const key of RECORD_FIELDS) {
    const value = project[key];
    if (value === undefined || (Array.isArray(value) && value.length === 0)) project[key] = {};
  }
  return project as unknown as ChatbotProject;
}

/** Próximo estado do teste depois de um evento `preview_*` (eventos de outros tipos não mudam nada). */
export function reduceChat(chat: ReplayChat | null, project: ChatbotProject, event: TelemetryEvent): ReplayChat | null {
  const payload = event.payload ?? {};
  switch (event.action_name) {
    case 'preview_start': {
      const snapshot = clone(project);
      // Logs anteriores ao sorteio não têm semente (e nenhum sorteio para reproduzir)
      const seed = typeof payload.seed === 'number' ? payload.seed : 0;
      const fromNodeId = typeof payload.fromNodeId === 'string' ? payload.fromNodeId : null;
      return { project: snapshot, state: startChat(snapshot, seed, fromNodeId), fromNodeId, openedLink: null };
    }
    case 'preview_text':
      if (!chat || typeof payload.text !== 'string') return chat;
      return { ...chat, state: submitText(chat.project, chat.state, payload.text) };
    case 'preview_choice':
      if (!chat || typeof payload.choiceId !== 'string') return chat;
      return { ...chat, state: selectChoice(chat.project, chat.state, payload.choiceId) };
    case 'preview_link_open': {
      const choice = chat?.state.choices.find(c => c.id === payload.choiceId);
      return chat && choice ? { ...chat, openedLink: choice } : chat;
    }
    case 'preview_link_back':
      return chat ? { ...chat, openedLink: null } : chat;
    case 'preview_stop':
      return null;
    default:
      return chat;
  }
}

/**
 * Liga o relógio do replay ao store do projeto (lido pelo canvas) e ao teste da conversa.
 * O store vem sem o plugin de histórico: aplicar o replay não gera telemetria.
 */
export function useChatbotReplay(engine: ReplayEngine) {
  const store = useProjectStore();
  const isV1 = ref(false);
  const chat = shallowRef<ReplayChat | null>(null);
  /** Eventos que não puderam ser aplicados (o canvas pode divergir do que o aluno via a partir deles). */
  const failedEvents = ref(0);

  engine.onFrameZero(initialState => {
    chat.value = null;
    failedEvents.value = 0;
    isV1.value = isV1Session(initialState);
    if (isV1.value || !initialState) return;
    store.project = projectFromFrameZero(initialState);
    store.clearSelection();
  });

  engine.onEvent(event => {
    if (isV1.value) return;
    try {
      if (isPatchMutation(event)) {
        const result = applyPatchMutation(store.project, event);
        if (result !== store.project) store.project = result;
      } else if (event.action_name.startsWith('preview_')) {
        chat.value = reduceChat(chat.value, store.project, event);
      }
    } catch (err) {
      failedEvents.value++;
      console.warn('[CLIC Replay] Evento não aplicado:', event.action_name, err);
    }
  });

  return { isV1, chat, failedEvents };
}
