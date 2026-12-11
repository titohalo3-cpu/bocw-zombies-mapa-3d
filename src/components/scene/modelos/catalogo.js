// Catálogo de máquinas: diseños originales, inspirados solo en la función de cada una.
// Cada entrada recibe un Constructor y dibuja la pieza mirando a +z con el suelo en y = 0.
// Las piezas `luz` toman el color de acento de cada POI (poi.color o el de su capa).
import { Constructor, PALETA as P } from './construir.js'

export const MODELOS_VALIDOS = [
  'pap', 'ventaja', 'caja', 'mesa', 'arsenal', 'arma-pared', 'trampa', 'teletransporte', 'generador', 'objeto'
]

const POR_CATEGORIA = {
  ventaja: 'ventaja', arma: 'arma-pared', caja: 'caja', servicio: 'mesa', trampa: 'trampa', ee: 'objeto', intel: 'ninguno'
}

// Modelo de un POI: el declarado (`poi.modelo`) o, si falta, el de su categoría. Como los datos
// antiguos no distinguen el Pack-a-Punch de una mesa, se deduce también del nombre.
export function tipoDeModelo(poi) {
  if (poi.modelo) return MODELOS_VALIDOS.includes(poi.modelo) ? poi.modelo : null
  const n = poi.nombre || ''
  if (poi.categoria === 'servicio') {
    if (/pack|punch/i.test(n)) return 'pap'
    if (/arsenal/i.test(n)) return 'arsenal'
  }
  if (/teletransport|teleport/i.test(n)) return 'teletransporte'
  if (/generador/i.test(n)) return 'generador'
  const t = POR_CATEGORIA[poi.categoria]
  return t && t !== 'ninguno' ? t : null
}

// Color de acento por defecto de los modelos que lo necesitan distinto al de su capa
export const ACENTO_POR_DEFECTO = { pap: '#b26bff', teletransporte: '#b26bff' }

