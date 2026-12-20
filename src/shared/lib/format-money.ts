const KOPECKS_IN_RUBLE = 100

export function formatMoney(kopecks: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: kopecks % KOPECKS_IN_RUBLE === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(kopecks / KOPECKS_IN_RUBLE)
}
