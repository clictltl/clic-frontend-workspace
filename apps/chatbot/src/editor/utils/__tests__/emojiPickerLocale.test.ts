import { describe, it, expect } from 'vitest';
import ptI18n from '@emoji-mart/data/i18n/pt.json';
import { emojiPickerLocale } from '../useEmojiPicker';

// Sem `i18n`, o emoji-mart baixa a tradução do CDN para qualquer idioma diferente de 'en'
describe('emojiPickerLocale', () => {
  it('pt-BR usa a tradução local em português', () => {
    expect(emojiPickerLocale('pt-BR')).toEqual({ locale: 'pt', i18n: ptI18n });
  });

  it('en usa o inglês embutido', () => {
    expect(emojiPickerLocale('en')).toEqual({ locale: 'en' });
  });

  it('idioma sem tradução local fica em inglês, sem buscar no CDN', () => {
    expect(emojiPickerLocale('es')).toEqual({ locale: 'en' });
  });
});
