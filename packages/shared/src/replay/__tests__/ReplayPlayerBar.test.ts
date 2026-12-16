import { describe, it, expect } from 'vitest';
import { createApp, h, nextTick } from 'vue';
import { i18n } from '../../i18n';
import ReplayPlayerBar from '../ReplayPlayerBar.vue';
import { useReplayEngine } from '../useReplayEngine';

describe('ReplayPlayerBar', () => {
  it('o tempo andando não remarca o menu de velocidade (com ele aberto, isso travava a página)', async () => {
    const engine = useReplayEngine();
    const root = document.createElement('div');
    const app = createApp({ render: () => h(ReplayPlayerBar, { engine }) });
    app.use(i18n);
    app.mount(root);

    const select = root.querySelector('select')!;
    expect(select.value).toBe('1');

    // Com o menu aberto, a opção em destaque muda antes do "change"; o redesenho não pode desfazer isso
    select.value = '8';
    engine.currentTime.value = 500;
    await nextTick();
    expect(root.querySelector('.time-label')!.textContent).toBe('00:00');
    expect(select.value).toBe('8');

    // Escolher a opção muda a velocidade do relógio
    select.dispatchEvent(new Event('change'));
    expect(engine.playbackSpeed.value).toBe(8);
    app.unmount();
  });
});
