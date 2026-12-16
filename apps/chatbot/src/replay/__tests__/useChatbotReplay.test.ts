// @vitest-environment happy-dom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createApp, effectScope } from 'vue';
import { createPinia, setActivePinia, type Pinia } from 'pinia';
import { piniaInteractionHistoryPlugin, telemetryService, useReplayEngine, type TelemetryEvent } from '@clic/shared';
import { HANDLE_OUT } from '../../shared/types/chatbot';
import { useProjectStore } from '../../shared/stores/projectStore';
import { useChatSession } from '../../shared/chat/useChatSession';
import { useChatbotReplay, isV1Session } from '../useChatbotReplay';
import { replayChatSession } from '../replayChatSession';
import { v1Project } from '../../shared/domain/__tests__/v1Fixture';

/**
 * Grava uma sessão de verdade (store com o plugin de histórico + Testar) e confere que o replay,
 * só com os eventos, chega ao mesmo projeto e às mesmas conversas (regra 6).
 */

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));

function newPinia(withHistory: boolean): Pinia {
  const pinia = createPinia();
  if (withHistory) pinia.use(piniaInteractionHistoryPlugin);
  createApp({}).use(pinia);
  setActivePinia(pinia);
  return pinia;
}

/** Captura a telemetria como o servidor a devolveria (eventos em ordem, um segundo entre eles). */
function recordTelemetry() {
  const timeline: TelemetryEvent[] = [];
  const push = (event_type: TelemetryEvent['event_type'], action_name: string, payload: any) => {
    timeline.push({
      event_type, action_name, payload: clone(payload),
      client_timestamp: new Date(Date.UTC(2026, 0, 1, 10, 0, timeline.length)).toISOString(),
      _relativeTime: 0
    });
  };
  vi.spyOn(telemetryService, 'startSession').mockImplementation((_uuid, _app, initial) => {
    timeline.length = 0;
    push('system', 'project_loaded', { initial_state: initial });
  });
  vi.spyOn(telemetryService, 'addMutation').mockImplementation((name, payload) => push('mutation', name, payload));
  vi.spyOn(telemetryService, 'addSemantic').mockImplementation((name, payload) => push('semantic', name, payload ?? {}));
  /** Tempo relativo do último evento gravado (para ir até ele no replay). */
  const lastTime = () => (timeline.length - 1) * 1000;
  return { timeline, lastTime };
}

const visible = (messages: { from: string }[]) => clone(messages);

