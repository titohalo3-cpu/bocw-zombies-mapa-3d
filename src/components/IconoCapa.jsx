import { Orbit, FlaskConical, Crosshair, Box, Wrench, Zap, FileText } from 'lucide-react'
import { CAPA_POR_ID } from '../data/capas.js'

// Iconos SVG de trazo 1,5 px (DESIGN.md). Compartido por la UI y los marcadores 3D.
export const ICONOS = {
  orbita: Orbit, matraz: FlaskConical, mira: Crosshair, caja: Box,
  llave: Wrench, rayo: Zap, documento: FileText
}

export default function IconoCapa({ capa, size = 16, className, ...resto }) {
  const Icono = ICONOS[CAPA_POR_ID[capa]?.icono] || Orbit
  return <Icono size={size} strokeWidth={1.5} aria-hidden="true" className={className} {...resto} />
}