const DIBUJOS = {
  // Pieza estrella: base robusta, cuerpo con bahía frontal y bandeja, engranajes laterales,
  // rodillos de entrada, bobina y antena arriba. ~2,3 x 2,6 x 1,7
  pap(c) {
    c.sombra(1.6, 1.25)
    c.caja(2.3, 0.22, 1.7, 0, 0, 0, P.aceroOsc)
    c.caja(2.0, 0.04, 0.04, 0, 0.09, 0.87, 0.9, { luz: true })
    // cuerpo y pilares laterales
    c.caja(1.9, 1.35, 1.3, 0, 0.22, -0.05, P.acero)
    for (const s of [-1, 1]) c.caja(0.14, 1.35, 1.36, s * 0.98, 0.22, -0.05, P.aceroOsc)
    // bahía frontal (hueco oscuro, marco y brillo interior)
    c.caja(1.25, 0.62, 0.1, 0, 0.5, 0.6, P.negro)
    c.caja(1.42, 0.07, 0.14, 0, 1.12, 0.62, P.borde)
    c.caja(1.42, 0.07, 0.14, 0, 0.43, 0.62, P.borde)
    for (const s of [-1, 1]) c.caja(0.07, 0.76, 0.14, s * 0.675, 0.43, 0.62, P.borde)
    c.caja(1.0, 0.36, 0.02, 0, 0.62, 0.66, 1, { luz: true })
    // rodillos de entrada dentro de la bahía
    c.cil(0.06, 0.06, 1.1, 0, 0.55, 0.62, P.aceroClaro, { eje: 'x' })
    c.cil(0.06, 0.06, 1.1, 0, 0.8, 0.62, P.aceroClaro, { eje: 'x' })
    // bandeja donde entra el arma
    c.caja(1.2, 0.06, 0.5, 0, 0.4, 0.86, P.aceroClaro)
    c.caja(1.2, 0.1, 0.04, 0, 0.4, 1.12, P.aceroClaro)
    // engranajes a los lados
    for (const s of [-1, 1]) {
      c.cil(0.38, 0.38, 0.1, s * 1.12, 1.0, -0.2, P.borde, { eje: 'x', seg: 10 })
      c.toro(0.38, 0.05, s * 1.14, 1.0, -0.2, P.aceroClaro, { eje: 'x' })
      c.cil(0.13, 0.13, 0.16, s * 1.15, 1.0, -0.2, 1, { eje: 'x', luz: true })
      c.cil(0.24, 0.24, 0.1, s * 1.12, 0.58, 0.3, P.borde, { eje: 'x', seg: 8 })
      c.cil(0.08, 0.08, 0.14, s * 1.14, 0.58, 0.3, 0.7, { eje: 'x', luz: true })
    }
    // piso superior con banda luminosa
    c.caja(1.5, 0.3, 1.0, 0, 1.57, -0.05, P.aceroOsc)
    c.caja(1.2, 0.06, 0.02, 0, 1.7, 0.46, 0.9, { luz: true })
    // bobina
    c.cil(0.16, 0.2, 0.18, 0.45, 1.87, -0.1, P.aceroClaro)
    c.cil(0.07, 0.07, 0.5, 0.45, 2.05, -0.1, P.borde)
    for (let i = 0; i < 4; i++) c.toro(0.15, 0.03, 0.45, 2.12 + i * 0.1, -0.1, 1, { eje: 'y', luz: true })
    c.esfera(0.09, 0.45, 2.58, -0.1, 1, { luz: true })
    // antena
    c.cil(0.025, 0.025, 0.6, -0.5, 1.87, -0.3, P.borde)
    c.esfera(0.06, -0.5, 2.5, -0.3, 0.8, { luz: true })
  },

  // Máquina expendedora alta y estrecha con panel frontal iluminado
  ventaja(c) {
    c.sombra(0.75, 0.65)
    c.caja(1.0, 0.12, 0.8, 0, 0, 0, P.aceroOsc)
    c.caja(0.9, 1.8, 0.7, 0, 0.12, 0, P.acero)
    c.caja(0.96, 0.12, 0.76, 0, 1.92, 0, P.aceroOsc)
    c.caja(0.66, 1.0, 0.03, 0, 0.72, 0.36, 1, { luz: true })
    for (const y of [0.96, 1.2, 1.44]) c.caja(0.64, 0.035, 0.05, 0, y, 0.375, P.negro)
    c.caja(0.74, 0.04, 0.06, 0, 1.72, 0.365, P.borde)
    c.caja(0.74, 0.04, 0.06, 0, 0.7, 0.365, P.borde)
    for (const s of [-1, 1]) c.caja(0.04, 1.06, 0.06, s * 0.35, 0.69, 0.365, P.borde)
    c.caja(0.5, 0.2, 0.07, 0, 0.3, 0.36, P.negro)
    c.caja(0.54, 0.03, 0.12, 0, 0.24, 0.4, P.borde)
    c.caja(0.6, 0.07, 0.02, 0, 1.95, 0.385, 0.8, { luz: true })
  },

  // Cofre de madera alargado con tapa, flejes y un leve halo
  caja(c) {
    c.sombra(1.25, 0.85)
    c.caja(1.5, 0.45, 0.8, 0, 0.03, 0, P.madera)
    c.caja(1.54, 0.03, 0.84, 0, 0.47, 0, 0.8, { luz: true })
    c.caja(1.58, 0.22, 0.88, 0, 0.5, 0, P.maderaClara)
    c.caja(1.36, 0.1, 0.68, 0, 0.72, 0, P.maderaClara)
    for (const x of [-0.55, 0.55]) {
      c.caja(0.1, 0.5, 0.84, x, 0.03, 0, P.aceroOsc)
      c.caja(0.1, 0.25, 0.92, x, 0.5, 0, P.aceroOsc)
      c.caja(0.1, 0.12, 0.72, x, 0.72, 0, P.aceroOsc)
    }
    c.caja(0.14, 0.2, 0.04, 0, 0.24, 0.42, 1, { luz: true })
    c.toro(1.05, 0.025, 0, 0.05, 0, 0.6, { eje: 'y', seg: 24, luz: true })
  },

  // Banco de trabajo con tablero, tornillo de banco, martillo, engranaje y lámpara
  mesa(c) {
    c.sombra(1.15, 0.75)
    for (const x of [-0.7, 0.7]) for (const z of [-0.3, 0.3]) c.caja(0.1, 0.8, 0.1, x, 0, z, P.madera)
    c.caja(1.6, 0.1, 0.8, 0, 0.8, 0, P.aceroClaro)
    c.caja(1.5, 0.04, 0.7, 0, 0.9, 0, P.maderaClara)
    c.caja(1.4, 0.06, 0.6, 0, 0.28, 0, P.madera)
    c.caja(0.5, 0.3, 0.7, 0.4, 0.46, 0, P.aceroOsc)
    c.caja(0.2, 0.025, 0.03, 0.4, 0.6, 0.36, 0.8, { luz: true })
    c.caja(0.22, 0.2, 0.2, 0.6, 0.94, 0.15, P.aceroOsc)
    c.cil(0.015, 0.015, 0.3, 0.6, 1.08, 0.32, P.borde, { eje: 'z' })
    c.caja(0.38, 0.03, 0.03, -0.45, 0.94, 0.18, P.madera, { rot: [0, 25, 0] })
    c.caja(0.1, 0.07, 0.05, -0.3, 0.94, 0.14, P.borde, { rot: [0, 25, 0] })
    c.cil(0.16, 0.16, 0.04, -0.05, 0.94, -0.1, P.borde, { seg: 8 })
    c.cil(0.05, 0.05, 0.06, -0.05, 0.94, -0.1, 1, { luz: true })
    c.cil(0.08, 0.08, 0.03, -0.62, 0.94, -0.25, P.aceroOsc)
    c.cil(0.015, 0.015, 0.5, -0.62, 0.97, -0.25, P.borde)
    c.caja(0.16, 0.07, 0.12, -0.62, 1.45, -0.19, P.aceroOsc)
    c.esfera(0.05, -0.62, 1.42, -0.13, 1, { luz: true })
  },

  // Armario trasero con puertas y mostrador delante con armas y munición
  arsenal(c) {
    c.sombra(1.3, 0.95)
    c.caja(1.9, 1.9, 0.5, 0, 0, -0.4, P.acero)
    for (const s of [-1, 1]) {
      c.caja(0.9, 1.6, 0.04, s * 0.47, 0.15, -0.13, P.aceroOsc)
      c.caja(0.04, 0.3, 0.03, s * 0.1, 0.8, -0.1, 0.9, { luz: true })
    }
    c.caja(2.0, 0.1, 0.6, 0, 1.9, -0.4, P.aceroOsc)
    c.caja(1.2, 0.06, 0.02, 0, 1.93, -0.09, 1, { luz: true })
    c.caja(1.9, 0.9, 0.45, 0, 0, 0.3, P.aceroClaro)
    c.caja(2.0, 0.07, 0.6, 0, 0.9, 0.3, P.aceroOsc)
    c.caja(1.7, 0.04, 0.02, 0, 0.5, 0.53, 1, { luz: true })
    c.caja(0.7, 0.05, 0.06, -0.45, 0.97, 0.25, P.negro, { rot: [0, 8, 0] })
    c.caja(0.22, 0.04, 0.05, -0.12, 1.0, 0.22, P.negro)
    c.caja(0.3, 0.16, 0.2, 0.6, 0.97, 0.3, P.madera)
  },

  // Placa vertical sobre dos postes con la silueta abstracta de un arma
  'arma-pared'(c) {
    c.sombra(0.75, 0.4)
    c.caja(1.0, 0.12, 0.4, 0, 0, 0, P.aceroOsc)
    for (const s of [-1, 1]) c.caja(0.08, 1.4, 0.08, s * 0.42, 0.12, -0.05, P.aceroOsc)
    c.caja(0.86, 1.1, 0.06, 0, 0.4, -0.05, P.acero)
    c.caja(0.94, 0.05, 0.09, 0, 1.5, -0.05, P.borde)
    c.caja(0.94, 0.05, 0.09, 0, 0.37, -0.05, P.borde)
    for (const s of [-1, 1]) c.caja(0.05, 1.13, 0.09, s * 0.45, 0.37, -0.05, P.borde)
    // silueta: culata, cuerpo, cañón, empuñadura, cargador y mira
    c.caja(0.2, 0.1, 0.02, -0.28, 0.9, -0.01, 1, { luz: true, rot: [0, 0, -10] })
    c.caja(0.34, 0.12, 0.02, 0.02, 0.92, -0.01, 1, { luz: true })
    c.caja(0.3, 0.04, 0.02, 0.3, 0.95, -0.01, 1, { luz: true })
    c.caja(0.06, 0.16, 0.02, -0.02, 0.76, -0.01, 1, { luz: true, rot: [0, 0, 15] })
    c.caja(0.07, 0.2, 0.02, 0.1, 0.74, -0.01, 1, { luz: true, rot: [0, 0, -10] })
    c.caja(0.05, 0.04, 0.02, 0.2, 1.02, -0.01, 1, { luz: true })
    c.caja(0.5, 0.03, 0.02, 0, 0.55, -0.01, 0.5, { luz: true })
  },

  // Pieza baja con franjas de aviso, emisor central con bobinas y pilotos en las esquinas
  trampa(c) {
    c.sombra(1.35, 1.35)
    c.caja(1.7, 0.2, 1.7, 0, 0, 0, P.aceroOsc)
    for (let i = 0; i < 8; i++) {
      const col = i % 2 ? P.negro : P.aviso
      const t = -0.75 + i * 0.214
      c.caja(0.21, 0.03, 0.18, t, 0.2, 0.76, col)
      c.caja(0.21, 0.03, 0.18, t, 0.2, -0.76, col)
      if (i > 0 && i < 7) {
        c.caja(0.18, 0.03, 0.21, 0.76, 0.2, t, col)
        c.caja(0.18, 0.03, 0.21, -0.76, 0.2, t, col)
      }
    }
    c.cil(0.45, 0.5, 0.1, 0, 0.2, 0, P.aceroClaro)
    c.cil(0.14, 0.18, 0.55, 0, 0.3, 0, P.borde)
    for (const y of [0.5, 0.65, 0.8]) c.toro(0.21, 0.035, 0, y, 0, 1, { eje: 'y', luz: true })
    c.esfera(0.1, 0, 0.95, 0, 1, { luz: true })
    for (const x of [-0.68, 0.68]) for (const z of [-0.68, 0.68]) {
      c.caja(0.1, 0.18, 0.1, x, 0.2, z, P.aceroClaro)
      c.esfera(0.06, x, 0.42, z, 0.9, { luz: true })
    }
  },

  // Plataforma circular con anillo emisivo y tres pilones
  teletransporte(c) {
    c.sombra(1.4, 1.4)
    c.cil(1.05, 1.15, 0.14, 0, 0, 0, P.aceroOsc, { seg: 16 })
    c.cil(0.85, 0.85, 0.03, 0, 0.14, 0, P.negro, { seg: 16 })
    c.toro(0.95, 0.05, 0, 0.19, 0, 1, { eje: 'y', seg: 24, luz: true })
    c.toro(0.55, 0.03, 0, 0.17, 0, 0.6, { eje: 'y', seg: 20, luz: true })
    for (let i = 0; i < 3; i++) {
      const a = ((i * 120 + 30) * Math.PI) / 180
      const x = Math.cos(a) * 1.0
      const z = Math.sin(a) * 1.0
      c.caja(0.14, 0.7, 0.14, x, 0.14, z, P.acero, { rot: [0, -(i * 120 + 30), 0] })
      c.caja(0.08, 0.12, 0.08, x, 0.84, z, 1, { luz: true })
    }
    c.cil(0.02, 0.02, 0.7, 0, 0.17, 0, 0.5, { luz: true })
  },

  // Cilindro con bobinas de cobre, caja de control y piloto
  generador(c) {
    c.sombra(0.95, 0.95)
    c.cil(0.62, 0.7, 0.18, 0, 0, 0, P.aceroOsc, { seg: 12 })
    c.cil(0.5, 0.5, 1.0, 0, 0.18, 0, P.acero, { seg: 12 })
    for (const y of [0.4, 0.7, 1.0]) c.toro(0.52, 0.06, 0, y, 0, P.cobre, { eje: 'y', seg: 12 })
    for (const y of [0.55, 0.85]) c.toro(0.51, 0.02, 0, y, 0, 0.8, { eje: 'y', seg: 12, luz: true })
    c.cil(0.55, 0.5, 0.1, 0, 1.18, 0, P.aceroClaro, { seg: 12 })
    c.cil(0.1, 0.1, 0.25, 0, 1.28, 0, P.borde)
    c.esfera(0.1, 0, 1.58, 0, 1, { luz: true })
    c.caja(0.34, 0.4, 0.2, 0, 0.3, 0.56, P.aceroOsc)
    c.caja(0.2, 0.1, 0.02, 0, 0.55, 0.67, 1, { luz: true })
  },

  // Pedestal pequeño con un cristal flotante (pasos de Easter Egg)
  objeto(c) {
    c.sombra(0.6, 0.6)
    c.cil(0.32, 0.38, 0.14, 0, 0, 0, P.aceroOsc, { seg: 8 })
    c.cil(0.2, 0.24, 0.42, 0, 0.14, 0, P.acero, { seg: 8 })
    c.cil(0.34, 0.3, 0.06, 0, 0.56, 0, P.aceroClaro, { seg: 8 })
    c.toro(0.3, 0.025, 0, 0.63, 0, 0.9, { eje: 'y', luz: true })
    c.cil(0.015, 0.015, 0.2, 0, 0.64, 0, 0.6, { luz: true })
    c.octa(0.2, 0, 0.98, 0, 1, { luz: true })
  }
}

// Geometrías compartidas por todas las instancias de un tipo (se crean una sola vez)
const CACHE = new Map()
export function geometriaModelo(tipo) {
  if (!DIBUJOS[tipo]) return null
  if (!CACHE.has(tipo)) {
    const c = new Constructor()
    DIBUJOS[tipo](c)
    CACHE.set(tipo, c.resultado())
  }
  return CACHE.get(tipo)
}
