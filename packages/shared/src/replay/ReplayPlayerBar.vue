<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { ArrowLeft, Pause, Play, SkipBack } from '@lucide/vue';
import { formatReplayTime, type ReplayEngine } from './useReplayEngine';
import ReplaySpeedSelect from './ReplaySpeedSelect.vue';

/** Controles do replay (comum a todos os apps): voltar à busca, reproduzir, recomeçar, tempo e velocidade. */
const props = defineProps<{ engine: ReplayEngine }>();
const emit = defineEmits<{ back: [] }>();

const { t } = useI18n();

const onScrub = (event: Event) => props.engine.seekTo(Number((event.target as HTMLInputElement).value));
</script>

<template>
  <header class="player-header">
    <button class="btn-back" @click="emit('back')">
      <ArrowLeft :size="16" /> {{ t('replay.player.back') }}
    </button>
    <div class="player-controls">
      <button v-if="!engine.isPlaying.value" class="btn-control play-btn" @click="engine.play()">
        <Play :size="16" /> {{ t('replay.player.play') }}
      </button>
      <button v-else class="btn-control pause-btn" @click="engine.pause()">
        <Pause :size="16" /> {{ t('replay.player.pause') }}
      </button>
      <button class="btn-control restart-btn" @click="engine.reset()">
        <SkipBack :size="16" /> {{ t('replay.player.restart') }}
      </button>

      <div class="scrubber">
        <span class="time-label">{{ formatReplayTime(engine.currentTime.value) }}</span>
        <input
          type="range"
          :aria-label="t('replay.player.time')"
          :max="engine.duration.value"
          :value="engine.currentTime.value"
          @input="onScrub"
        />
        <span class="time-label">{{ formatReplayTime(engine.duration.value) }}</span>
      </div>

      <ReplaySpeedSelect :model-value="engine.playbackSpeed.value" @update:model-value="speed => (engine.playbackSpeed.value = speed)" />
    </div>
    <slot />
  </header>
</template>

<style scoped>
.player-header { display: flex; align-items: center; gap: 1.5rem; background: #0f172a; padding: 0.75rem 1.5rem; color: white; box-shadow: 0 2px 4px rgba(0,0,0,0.2); z-index: 10; }
.btn-back { display: flex; align-items: center; gap: 0.4rem; background: transparent; color: #cbd5e1; border: 1px solid #475569; padding: 0.4rem 0.8rem; border-radius: 4px; cursor: pointer; font-weight: bold; }
.btn-back:hover { background: #334155; color: white; }
.player-controls { display: flex; align-items: center; gap: 1rem; flex: 1; }
.btn-control { display: flex; align-items: center; justify-content: center; gap: 0.4rem; border: none; padding: 0.5rem 1rem; border-radius: 4px; font-weight: bold; cursor: pointer; min-width: 105px; color: white; }
.play-btn { background: #047857; }
.play-btn:hover { background: #065f46; }
.pause-btn { background: #b45309; }
.pause-btn:hover { background: #92400e; }
.restart-btn { background: #475569; }
.restart-btn:hover { background: #334155; }
.scrubber { display: flex; align-items: center; gap: 1rem; flex: 1; font-family: monospace; font-size: 1.1rem; }
.scrubber input[type="range"] { flex: 1; cursor: pointer; accent-color: #3b82f6; }
.time-label { min-width: 50px; text-align: center; }
</style>
