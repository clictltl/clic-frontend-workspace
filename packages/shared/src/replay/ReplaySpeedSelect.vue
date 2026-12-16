<script setup lang="ts">
import { useI18n } from 'vue-i18n';

/**
 * Velocidade do replay. Fica num componente próprio de propósito: a barra de controles é redesenhada
 * a cada quadro enquanto toca (o tempo muda), e um <select> redesenhado com o menu aberto perde a
 * seleção e deixa o menu nativo travando os cliques da página. Aqui ele só muda quando a velocidade muda.
 * Sem v-model: no <select>, o v-model remarca a opção a cada atualização.
 */
defineProps<{ modelValue: number }>();
const emit = defineEmits<{ 'update:modelValue': [speed: number] }>();

const { t } = useI18n();
const SPEEDS = [1, 2, 4, 8];

const onChange = (event: Event) => emit('update:modelValue', Number((event.target as HTMLSelectElement).value));
</script>

<template>
  <select class="speed-select" :value="modelValue" :aria-label="t('replay.player.speed')" @change="onChange">
    <option v-for="speed in SPEEDS" :key="speed" :value="speed">{{ t('replay.player.speed_option', { n: speed }) }}</option>
  </select>
</template>

<style scoped>
.speed-select { background: #1e293b; color: white; border: 1px solid #475569; padding: 0.4rem; border-radius: 4px; font-weight: bold; }
</style>
