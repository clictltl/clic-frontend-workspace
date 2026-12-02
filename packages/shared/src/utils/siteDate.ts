/**
 * Formata uma data do WordPress ("AAAA-MM-DD HH:MM:SS", no horário do site e sem fuso) só com o dia.
 * Não usa new Date(string): o resultado varia entre navegadores e fusos. Monta a data a partir
 * dos números da própria string, então o dia mostrado é sempre o do servidor.
 * Devolve null para valor vazio ou fora do formato.
 */
export function formatSiteDate(value: string | null | undefined, locale: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value ?? '');
  if (!match) return null;

  const [, y = '', m = '', d = ''] = match;
  const year = Number(y), month = Number(m), day = Number(d);
  const date = new Date(year, month - 1, day);
  // Rejeita datas impossíveis (ex.: 2027-02-31 viraria 03/03)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;

  try {
    return new Intl.DateTimeFormat(locale, { dateStyle: 'short' }).format(date);
  } catch {
    return `${d}/${m}/${y}`;
  }
}
