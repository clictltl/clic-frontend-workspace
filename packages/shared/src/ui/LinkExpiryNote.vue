<template>
  <p v-if="date" class="link-expiry-note">
    <CalendarClock :size="14" aria-hidden="true" />
    <span>{{ t('modals.link_expiry.expires_at', { date }) }}</span>
  </p>
</template>

<script setup lang="ts">
// Prazo de um link de aluno (compartilhar, publicar, formulário). Links de professor vêm com null e não mostram nada.
import { computed } from 'vue';
import { CalendarClock } from '@lucide/vue';
import { useI18n } from 'vue-i18n';
import { formatSiteDate } from '../utils/siteDate';

const props = defineProps<{ expiresAt?: string | null }>();

const { t, locale } = useI18n();
const date = computed(() => formatSiteDate(props.expiresAt, locale.value));
</script>

<style scoped>
.link-expiry-note {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.5;
  color: #6b7280;
}
.link-expiry-note svg { flex-shrink: 0; }
</style>
