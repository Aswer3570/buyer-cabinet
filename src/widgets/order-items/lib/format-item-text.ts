// В учётной системе диапазон записан через дефис.
export function formatEta(eta: string): string {
  return eta.replace(/(\d)-(\d)/g, '$1–$2')
}

// Неразрывный пробел не даёт размеру «3000 мм» распасться на две строки.
export function keepUnits(name: string): string {
  return name.replace(/(\d) (мм|м)(?=$|[\s,])/g, '$1\u00a0$2')
}
