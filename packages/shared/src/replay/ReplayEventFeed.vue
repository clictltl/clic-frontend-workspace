<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import type { TelemetryEvent } from '../types/telemetry';
import { formatReplayTime, type ReplayEngine } from './useReplayEngine';
import type { ReplayEventView } from './types';

/**
 * Linha do tempo do replay (comum a todos os apps): o que já aconteceu fica em destaque,
 * clicar num evento leva até ele, e a lista acompanha o tempo sozinha.
 */
const props = defineProps<{
  engine: ReplayEngine;
  describe: (event: TelemetryEvent) => ReplayEventView;
}>();

const { t } = useI18n();
const listEl = ref<HTMLElement | null>(null);

// O Frame Zero não aparece: é o ponto de partida, não uma ação
const events = computed(() => props.engine.timeline.value.filter(e => e.action_name !== 'project_loaded'));
const views = computed(() => events.value.map(ev => props.describe(ev)));

/** Índice do último evento já aplicado (-1 = nenhum). */
const lastPastIndex = computed(() => {
  const time = props.engine.currentTime.value;
  let last = -1;
  events.value.forEach((ev, i) => { if (ev._relativeTime <= time) last = i; });
  return last;
});

watch(lastPastIndex, async index => {
  if (index < 0) return;
  await nextTick();
  listEl.value?.children[index]?.scrollIntoView({ block: 'nearest' });
});
</script>

<template>
  <aside class="player-feed">
    <div class="feed-header">
      <h2>{{ t('replay.feed.title') }}</h2>
      <span class="badge">{{ t('replay.feed.count', { n: events.length }) }}</span>
    </div>
    <ul ref="listEl" class="feed-list">
      <li
        v-for="(ev, idx) in events"
        :key="idx"
        class="feed-item"
        :class="[`event-${views[idx]?.kind ?? ev.event_type}`, idx <= lastPastIndex ? 'is-past' : 'is-future']"
      >
        <button type="button" class="feed-button" @click="engine.seekTo(ev._relativeTime)">
          <span class="feed-main">
            <span class="feed-time">[{{ formatReplayTime(ev._relativeTime) }}]</span>
            <span class="feed-icon" :title="ev.action_name">
              <component :is="views[idx]?.icon" :size="16" />
            </span>
            <strong class="feed-action">{{ views[idx]?.label }}</strong>
          </span>
          <span v-if="views[idx]?.details" class="feed-details">{{ views[idx]?.details }}</span>
        </button>
      </li>
      <li v-if="events.length === 0" class="feed-empty">{{ t('replay.feed.empty') }}</li>
    </ul>
  </aside>
</template>

<style scoped>
.player-feed { flex: 3; background: #ffffff; border-left: 1px solid #cbd5e1; display: flex; flex-direction: column; min-width: 320px; max-width: 450px; min-height: 0; }
.feed-header { padding: 1rem; background: #f8fafc; border-bottom: 1px solid #cbd5e1; display: flex; justify-content: space-between; align-items: center; }
.feed-header h2 { margin: 0; font-size: 1rem; color: #1e293b; }
.badge { background: #2563eb; color: white; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: bold; }

.feed-list { flex: 1; overflow-y: auto; list-style: none; padding: 0; margin: 0; }
.feed-item { border-bottom: 1px solid #e2e8f0; transition: opacity 0.2s; }
.feed-button { all: unset; box-sizing: border-box; width: 100%; padding: 0.75rem 1rem; display: flex; flex-direction: column; gap: 0.25rem; cursor: pointer; }
.feed-button:hover { background: rgba(15, 23, 42, 0.05); }
.feed-button:focus-visible { outline: 2px solid #2563eb; outline-offset: -2px; }

.feed-main { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; }
.feed-time { font-family: monospace; color: #64748b; font-weight: bold; }
.feed-icon { display: flex; align-items: center; color: #64748b; }
.feed-action { color: #0f172a; font-size: 0.9rem; }
.feed-details {
  margin-left: 5.5rem; background: #f1f5f9; padding: 0.4rem; border-radius: 4px;
  font-family: monospace; font-size: 0.75rem; color: #475569; word-break: break-word; white-space: pre-wrap;
}
.feed-empty { padding: 2rem; text-align: center; color: #64748b; font-style: italic; }

/* Cor por categoria */
.event-mutation { border-left: 3px solid #3b82f6; }
.event-semantic { background: #f0fdf4; border-left: 3px solid #22c55e; }
.event-system { background: #f8fafc; border-left: 3px solid #94a3b8; }

.is-future { opacity: 0.4; filter: grayscale(100%); }
</style>
