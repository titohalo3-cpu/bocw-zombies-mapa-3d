// Constantes y utilidades puras de la escena 3D (valores de DESIGN.md → «Escena 3D» y «Movimiento»).
// Los hex viven aquí porque three.js no puede leer las variables CSS de tokens.css.
import { esNivelEter } from '../../store/useAtlas.js'
import { BoxGeometry, EdgesGeometry, PlaneGeometry } from 'three'

export const COLOR = {
  fondo: '#08090d',
  suelo: '#0f1117',
  rejillaCelda: '#1b1f2a',
  rejillaSeccion: '#2a2f3d',
  bloque: { subterraneo: '#2a2346', baja: '#2b3140', superior: '#3b4356' },
  arista: '#7a819a',
  aristaActiva: '#a9aec0',
  zonaResaltada: '#3d2a66',
  zonaResaltadaEmisivo: '#b26bff',
  zonaResaltadaArista: '#c48cff',
  ambiente: '#9aa3c7',
  principal: '#e9e4ff',
  contra: '#b26bff',
  terreno: '#232b30'   // mezcla para las zonas exteriores (terreno a ras, algo distinto del bloque)
}

// Los pines flotan por encima de los modelos 3D (el Pack-a-Punch mide ~2,2)
export const ELEVACION_PIN = 1.8
export const alturaPin = (poi) => poi.pos[1] + ELEVACION_PIN

// Duraciones en segundos (DESIGN.md → Movimiento)
export const TIEMPO = {
  capaPlanta: 0.4,      // cambio de planta
  resalte: 0.6,         // destello de la zona resaltada
  vuelo: 0.9,           // vuelo de cámara a un POI
  latido: 1.6           // latido del marcador seleccionado
}

// Opacidades objetivo según el estado de la planta
// `suelo` = losa, `volumen` = muros, `arista` = líneas de contorno.
export const OPACIDAD = {
  suelo: { todos: 0.92, activa: 1, tenue: 0.12, oculta: 0 },
  volumen: { todos: 0.9, activa: 1, tenue: 0.07, oculta: 0 },
  arista: { todos: 0.85, activa: 1, tenue: 0.18, oculta: 0 }
}

export const TIPOS_ZONA = ['interior', 'exterior', 'patio', 'tunel']
export const tipoZona = (z) => (TIPOS_ZONA.includes(z.tipo) ? z.tipo : 'interior')

// Altura real de los muros de una zona según su tipo (los interiores se dibujan a ~60 % para ver dentro)
export function altoZona(z) {
  switch (tipoZona(z)) {
    case 'exterior': return 0.12
    case 'patio': return 0.8
    case 'tunel': return Math.max(z.alto, 2)
    default: return Math.min(z.alto, Math.max(1.2, z.alto * 0.6))
  }
}

// Geometrías compartidas por todas las zonas (se escalan con `scale`)
export const CAJA = new BoxGeometry(1, 1, 1)
export const ARISTAS_CAJA = new EdgesGeometry(CAJA)
export const PLANO_SUELO = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2)

const RE_SUBTERRANEO = /s[oó]tano|subterr|b[uú]nker|catacumba|cripta|mina|t[uú]nel|laboratorio inferior/i

// Asigna a cada planta (ordenada por altura) la clave de color de bloque
function claveColor(nivel, esPrimeraSobreRasante) {
  if (nivel.y < 0 || RE_SUBTERRANEO.test(`${nivel.id} ${nivel.nombre}`)) return 'subterraneo'
  return esPrimeraSobreRasante ? 'baja' : 'superior'
}