function replayOf(timeline: TelemetryEvent[]) {
  newPinia(false);
  const engine = useReplayEngine();
  const replay = useChatbotReplay(engine);
  const session = replayChatSession(replay.chat);
  engine.loadTimeline(clone(timeline));
  return { engine, replay, session, store: useProjectStore() };
}

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('chatbot replay', () => {
  it('reproduz o projeto final a partir do Frame Zero, das mutações, do desfazer e do refazer', () => {
    newPinia(true);
    const { timeline, lastTime } = recordTelemetry();
    const store = useProjectStore();
    store.createNew();

    const message = Object.values(store.project.nodes).find(n => n.type === 'message')!;
    const question = store.addConnectedNode('choice_question', { x: 500, y: 100 }, message.id, HANDLE_OUT);
    store.addChoice(question);
    const choiceId = (store.project.nodes[question]!.data as { choices: { id: string }[] }).choices[0]!.id;
    store.renameChoice(question, choiceId, 'Azul');
    const variable = store.addVariable('cor')!;
    const set = store.addNode('set_variable', { x: 900, y: 0 });
    store.setAssignment(set, { variableId: variable, value: { kind: 'random', options: ['a', 'b', 'c'] } });
    store.connect(question, choiceId, set);
    store.moveNodes([{ id: set, position: { x: 950, y: 40 } }]);
    store.deleteNode(message.id);
    store.undo();
    store.undo();
    store.redo();
    const final = JSON.stringify(store.project);

    const { engine, store: replayed } = replayOf(timeline);
    engine.seekTo(lastTime());
    expect(JSON.stringify(replayed.project)).toBe(final);

    // Voltar no tempo e reproduzir de novo dá o mesmo resultado (o log não foi alterado pelo replay)
    engine.seekTo(2000);
    expect(replayed.project.nodes[question]).toBeDefined();
    expect(replayed.project.nodes[set]).toBeUndefined();
    engine.seekTo(lastTime());
    expect(JSON.stringify(replayed.project)).toBe(final);
  });

  it('refaz cada teste com a semente gravada, sobre o projeto do instante em que começou', () => {
    newPinia(true);
    const { timeline, lastTime } = recordTelemetry();
    const store = useProjectStore();
    store.createNew();

    // Início → mensagem → pergunta com 2 opções → sorteio → mensagem com a variável; pergunta aberta na outra opção
    const message = Object.values(store.project.nodes).find(n => n.type === 'message')!;
    const question = store.addConnectedNode('choice_question', { x: 500, y: 0 }, message.id, HANDLE_OUT);
    store.addChoice(question);
    store.addChoice(question);
    const [first, second] = (store.project.nodes[question]!.data as { choices: { id: string }[] }).choices;
    const variable = store.addVariable('sorteio')!;
    const set = store.addConnectedNode('set_variable', { x: 900, y: 0 }, question, first!.id);
    store.setAssignment(set, { variableId: variable, value: { kind: 'random', options: ['um', 'dois', 'três', 'quatro'] } });
    store.addConnectedNode('end', { x: 1300, y: 0 }, set, HANDLE_OUT);
    const open = store.addConnectedNode('open_question', { x: 900, y: 300 }, question, second!.id);
    store.setAnswerVariable(open, variable);

    const scope = effectScope();
    const live = scope.run(() => useChatSession({
      getProject: () => store.project,
      onEvent: (name, payload) => telemetryService.addSemantic(name, payload ?? {}),
      createSeed: () => 987654
    }))!;

    // 1º teste: escolhe a 1ª opção (sorteio); editar no meio não muda o teste em andamento
    live.start();
    vi.runAllTimers();
    store.renameChoice(question, first!.id, 'Renomeada durante o teste');
    live.choose(first!.id);
    vi.runAllTimers();
    const firstRun = { messages: visible(live.messages.value), values: clone(live.values.value), at: lastTime() };

    // 2º teste: recomeça e vai pela pergunta aberta
    live.start();
    vi.runAllTimers();
    live.choose(second!.id);
    vi.runAllTimers();
    live.submit('  minha resposta ');
    vi.runAllTimers();
    const secondRun = { messages: visible(live.messages.value), values: clone(live.values.value), at: lastTime() };
    live.stop();
    scope.stop();

    const { engine, session } = replayOf(timeline);
    engine.seekTo(firstRun.at);
    expect(visible(session.messages.value)).toEqual(firstRun.messages);
    expect(session.values.value).toEqual(firstRun.values);
    expect(session.isEnded.value).toBe(true);

    engine.seekTo(secondRun.at);
    expect(visible(session.messages.value)).toEqual(secondRun.messages);
    expect(session.values.value).toEqual(secondRun.values);

    // preview_stop fecha o teste
    engine.seekTo(lastTime());
    expect(session.isActive.value).toBe(false);
  });

  it('corrige os dicionários vazios que o servidor devolve como lista ([] em vez de {})', () => {
    newPinia(true);
    const { timeline, lastTime } = recordTelemetry();
    const store = useProjectStore();
    store.createNew();
    store.addVariable('nome');
    const final = JSON.stringify(store.project);

    // Como o PHP devolve o Frame Zero: projeto novo sem variáveis nem arquivos
    const fromServer = clone(timeline);
    const initial = fromServer[0]!.payload.initial_state;
    expect(initial.variables).toEqual({});
    initial.variables = [];
    initial.assets = [];

    const { engine, store: replayed } = replayOf(fromServer);
    engine.seekTo(lastTime());
    expect(JSON.stringify(replayed.project)).toBe(final);
  });

  it('reconhece sessões gravadas pela v1 e não tenta aplicá-las ao canvas', () => {
    expect(isV1Session(v1Project())).toBe(true);
    expect(isV1Session({ meta: { version: '2.0.0' }, nodes: {}, edges: {} })).toBe(false);
    expect(isV1Session(null)).toBe(false);

    const at = (s: number) => new Date(Date.UTC(2026, 0, 1, 10, 0, s)).toISOString();
    const { engine, replay, store } = replayOf([
      { event_type: 'system', action_name: 'project_loaded', payload: { initial_state: v1Project() }, client_timestamp: at(0), _relativeTime: 0 },
      { event_type: 'mutation', action_name: 'addBlock', payload: { mutations: [{ op: 'add', path: '/blocks/-', value: {} }] }, client_timestamp: at(1), _relativeTime: 0 }
    ]);
    const before = JSON.stringify(store.project);
    engine.seekTo(1000);
    expect(replay.isV1.value).toBe(true);
    expect(replay.failedEvents.value).toBe(0);
    expect(JSON.stringify(store.project)).toBe(before);
  });

  it('conta os eventos que não puderam ser aplicados, sem parar o replay', () => {
    newPinia(true);
    const { timeline } = recordTelemetry();
    useProjectStore().createNew();
    const at = (s: number) => new Date(Date.UTC(2026, 0, 1, 10, 0, s)).toISOString();
    timeline.push(
      { event_type: 'mutation', action_name: 'deleteNode', payload: { mutations: [{ op: 'remove', path: '/nodes/nao-existe/x' }] }, client_timestamp: at(1), _relativeTime: 0 },
      { event_type: 'mutation', action_name: 'renameProject', payload: { mutations: [{ op: 'replace', path: '/title', value: 'Novo' }] }, client_timestamp: at(2), _relativeTime: 0 }
    );
    const { engine, replay, store } = replayOf(timeline);
    engine.seekTo(2000);
    expect(replay.failedEvents.value).toBe(1);
    expect(store.project.title).toBe('Novo');
  });
});
