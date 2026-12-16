import { computed, ref, type Ref } from 'vue';
import type { ChatSession } from '../shared/chat/useChatSession';
import type { ReplayChat } from './useChatbotReplay';

/**
 * Sessão de conversa só para mostrar o teste do replay com o mesmo `ChatInterface` do Testar.
 * Mostra todas as mensagens de uma vez (sem "digitando…"): a resposta do aluno no log já vem
 * depois delas. As ações não fazem nada (o `ChatInterface` fica em `readonly`).
 */
export function replayChatSession(chat: Ref<ReplayChat | null>): ChatSession {
  const state = computed(() => chat.value?.state ?? null);
  const noop = () => {};

  return {
    isActive: computed(() => !!chat.value),
    messages: computed(() => state.value?.messages ?? []),
    choices: computed(() => (state.value?.status === 'waiting_choice' ? state.value.choices : [])),
    isTyping: ref(false),
    isWaitingText: computed(() => state.value?.status === 'waiting_text'),
    isEnded: computed(() => state.value?.status === 'ended'),
    error: computed(() => (state.value?.status === 'ended' ? state.value.error ?? null : null)),
    activeNodeId: computed(() => state.value?.currentNodeId ?? null),
    values: computed(() => state.value?.values ?? null),
    fromNodeId: computed({ get: () => chat.value?.fromNodeId ?? null, set: noop }),
    openedLink: computed({ get: () => chat.value?.openedLink ?? null, set: noop }),
    start: noop,
    openLink: noop,
    closeLink: noop,
    submit: noop,
    choose: noop,
    stop: noop
  };
}
