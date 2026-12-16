import { describe, it, expect } from 'vitest';
import { useReplayEngine, formatReplayTime, parseTelemetryTimestamp } from '../useReplayEngine';
import type { TelemetryEvent } from '../../types/telemetry';

const at = (seconds: number, action_name: string, payload: any = {}): TelemetryEvent => ({
  event_type: action_name === 'project_loaded' ? 'system' : 'mutation',
  action_name,
  payload,
  client_timestamp: new Date(Date.UTC(2026, 0, 1, 10, 0, seconds)).toISOString(),
  _relativeTime: 0
});

function setup() {
  const engine = useReplayEngine();
  const applied: string[] = [];
  const frameZeros: any[] = [];
  engine.onFrameZero(state => { frameZeros.push(state); applied.length = 0; });
  engine.onEvent((ev, isSeeking) => applied.push(`${ev.action_name}${isSeeking ? '*' : ''}`));
  engine.loadTimeline([
    at(0, 'project_loaded', { initial_state: { n: 0 } }),
    at(2, 'a'),
    at(5, 'b'),
    at(9, 'c')
  ]);
  return { engine, applied, frameZeros };
}

describe('useReplayEngine', () => {
  it('carrega o Frame Zero e calcula o tempo relativo e a duração', () => {
    const { engine, frameZeros } = setup();
    expect(frameZeros).toEqual([{ n: 0 }]);
    expect(engine.duration.value).toBe(9000);
    expect(engine.timeline.value.map(e => e._relativeTime)).toEqual([0, 2000, 5000, 9000]);
  });

  it('seek recomeça do Frame Zero e aplica só os eventos até o tempo pedido, marcados como seek', () => {
    const { engine, applied, frameZeros } = setup();
    engine.seekTo(6000);
    expect(applied).toEqual(['a*', 'b*']);
    expect(engine.currentTime.value).toBe(6000);

    // Voltar no tempo refaz tudo do começo
    engine.seekTo(3000);
    expect(applied).toEqual(['a*']);
    expect(frameZeros).toHaveLength(3);
    expect(engine.isSeeking.value).toBe(false);
  });

  it('lê o horário do servidor (DATETIME(3) em UTC, sem fuso) como UTC', () => {
    const utc = Date.UTC(2026, 9, 15, 22, 6, 52, 168);
    expect(parseTelemetryTimestamp('2026-10-15 22:06:52.168')).toBe(utc);
    expect(parseTelemetryTimestamp('2026-10-15T22:06:52.168Z')).toBe(utc);
    expect(parseTelemetryTimestamp('2026-10-15T19:06:52.168-03:00')).toBe(utc);
  });

  it('calcula o tempo relativo com os horários no formato do servidor', () => {
    const engine = useReplayEngine();
    engine.loadTimeline([
      { event_type: 'system', action_name: 'project_loaded', payload: {}, client_timestamp: '2026-10-15 22:06:52.168', _relativeTime: 0 },
      { event_type: 'mutation', action_name: 'a', payload: {}, client_timestamp: '2026-10-15 22:07:01.000', _relativeTime: 0 }
    ]);
    expect(engine.timeline.value.map(e => e._relativeTime)).toEqual([0, 8832]);
    expect(engine.duration.value).toBe(8832);
  });

  it('formata o tempo em mm:ss', () => {
    expect(formatReplayTime(0)).toBe('00:00');
    expect(formatReplayTime(65_999)).toBe('01:05');
  });
});