// Prepara todo lo derivado de un mapa una sola vez: plantas ordenadas con color,
// zonas y POIs agrupados por planta, límites y separación de la vista explosionada.
export function prepararMapa(mapa) {
  const ordenadas = [...mapa.niveles].sort((a, b) => a.y - b.y)
  let primera = true
  const niveles = ordenadas.map((n, indice) => {
    const clave = claveColor(n, false)
    let k = clave
    if (clave !== 'subterraneo') {
      k = primera ? 'baja' : 'superior'
      primera = false
    }
    return { ...n, eter: !!n.eter, indice, color: COLOR.bloque[k] }
  })
  // índice de la vista explosionada dentro de su grupo (mundo real / Éter oscuro)
  for (const grupo of [niveles.filter((n) => !n.eter), niveles.filter((n) => n.eter)]) grupo.forEach((n, i) => { n.indice = i })
  const reales = niveles.filter((n) => !n.eter)
  const base = reales.length ? reales : niveles
  const porId = Object.fromEntries(niveles.map((n) => [n.id, n]))
  const primero = niveles[0]

  const zonasPorNivel = Object.fromEntries(niveles.map((n) => [n.id, []]))
  for (const z of mapa.zonas) (zonasPorNivel[z.nivel] || zonasPorNivel[primero.id]).push(z)
  const poisPorNivel = Object.fromEntries(niveles.map((n) => [n.id, []]))
  for (const p of mapa.pois) (poisPorNivel[p.nivel] || poisPorNivel[primero.id]).push(p)
  // Hitos del mapa (opcional): solo los que tienen tipo y posición válidos
  const detallesPorNivel = Object.fromEntries(niveles.map((n) => [n.id, []]))
  for (const d of mapa.detalles || []) {
    if (!d || typeof d.tipo !== 'string' || !Array.isArray(d.pos)) continue
    ;(detallesPorNivel[d.nivel] || detallesPorNivel[primero.id]).push(d)
  }

  // Límites en planta (X/Z) y en altura
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, maxY = -Infinity
  const enBase = new Set(base.map((n) => n.id))
  for (const z of mapa.zonas) {
    const n = porId[z.nivel] || primero
    if (!enBase.has(n.id)) continue
    minX = Math.min(minX, z.pos[0] - z.tam[0] / 2)
    maxX = Math.max(maxX, z.pos[0] + z.tam[0] / 2)
    minZ = Math.min(minZ, z.pos[1] - z.tam[1] / 2)
    maxZ = Math.max(maxZ, z.pos[1] + z.tam[1] / 2)
    maxY = Math.max(maxY, n.y + altoZona(z))
  }
  for (const n of base) {
    for (const d of detallesPorNivel[n.id]) maxY = Math.max(maxY, n.y + Math.min(d.alto ?? 2, 12))
  }
  if (!Number.isFinite(minX)) { minX = minZ = -10; maxX = maxZ = 10; maxY = base[0].y + 3 }
  const minY = base[0].y
  const ancho = maxX - minX
  const fondo = maxZ - minZ
  const tam = Math.max(ancho, fondo, 8)
  // Las plantas se separan más en la vista «todas» para que los muros de la de abajo se lean
  const separacion = Math.max(2.4, tam * 0.08)
  const extra = (base.length - 1) * separacion
  const altoTotal = maxY + extra - minY

  return {
    mapa,
    niveles,
    nivelPorId: porId,
    zonasPorNivel,
    poisPorNivel,
    detallesPorNivel,
    separacion,
    limites: {
      min: [minX, minY, minZ],
      max: [maxX, maxY + extra, maxZ],
      centro: [(minX + maxX) / 2, minY + altoTotal / 2, (minZ + maxZ) / 2],
      ancho, fondo, alto: altoTotal, tam,
      radio: 0.5 * Math.hypot(ancho, fondo, altoTotal)
    }
  }
}

// Límites de una sola planta (para encuadrarla al filtrar). Sin desplazamiento explosionado.
export function limitesNivel(datos, nivelId) {
  const n = datos.nivelPorId[nivelId]
  const zonas = datos.zonasPorNivel[nivelId] || []
  if (!n || !zonas.length) return datos.limites
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, alto = 0
  for (const z of zonas) {
    minX = Math.min(minX, z.pos[0] - z.tam[0] / 2); maxX = Math.max(maxX, z.pos[0] + z.tam[0] / 2)
    minZ = Math.min(minZ, z.pos[1] - z.tam[1] / 2); maxZ = Math.max(maxZ, z.pos[1] + z.tam[1] / 2)
    alto = Math.max(alto, altoZona(z))
  }
  const ancho = maxX - minX, fondo = maxZ - minZ, tam = Math.max(ancho, fondo, 8)
  return {
    min: [minX, n.y, minZ], max: [maxX, n.y + alto, maxZ],
    centro: [(minX + maxX) / 2, n.y + alto / 2, (minZ + maxZ) / 2],
    ancho, fondo, alto, tam, radio: 0.5 * Math.hypot(ancho, fondo, alto)
  }
}

