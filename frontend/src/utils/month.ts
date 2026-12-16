// Lista única de meses, usada por todas as funções do arquivo
const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

function toMonthString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function getCurrentMonth(): string {
  return toMonthString(new Date());
}

export function getToday(): string {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  return `${toMonthString(now)}-${day}`;
}

export function addMonths(month: string, amount: number): string {
  const [year, m] = month.split('-').map(Number);
  return toMonthString(new Date(year, m - 1 + amount, 1));
}

export function formatMonthLabel(month: string): string {
  const [year, m] = month.split('-').map(Number);
  return `${MONTHS[m - 1]} ${year}`;
}

export function formatMonthShort(month: string): string {
  const [, m] = month.split('-').map(Number);
  return MONTHS[m - 1].slice(0, 3).toUpperCase();
}

export function getYear(month: string): number {
  return Number(month.split('-')[0]);
}