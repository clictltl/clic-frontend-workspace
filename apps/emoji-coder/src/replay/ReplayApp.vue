<template>
  <div class="replay-app">
    <!-- MODO 1: BUSCA DE SESSÕES -->
    <ReplaySessionList v-if="viewMode === 'dashboard'" app-name="Emoji Coder" @open="openTimeline" />

    <!-- MODO 2: O REPRODUTOR (MÁQUINA DO TEMPO) -->
    <div v-else class="replay-player">
      <ReplayPlayerBar :engine="engine" @back="closePlayer" />

      <!-- CORPO DO REPRODUTOR (SPLIT VIEW) -->
      <div class="player-body">
        <!-- Esquerda: O Palco do Fantasma -->
        <main class="player-stage">
          <div class="blockly-wrapper">
            <div ref="blocklyDiv" class="blockly-container"></div>
          </div>
          <div class="canvas-wrapper">
            <GridCanvas :engine="turtleEngine" :speed-ms="currentSpeedMs" />
          </div>
        </main>

        <!-- Direita: O Log da Sessão (Event Feed) -->
        <ReplayEventFeed :engine="engine" :describe="describeEvent" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted, onUnmounted, computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useReplayEngine, ReplaySessionList, ReplayPlayerBar, ReplayEventFeed } from '@clic/shared';
import type { TelemetryEvent, ReplayEventView } from '@clic/shared';

import * as Blockly from 'blockly/core';
import 'blockly/blocks';
import { getLibrary, compileWorkspaceToAST } from '@/libraries';
import { blocklyMediaOptions } from '@clic/shared/src/blockly/media';
import { getTutorialChallenges } from '@/tutorials'; // <-- Adicionado
import { useProjectStore } from '@/shared/stores/projectStore'; // <-- Adicionado
import { registerFieldColour } from '@blockly/field-colour'; 
import { Puzzle, Zap, Settings, Pin } from '@lucide/vue';

// Importações do Motor da Tartaruga
import GridCanvas from '@/editor/components/canvas/GridCanvas.vue';
import { TurtleEngine } from '@/shared/engine/interpreter';

const viewMode = ref<'dashboard' | 'player'>('dashboard');

const { t, locale, fallbackLocale } = useI18n(); 

const loadBlocklyLocale = async (vueLocale: string) => {
  const blocklyLocalesMap: Record<string, () => Promise<any>> = {
    'pt-br': () => import('blockly/msg/pt-br'),
    'en': () => import('blockly/msg/en')
  };

  const tryLoad = async (langPath: string) => {
    const loader = blocklyLocalesMap[langPath];
    if (loader) {
      const msgModule = await loader();
      Blockly.setLocale(msgModule.default || msgModule);
    }
  };

  const lowerLocale = vueLocale.toLowerCase();

  try {
    await tryLoad(lowerLocale);
  } catch (error) {
    try {
      const prefix = lowerLocale.split('-')[0] || 'en';
      await tryLoad(prefix);
    } catch (e) {
      try {
        const fallback = (fallbackLocale.value as string).toLowerCase();
        await tryLoad(fallback);
      } catch (critical) {}
    }
  }
  
  // Evita campos vazios na customização das funções
  Blockly.Msg['PROCEDURES_DEFNORETURN_TITLE'] = (t('emojiCoder.blocks.define') as string);
};

onMounted(async () => {
  // Hidrata a memória global do Blockly ANTES do relógio do Fantasma começar!
  await loadBlocklyLocale(locale.value);
  // Registra extensões do Blockly de forma global apenas uma vez
  registerFieldColour();
});

watch(locale, async (newLocale) => {
  await loadBlocklyLocale(newLocale);
});

// --- PLAYER STATE ---
const engine = useReplayEngine();
const blocklyDiv = ref<HTMLElement | null>(null);
let workspace: Blockly.WorkspaceSvg | null = null;

// Sincroniza os blocos do Fantasma com a memória (Store)
const syncPhantomToStore = () => {
  if (!workspace) return;
  const ast = compileWorkspaceToAST(workspace);
  const workspaceJson = Blockly.serialization.workspaces.save(workspace);
  projectStore.updateWorkspaceSilent(workspaceJson, ast);
};