// Desplazamiento vertical de una planta en la vista explosionada
export function desplazamientoNivel(datos, nivelId, nivelActivo) {
  if (nivelActivo !== 'todos') return 0
  return (datos.nivelPorId[nivelId]?.indice ?? 0) * datos.separacion
}

// Estado visual de una planta respecto al filtro
// «oculta»: el Éter oscuro fuera de su vista, o el mundo real mientras se mira el Éter
export function estadoNivel(nivelId, nivelActivo) {
  const eter = esNivelEter(nivelId)
  if (nivelActivo === 'todos') return eter ? 'oculta' : 'todos'
  if (esNivelEter(nivelActivo) !== eter) return 'oculta'
  return nivelActivo === nivelId ? 'activa' : 'tenue'
}

// Zona que contiene un POI (o la más cercana de su planta)
export function zonaDePoi(datos, poi) {
  const zonas = datos.zonasPorNivel[poi.nivel] || []
  let mejor = null
  let mejorD = Infinity
  for (const z of zonas) {
    const dx = Math.max(Math.abs(poi.pos[0] - z.pos[0]) - z.tam[0] / 2, 0)
    const dz = Math.max(Math.abs(poi.pos[2] - z.pos[1]) - z.tam[1] / 2, 0)
    const d = dx * dx + dz * dz
    if (d < mejorD) { mejorD = d; mejor = z }
  }
  return mejor
}

// Posición y objetivo de cámara que encuadran el mapa completo.
// vista: 'perspectiva' | 'cenital'. fov en grados; aspecto = ancho / alto.
export function calcularEncuadre(limites, fov, aspecto, vista) {
  const vf = (fov * Math.PI) / 180
  const hf = 2 * Math.atan(Math.tan(vf / 2) * aspecto)
  const [cx, cy, cz] = limites.centro
  if (vista === 'cenital') {
    const dist = Math.max(
      (limites.fondo / 2) / Math.tan(vf / 2),
      (limites.ancho / 2) / Math.tan(hf / 2)
    ) * 1.12 + limites.alto
    return { pos: [cx, cy + dist, cz + dist * 0.012], objetivo: [cx, cy, cz], dist }
  }
  // Perspectiva: distancia mínima a la que las 8 esquinas de la caja del mapa caben en pantalla
  const d = [0.45, 0.7, 0.85]
  const l = Math.hypot(d[0], d[1], d[2])
  const dx = d[0] / l, dy = d[1] / l, dz = d[2] / l
  // base de la cámara: derecha = up × d, arriba = d × derecha
  const rl = Math.hypot(dz, dx)
  const rx = dz / rl, rz = -dx / rl
  const ux = dy * rz, uy = dz * rx - dx * rz, uz = -dy * rx
  const tv = Math.tan(vf / 2), th = Math.tan(hf / 2)
  let dist = 0
  for (const x of [limites.min[0], limites.max[0]]) {
    for (const y of [limites.min[1], limites.max[1]]) {
      for (const z of [limites.min[2], limites.max[2]]) {
        const px = x - cx, py = y - cy, pz = z - cz
        const prof = px * dx + py * dy + pz * dz
        const dh = Math.abs(px * rx + pz * rz)
        const dv = Math.abs(px * ux + py * uy + pz * uz)
        dist = Math.max(dist, prof + dh / th, prof + dv / tv)
      }
    }
  }
  // En móvil vertical se acerca más (la maqueta llena el ancho; las esquinas lejanas del cubo se recortan)
  dist *= aspecto < 0.8 ? 0.8 : 0.92
  return {
    pos: [cx + dx * dist, cy + dy * dist, cz + dz * dist],
    objetivo: [cx, cy, cz],
    dist
  }
}
