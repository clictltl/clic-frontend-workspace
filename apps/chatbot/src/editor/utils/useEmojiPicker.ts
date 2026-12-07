import { useI18n } from 'vue-i18n';
import ptI18n from '@emoji-mart/data/i18n/pt.json';

/** Tamanho padrão do seletor do emoji-mart (usado para posicionar o popover). */
export const EMOJI_PICKER_SIZE = { width: 352, height: 435 };

/**
 * Traduções do emoji-mart por código curto, empacotadas no app. Sem `i18n`, o Picker baixa a tradução
 * do cdn.jsdelivr.net (terceiro) para qualquer idioma que não seja 'en' (o inglês já vem embutido).
 * Idioma novo na plataforma: incluir a tradução aqui (lista em node_modules/@emoji-mart/data/i18n/).
 */
const EMOJI_I18N: Record<string, unknown> = { pt: ptI18n };

/** Idioma e tradução do Picker; sem tradução local, fica em inglês em vez de buscar no CDN. */
export function emojiPickerLocale(appLocale: string): { locale: string; i18n?: unknown } {
  const code = appLocale.split('-')[0]!; // emoji-mart usa códigos curtos ('pt', 'en')
  const i18n = EMOJI_I18N[code];
  return i18n ? { locale: code, i18n } : { locale: 'en' };
}

/**
 * Cria (sob demanda) o seletor do emoji-mart dentro de um container.
 * O posicionamento/abertura do popover fica com quem usa, que controla o foco.
 */
export function useEmojiPicker(onSelect: (emoji: string) => void) {
  const { locale } = useI18n();
  let picker: HTMLElement | null = null;

  async function mount(container: HTMLElement | null) {
    if (picker || !container) return;
    const [{ Picker }, data] = await Promise.all([import('emoji-mart'), import('@emoji-mart/data')]);
    picker = new Picker({
      data: (data as any).default || data,
      ...emojiPickerLocale(locale.value),
      set: 'native', // os outros sets baixam as imagens dos emojis do CDN
      theme: 'light',
      onEmojiSelect: (emoji: { native: string }) => onSelect(emoji.native)
    }) as unknown as HTMLElement;
    container.appendChild(picker);
  }

  return { mount };
}
