<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { AlertTriangle, MessageCircle } from '@lucide/vue';
import { ReplayEventFeed, ReplayPlayerBar, ReplaySessionList, useReplayEngine } from '@clic/shared';
import type { TelemetryEvent } from '@clic/shared';
import { useProjectStore } from '../shared/stores/projectStore';
import { provideMediaResolver, provideMissingImageKey } from '../shared/media/resolver';
import ChatInterface from '../shared/chat/ChatInterface.vue';
import ChatTitleBar from '../shared/chat/ChatTitleBar.vue';
import { resolveMediaSource } from '../editor/utils/mediaSource';
import { testActiveNodeId } from '../editor/utils/testRun';
import Canvas from '../editor/components/canvas/Canvas.vue';
import TestVariables from '../editor/components/test/TestVariables.vue';
import LinkedChatbotPreview from '../editor/components/test/LinkedChatbotPreview.vue';
import { useChatbotReplay } from './useChatbotReplay';
import { replayChatSession } from './replayChatSession';
import { describeChatbotEvent } from './describeEvent';

const { t } = useI18n();
const store = useProjectStore();
const engine = useReplayEngine();
const { isV1, chat, failedEvents } = useChatbotReplay(engine);
const session = replayChatSession(chat);

// Imagens enviadas: URL pública do asset (as que só existiam no navegador do aluno não aparecem)
provideMediaResolver(resolveMediaSource);
provideMissingImageKey('chatbot.replay.image_unavailable');

// O bloco que está "falando" no teste fica destacado no canvas, como no Testar
watch(session.activeNodeId, id => { testActiveNodeId.value = id; }, { immediate: true });

const viewMode = ref<'dashboard' | 'player'>('dashboard');

async function openTimeline(timeline: TelemetryEvent[]) {
  viewMode.value = 'player';
  await nextTick(); // O canvas monta antes do Frame Zero, para enquadrar o projeto carregado
  engine.loadTimeline(timeline);
}

function closePlayer() {
  engine.pause();
  chat.value = null;
  viewMode.value = 'dashboard';
}

const describe = (event: TelemetryEvent) => describeChatbotEvent(event, t);

onUnmounted(() => engine.pause());
</script>

<template>
  <div class="replay-app">
    <ReplaySessionList v-if="viewMode === 'dashboard'" app-name="Novelo" @open="openTimeline" />

    <div v-else class="replay-player">
      <ReplayPlayerBar :engine="engine" @back="closePlayer" />

      <div v-if="failedEvents > 0" class="replay-warning" role="status">
        <AlertTriangle :size="16" /> {{ t('chatbot.replay.failed_events', { n: failedEvents }) }}
      </div>

      <div class="player-body">
        <!-- Sessão da v1: outro formato de projeto, só a linha do tempo -->
        <main v-if="isV1" class="v1-notice">
          <AlertTriangle :size="20" />
          <p>{{ t('chatbot.replay.v1_notice') }}</p>
        </main>

        <main v-else class="player-stage">
          <div class="canvas-area">
            <Canvas readonly />
          </div>

          <!-- O que o painel Testar mostrava: variáveis e conversa -->
          <aside class="test-panel">
            <header class="test-header">
              <MessageCircle :size="16" /> {{ t('chatbot.editor.test.title') }}
            </header>
            <TestVariables :values="session.values.value" />
            <div class="test-chat">
              <ChatTitleBar :title="store.project.title" :appearance="store.project.appearance" />
              <ChatInterface :session="session" :appearance="store.project.appearance" readonly />
              <LinkedChatbotPreview
                v-if="session.openedLink.value"
                class="readonly-overlay"
                :choice="session.openedLink.value"
                :appearance="store.project.appearance"
              />
            </div>
          </aside>
        </main>

        <ReplayEventFeed :engine="engine" :describe="describe" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.replay-app { height: 100vh; overflow: hidden; background: #f8fafc; }
.replay-player { display: flex; flex-direction: column; height: 100vh; }
.replay-warning {
  display: flex; align-items: center; gap: 8px; padding: 8px 16px;
  background: #fef3c7; color: #78350f; border-bottom: 1px solid #fcd34d; font-size: 14px;
}
.player-body { display: flex; flex: 1; min-height: 0; }
.player-stage { flex: 7; display: flex; min-width: 0; }
.canvas-area { flex: 1; position: relative; min-width: 0; }

.test-panel {
  width: 360px; flex: 0 0 360px; display: flex; flex-direction: column;
  background: #f9fafb; border-left: 1px solid #e5e7eb; min-height: 0;
}
.test-header {
  display: flex; align-items: center; gap: 6px; padding: 10px 12px;
  background: white; border-bottom: 1px solid #e5e7eb; font-weight: 600; font-size: 14px; color: #374151;
}
.test-chat { position: relative; flex: 1; display: flex; flex-direction: column; min-height: 0; }
/* A tela simulada do "Abrir outro chatbot" só é mostrada: o "voltar" vem do log */
.readonly-overlay :deep(button), .readonly-overlay :deep(a) { pointer-events: none; }

.v1-notice {
  flex: 7; display: flex; align-items: flex-start; gap: 12px; padding: 2rem;
  color: #78350f; background: #fffbeb;
}
.v1-notice p { margin: 0; max-width: 560px; line-height: 1.5; }
</style>
