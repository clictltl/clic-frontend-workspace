<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { telemetryApi } from '../analytics/telemetryApi';
import { requestErrorMessage } from '../utils/apiErrors';
import { parseTelemetryTimestamp } from './useReplayEngine';
import type { TelemetryEvent, TelemetrySession } from '../types/telemetry';

/**
 * Busca de sessões do replay (comum a todos os apps). Carrega a linha do tempo da sessão
 * escolhida e a entrega pronta em `open`; os erros aparecem aqui mesmo.
 */
defineProps<{ appName: string }>();
const emit = defineEmits<{ open: [timeline: TelemetryEvent[], session: TelemetrySession] }>();

const { t } = useI18n();

// Datas em UTC, como a busca no servidor (client_timestamp é gravado em UTC)
const toInputDate = (date: Date) => date.toISOString().split('T')[0] ?? '';
const today = new Date();
const lastWeek = new Date();
lastWeek.setDate(today.getDate() - 7);

const startDate = ref(toInputDate(lastWeek));
const endDate = ref(toInputDate(today));
const sessions = ref<TelemetrySession[]>([]);
const loading = ref(false);
const openingId = ref<string | null>(null);
const limitReached = ref(false);
const error = ref<string | null>(null);
const hasSearched = ref(false);

async function fetchSessions() {
  loading.value = true;
  error.value = null;
  limitReached.value = false;
  hasSearched.value = true;
  try {
    const data = await telemetryApi.getSessions(startDate.value, endDate.value);
    sessions.value = data.sessions || [];
    limitReached.value = !!data.meta?.limit_reached;
  } catch (err) {
    error.value = requestErrorMessage(err);
    sessions.value = [];
  } finally {
    loading.value = false;
  }
}

async function openSession(session: TelemetrySession) {
  if (openingId.value) return;
  openingId.value = session.session_id;
  error.value = null;
  try {
    const timeline = await telemetryApi.getSessionTimeline(session.session_id);
    emit('open', timeline, session);
  } catch (err) {
    error.value = requestErrorMessage(err);
  } finally {
    openingId.value = null;
  }
}


// Hora da sessão no fuso de quem assiste
function formatSessionTime(value: string) {
  if (!value) return '-';
  return new Date(parseTelemetryTimestamp(value)).toLocaleString(undefined, {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
    timeZoneName: 'short'
  });
}

function formatDuration(start: string, end: string) {
  if (!start || !end) return '-';
  const minutes = Math.round(Math.max(parseTelemetryTimestamp(end) - parseTelemetryTimestamp(start), 0) / 60000);
  return minutes < 1 ? t('replay.sessions.under_a_minute') : t('replay.sessions.minutes', { n: minutes });
}
</script>

<template>
  <div class="replay-dashboard">
    <header class="dashboard-header">
      <h1>{{ t('replay.title') }} <span>({{ appName }})</span></h1>
    </header>

    <main class="dashboard-content">
      <form class="search-panel" @submit.prevent="fetchSessions">
        <label class="form-group">
          <span>{{ t('replay.sessions.start_date') }}</span>
          <input v-model="startDate" type="date" />
        </label>
        <label class="form-group">
          <span>{{ t('replay.sessions.end_date') }}</span>
          <input v-model="endDate" type="date" />
        </label>
        <button type="submit" class="btn-primary" :disabled="loading">
          {{ loading ? t('replay.sessions.searching') : t('replay.sessions.search') }}
        </button>
      </form>
      <p class="search-hint">{{ t('replay.sessions.utc_hint') }}</p>

      <div v-if="limitReached" class="alert-warning">{{ t('replay.limit_reached') }}</div>
      <div v-if="error" class="alert-error" role="alert">{{ error }}</div>

      <table v-if="sessions.length > 0" class="sessions-table">
        <thead>
          <tr>
            <th>{{ t('replay.sessions.student') }}</th>
            <th>{{ t('replay.sessions.login') }}</th>
            <th>{{ t('replay.sessions.started') }}</th>
            <th>{{ t('replay.sessions.duration') }}</th>
            <th>{{ t('replay.sessions.events') }}</th>
            <th><span class="sr-only">{{ t('replay.sessions.watch') }}</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="session in sessions" :key="session.session_id">
            <td><strong>{{ session.student_name }}</strong></td>
            <td>{{ session.student_login }}</td>
            <td>{{ formatSessionTime(session.session_start) }}</td>
            <td>{{ formatDuration(session.session_start, session.session_end) }}</td>
            <td>{{ session.event_count }}</td>
            <td>
              <button class="btn-primary" :disabled="!!openingId" @click="openSession(session)">
                {{ openingId === session.session_id ? t('replay.sessions.opening') : t('replay.sessions.watch') }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else-if="!loading && hasSearched && !error" class="empty-state">{{ t('replay.sessions.empty') }}</p>
    </main>
  </div>
</template>

<style scoped>
.replay-dashboard { height: 100%; overflow-y: auto; background: #f8fafc; }
.dashboard-header { background: #1e293b; color: white; padding: 1rem 2rem; }
.dashboard-header h1 { margin: 0; font-size: 1.5rem; }
.dashboard-header span { font-weight: normal; color: #94a3b8; font-size: 1rem; }
.dashboard-content { padding: 2rem; max-width: 1000px; margin: 0 auto; }
.search-panel { display: flex; gap: 1rem; align-items: flex-end; background: white; padding: 1rem; border-radius: 8px; margin-bottom: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
.search-hint { margin: 0 0 1.5rem; font-size: 0.85rem; color: #64748b; }
.form-group { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.85rem; font-weight: bold; color: #475569; }
.form-group input { padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 4px; font: inherit; font-weight: normal; }
.btn-primary { background: #2563eb; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer; font-weight: bold; }
.btn-primary:hover:not(:disabled) { background: #1d4ed8; }
.btn-primary:disabled { opacity: 0.6; cursor: default; }
.sessions-table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
.sessions-table th, .sessions-table td { padding: 1rem; text-align: left; border-bottom: 1px solid #e2e8f0; }
.alert-warning, .alert-error { padding: 1rem; border-radius: 4px; margin-bottom: 1rem; }
.alert-warning { background: #fef08a; color: #854d0e; }
.alert-error { background: #fecaca; color: #991b1b; }
.empty-state { color: #64748b; text-align: center; padding: 2rem; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
</style>
