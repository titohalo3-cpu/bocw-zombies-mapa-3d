import { useSyncExternalStore } from 'react'

const CONSULTA = '(prefers-reduced-motion: reduce)'

const suscribir = (cb) => {
  const mq = window.matchMedia(CONSULTA)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

// Lectura puntual (para usar dentro de efectos y manejadores)
export const movimientoReducido = () => window.matchMedia(CONSULTA).matches

// true si el usuario pide movimiento reducido (se actualiza si cambia el ajuste)
export function useMovimientoReducido() {
  return useSyncExternalStore(suscribir, movimientoReducido, () => false)
}

// true en pantallas estrechas (< 640 px), donde se simplifican las etiquetas
const CONSULTA_MOVIL = '(max-width: 639px)'
const suscribirMovil = (cb) => {
  const mq = window.matchMedia(CONSULTA_MOVIL)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
export function useEsMovil() {
  return useSyncExternalStore(suscribirMovil, () => window.matchMedia(CONSULTA_MOVIL).matches, () => false)
}