// Olha para o futuro na linha do tempo para descobrir qual ID o Blockly
// deu para o bloco "Start" na tela do aluno, garantindo que as conexões funcionem!
const findStartBlockId = (fromTime: number) => {
  const futureEvents = engine.timeline.value.filter(e => e._relativeTime >= fromTime);
  const createdIds = new Set();
  
  for (const ev of futureEvents) {
    const name = ev.action_name;
    
    // Identifica se é um evento de mudança de fase
    const isPhaseChange = name === 'challenge_navigate' || name === 'challenge_next_button' || name === 'loadChallenge';
    
    if (isPhaseChange) {
      // Eventos de mudança de fase disparam em "rajadas" (ex: o clique e a mutação do Pinia ocorrem milissegundos de diferença).
      // Se a mudança de fase ocorreu a menos de 1 segundo (1000ms) do início desta transição, faz parte do mesmo pacote.
      // Se ocorreu muito tempo depois, o aluno foi para a PRÓXIMA fase, então abortamos a busca.
      if ((ev._relativeTime - fromTime) < 1000) continue;
      break; 
    }
    
    const p = ev.payload;
    if (!p) continue;

    // Registra todos os blocos novos que o aluno puxou nesta fase
    if (name === 'blockly_create') {
      if (p.blockId) createdIds.add(p.blockId);
      if (p.ids) p.ids.forEach((id: string) => createdIds.add(id));
      continue;
    }
    
    // Se qualquer outro evento mencionar um bloco que NÃO foi criado acima, ESTE É O START!
    if (p.blockId && !createdIds.has(p.blockId)) return p.blockId;
    if (p.newParentId && !createdIds.has(p.newParentId)) return p.newParentId;
    if (p.oldParentId && !createdIds.has(p.oldParentId)) return p.oldParentId;
  }
  return undefined; 
};

/// --- MOTOR DA TARTARUGA (FANTASMA) ---
const projectStore = useProjectStore();
let currentLibId = 'turtle-grade-4';

const worldConfig = ref({ gridWidth: 8, gridHeight: 8, startX: 0, startY: 0 });

// Resgata a velocidade real que o aluno usou (1 a 5)
const studentSpeedLevel = ref(3);
const currentSpeedMs = computed(() => {
  const baseMs = [250, 150, 100, 40, 5][studentSpeedLevel.value - 1] || 100;
  return baseMs / engine.playbackSpeed.value;
});

const turtleEngine = new TurtleEngine(() => currentSpeedMs.value);

// Se o pesquisador pausar a "Máquina", pausamos a tartaruga. 
// Mas se a fita acabar, deixamos a tartaruga terminar a sua animação final!
watch(engine.isPlaying, (playing) => {
  if (!playing && engine.currentTime.value < engine.duration.value && turtleEngine.state.status === 'RUNNING') {
    turtleEngine.pause();
  } else if (playing && turtleEngine.state.status === 'PAUSED') {
    turtleEngine.play([], worldConfig.value.gridWidth, worldConfig.value.gridHeight); // Isso apenas retoma a execução sem resetar
  }
});

// Como cada evento aparece na linha do tempo: o nome bruto da ação e os detalhes da mutação do Blockly
const describeEvent = (ev: TelemetryEvent): ReplayEventView => {
  const type = ev.event_type; // 'mutation', 'semantic' ou 'system'
  const p = ev.payload ?? {};
  const label = ev.action_name;

  if (type === 'mutation') {
    // Esconde o dump gigante do Pinia
    if (ev.action_name === 'loadChallenge') return { icon: Settings, label, kind: 'system' };

    let details: string;
    if (ev.action_name === 'blockly_create' && p.json?.type) {
      details = t('emojiCoder.replay.block', { type: p.json.type });
    } else if (ev.action_name === 'blockly_change') {
      details = t('emojiCoder.replay.field_change', { name: p.name, from: String(p.oldValue), to: String(p.newValue) });
    } else if (ev.action_name === 'blockly_move') {
      details = p.reason && p.reason.includes('connect')
        ? t('emojiCoder.replay.connected', { id: p.newParentId })
        : t('emojiCoder.replay.moved', { position: String(p.newCoordinate) });
    } else if (ev.action_name === 'blockly_delete') {
      details = t('emojiCoder.replay.deleted', { ids: p.ids?.join(', ') ?? '' });
    } else {
      details = JSON.stringify(p);
    }
    return { icon: Puzzle, label, details };
  }

  if (type === 'semantic') {
    let details = '';
    if (ev.action_name === 'engine_play') {
      details = t('emojiCoder.replay.engine_speed', { speed: p.speed });
    } else if (ev.action_name === 'engine_complete' || ev.action_name === 'engine_success'
      || ev.action_name.startsWith('challenge_') || ev.action_name === 'reveal_tip') {
      details = '';
    } else if (Object.keys(p).length > 0) {
      details = JSON.stringify(p);
    }
    return { icon: Zap, label, details };
  }

  if (type === 'system') return { icon: Settings, label, details: t('emojiCoder.replay.structural') };
  return { icon: Pin, label };
};

