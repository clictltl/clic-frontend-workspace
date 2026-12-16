import { MessageCircle, Pencil, Settings, Undo2, Redo2, Zap } from '@lucide/vue';
import type { ReplayEventView, TelemetryEvent } from '@clic/shared';
import { HISTORY_LABELS } from '../shared/stores/historyLabels';

type Translate = (key: string, params?: Record<string, unknown>) => string;

/** Testes da conversa (`preview_*`) com rótulo traduzido. */
const PREVIEW_EVENTS = new Set([
  'preview_start', 'preview_text', 'preview_choice', 'preview_link_open', 'preview_link_back', 'preview_stop'
]);

/**
 * Como cada evento aparece na linha do tempo do replay. Mutações usam o mesmo rótulo do
 * desfazer/refazer do editor; nomes desconhecidos (ex.: sessões v1) aparecem como gravados.
 */
export function describeChatbotEvent(event: TelemetryEvent, t: Translate): ReplayEventView {
  const name = event.action_name;
  const payload = event.payload ?? {};

  if (name === 'UNDO') return { icon: Undo2, label: t('global.undo') };
  if (name === 'REDO') return { icon: Redo2, label: t('global.redo') };

  if (event.event_type === 'mutation') {
    const label = HISTORY_LABELS[name];
    return { icon: Pencil, label: label ? t(label) : name };
  }

  if (PREVIEW_EVENTS.has(name)) {
    const key = name === 'preview_start' && payload.fromNodeId ? 'preview_start_from' : name;
    // A resposta digitada aparece no detalhe; o resto se vê no chat
    const details = name === 'preview_text' && typeof payload.text === 'string' ? payload.text : undefined;
    return { icon: MessageCircle, label: t(`chatbot.replay.events.${key}`), details };
  }

  if (event.event_type === 'system') return { icon: Settings, label: name };
  return { icon: Zap, label: name, details: Object.keys(payload).length ? JSON.stringify(payload) : undefined };
}
