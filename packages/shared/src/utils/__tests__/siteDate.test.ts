import { describe, it, expect } from 'vitest';
import { formatSiteDate } from '../siteDate';

describe('formatSiteDate', () => {
  it('mostra o dia da string, sem conversão de fuso', () => {
    // 23h50 no horário do site: em UTC já seria o dia seguinte
    expect(formatSiteDate('2027-01-01 23:50:00', 'pt-BR')).toBe('01/01/2027');
  });

  it('respeita o idioma', () => {
    expect(formatSiteDate('2027-03-09 10:00:00', 'en')).toBe('3/9/27');
  });

  it('aceita só a data', () => {
    expect(formatSiteDate('2027-12-31', 'pt-BR')).toBe('31/12/2027');
  });

  it('devolve null para vazio ou formato inválido', () => {
    expect(formatSiteDate(null, 'pt-BR')).toBeNull();
    expect(formatSiteDate(undefined, 'pt-BR')).toBeNull();
    expect(formatSiteDate('', 'pt-BR')).toBeNull();
    expect(formatSiteDate('01/01/2027', 'pt-BR')).toBeNull();
    expect(formatSiteDate('2027-02-31 00:00:00', 'pt-BR')).toBeNull();
  });
});