// --- O CORAÇÃO DO FANTASMA ---
let lastRenderedChallenge = -1;

engine.onFrameZero((initialState) => {
  lastRenderedChallenge = -1;

  if (!blocklyDiv.value) return;
  if (workspace) workspace.dispose();

  workspace = Blockly.inject(blocklyDiv.value, {
    readOnly: true,
    scrollbars: true,
    ...blocklyMediaOptions,
    zoom: { controls: true, wheel: false } 
  });

  // 1. Hidrata a Store quebrando a referência (Deep Clone) para o Replay não corromper o log original
  const safeInitialState = JSON.parse(JSON.stringify(initialState));
  projectStore.loadProject(safeInitialState);
  currentLibId = initialState.config?.libraryId || 'turtle-grade-4';

  // Força o carregamento do cenário exato (maçãs, paredes e posições) do desafio inicial
  const challenges = getTutorialChallenges(currentLibId, t as any);
  const initIdx = projectStore.activeChallengeIndex || 0;
  if (challenges.length > 0 && challenges[initIdx]) {
    projectStore.loadChallenge(initIdx, challenges[initIdx]);
  }

  // 2. Salva as configurações do mundo e prepara a Tartaruga
  const conf = projectStore.project.config;
  worldConfig.value = {
    gridWidth: conf.gridWidth ?? 8,
    gridHeight: conf.gridHeight ?? 8,
    startX: conf.startX ?? 0,
    startY: conf.startY ?? 0
  };
  turtleEngine.reset(worldConfig.value.startX, worldConfig.value.startY, worldConfig.value.gridWidth, worldConfig.value.gridHeight);

  // 3. Carrega a Biblioteca e injeta no Blockly E na TurtleEngine
  const libId = conf.libraryId || 'turtle-grade-4';
  try {
    const activeLibrary = getLibrary(libId);
    activeLibrary.registerBlocks(t as any);
    activeLibrary.registerParsers();
    turtleEngine.clearHandlers();
    activeLibrary.registerEngineHandlers(turtleEngine);
  } catch (e) {
    console.warn("Biblioteca não encontrada.", e);
  }

  if (safeInitialState.blocksWorkspace && Object.keys(safeInitialState.blocksWorkspace).length > 0) {
    const stateToLoad = safeInitialState.blocksWorkspace;
    
    // ORDENAÇÃO DE SEGURANÇA: Garante que as Definições sejam lidas antes das Chamadas no Frame Zero
    if (stateToLoad.blocks && Array.isArray(stateToLoad.blocks.blocks)) {
      stateToLoad.blocks.blocks.sort((a: any, b: any) => {
        const aIsDef = a.type && a.type.startsWith('procedures_def');
        const bIsDef = b.type && b.type.startsWith('procedures_def');
        if (aIsDef && !bIsDef) return -1;
        if (!aIsDef && bIsDef) return 1;
        return 0;
      });
    }

    Blockly.serialization.workspaces.load(stateToLoad, workspace);
  } else {
    const startBlockId = findStartBlockId(0);
    const startBlock = workspace.newBlock('start', startBlockId); 
    startBlock.initSvg();
    startBlock.render();
    startBlock.moveBy(40, 40);
  }
});

engine.onEvent((event, isSeeking) => {
  if (!workspace) return;

  const name = event.action_name;

  // Aplica as Mutações ao Blockly
  if (name.startsWith('blockly_')) {
    try {
      Blockly.Events.disable();
      const blocklyEvent = Blockly.Events.fromJson(event.payload, workspace);
      if (blocklyEvent) blocklyEvent.run(true);
      
      // MÁGICA 1: Salva o progresso do fantasma na memória do Replay!
      syncPhantomToStore(); 
    } catch (err) {
      console.warn("Falha ao aplicar evento fantasma", event, err);
    } finally {
      Blockly.Events.enable();
    }
  } 
  // ... (Deixe os if/else do engine_play, engine_pause, engine_step e engine_reset INTACTOS aqui no meio) ...
  else if (name === 'engine_play') {
    if (isSeeking) return; // <-- MÁGICA: Evita que a tartaruga corra loucamente durante viagens temporais
    if (event.payload && event.payload.speed) studentSpeedLevel.value = event.payload.speed;
    const ast = compileWorkspaceToAST(workspace);
    turtleEngine.play(ast, worldConfig.value.gridWidth, worldConfig.value.gridHeight, worldConfig.value.startX, worldConfig.value.startY);
  } else if (name === 'engine_pause') {
    turtleEngine.pause();
  } else if (name === 'engine_reset') {
    turtleEngine.reset(worldConfig.value.startX, worldConfig.value.startY, worldConfig.value.gridWidth, worldConfig.value.gridHeight);
  } else if (name === 'engine_step') {
    const ast = compileWorkspaceToAST(workspace);
    turtleEngine.step(ast, worldConfig.value.gridWidth, worldConfig.value.gridHeight, worldConfig.value.startX, worldConfig.value.startY);
  }
  // Interceptador Mágico: Suporta logs antigos (loadChallenge) e novos (challenge_navigate)
  else if (name === 'challenge_navigate' || name === 'challenge_next_button' || name === 'loadChallenge') {
    let toIndex = undefined;

    // Resolve onde está o index, dependendo se é evento semântico novo ou mutação antiga do Pinia
    if (name === 'loadChallenge') {
      if (event.payload?.args && event.payload.args.length > 0) toIndex = event.payload.args[0];
    } else {
      toIndex = event.payload?.toIndex;
    }

    // Se encontramos o nível e ele é diferente do que já está desenhado na tela
    if (toIndex !== undefined && lastRenderedChallenge !== toIndex) {
      lastRenderedChallenge = toIndex;
      
      const challenges = getTutorialChallenges(currentLibId, t as any);
      if (challenges[toIndex]) {
        // 1. Atualiza a Store (maçãs e grade do GridCanvas)
        projectStore.loadChallenge(toIndex, challenges[toIndex]);
        
        // 2. Atualiza e Reseta a Tartaruga
        const conf = projectStore.project.config;
        worldConfig.value = { 
          gridWidth: conf.gridWidth ?? 8, gridHeight: conf.gridHeight ?? 8, 
          startX: conf.startX ?? 0, startY: conf.startY ?? 0 
        };
        turtleEngine.reset(worldConfig.value.startX, worldConfig.value.startY, worldConfig.value.gridWidth, worldConfig.value.gridHeight);

        // 3. Limpa a tela do Fantasma (Eventos desligados só no clear)
        Blockly.Events.disable();
        workspace.clear();
        
        // REATIVAMOS OS EVENTOS: O Blockly exige isso para registrar Funções (Procedures).
        Blockly.Events.enable();
        
        // 4. Se o aluno já havia trabalhado nesta fase antes, recupera a memória!
        const rawState = projectStore.project.config.tutorialSavedWorkspaces?.[toIndex];
        
        if (rawState && Object.keys(rawState).length > 0) {
          // Deep clone para não mutar a Store
          const safeState = JSON.parse(JSON.stringify(rawState));
          
          // ORDENAÇÃO DE SEGURANÇA: Garante que as Definições sejam lidas antes das Chamadas
          if (safeState.blocks && Array.isArray(safeState.blocks.blocks)) {
            safeState.blocks.blocks.sort((a: any, b: any) => {
              const aIsDef = a.type && a.type.startsWith('procedures_def');
              const bIsDef = b.type && b.type.startsWith('procedures_def');
              if (aIsDef && !bIsDef) return -1;
              if (!aIsDef && bIsDef) return 1;
              return 0;
            });
          }
          
          Blockly.serialization.workspaces.load(safeState, workspace);
        } else {
          // Fase virgem: cria o Start com o ID "Vidente"
          const startBlockId = findStartBlockId(event._relativeTime);
          const startBlock = workspace.newBlock('start', startBlockId);
          startBlock.initSvg();
          startBlock.render();
          startBlock.moveBy(40, 40);
        }
        
        syncPhantomToStore();
      }
    }
  }
});

// --- CONTROLES DA TELA ---
// A busca entrega a linha do tempo já carregada (os erros aparecem nela)
const openTimeline = async (timeline: TelemetryEvent[]) => {
  viewMode.value = 'player';
  await nextTick();
  engine.loadTimeline(timeline);
};

const closePlayer = () => {
  engine.reset();
  if (workspace) workspace.dispose();
  workspace = null;
  viewMode.value = 'dashboard';
};

onUnmounted(() => {
  engine.pause();
  if (workspace) workspace.dispose();
});
</script>

<style scoped>
.replay-app { height: 100vh; overflow: hidden; background-color: #f8fafc; font-family: sans-serif; }

/* REPRODUTOR (PLAYER) */
.replay-player { display: flex; flex-direction: column; height: 100vh; }
.player-body { display: flex; flex: 1; min-height: 0; }

/* O Palco é dividido em Lógica (Blockly) e Execução (Canvas) */
.player-stage { flex: 7; display: flex; flex-direction: row; min-width: 0; }
.blockly-wrapper { flex: 6; position: relative; border-right: 2px solid #cbd5e1; }
.blockly-container { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }

.canvas-wrapper {
  flex: 4;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f3f4f6;
  overflow: hidden;
  position: relative;
  padding: 1rem;
}
</style>
