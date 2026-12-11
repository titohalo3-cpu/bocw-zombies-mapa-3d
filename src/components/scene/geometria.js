// Geometría de las zonas: losa de suelo, muros con huecos para las puertas y aristas.
// Todo se construye una vez por zona (useMemo en Zona.jsx) y se fusiona en una sola malla.
import { BoxGeometry, EdgesGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { altoZona, tipoZona } from './constantes.js'

export const GROSOR_MURO = 0.25
const TOLERANCIA_VECINA = 0.75   // separación máxima para considerar que dos zonas se tocan
const LADOS = ['n', 's', 'e', 'o']

// Grosor de la losa de suelo según el tipo (el terreno exterior es casi plano)
export const grosorLosa = (tipo) => (tipo === 'exterior' ? 0.12 : tipo === 'interior' ? 0.3 : 0.25)

// Rectángulo de una zona: x0, x1, z0, z1
const rect = (z) => ({
  x0: z.pos[0] - z.tam[0] / 2, x1: z.pos[0] + z.tam[0] / 2,
  z0: z.pos[1] - z.tam[1] / 2, z1: z.pos[1] + z.tam[1] / 2
})

// Puertas de una zona (`en` es la posición 0..1 a lo largo del lado; `ancho` en unidades).
// Si la zona declara `puertas`, se respetan. Si no, se deducen:
//  · un hueco centrado en cada tramo de muro compartido con otra zona de la misma planta
//    (n = -z, s = +z, e = +x, o = -x), de ancho ~45 % del tramo (entre 1,6 y 3,2);
//  · un túnel abre además sus dos extremos cortos;
//  · si la zona queda sin ninguna puerta, un hueco centrado en el lado sur (+z), para que nunca sea una caja cerrada.
// El exterior no tiene muros, así que no necesita puertas.
export function puertasDeZona(zona, hermanas) {
  const tipo = tipoZona(zona)
  if (tipo === 'exterior') return []
  if (Array.isArray(zona.puertas)) {
    return zona.puertas.filter((p) => LADOS.includes(p?.lado)).map((p) => ({
      lado: p.lado,
      en: Math.min(1, Math.max(0, Number.isFinite(p.en) ? p.en : 0.5)),
      ancho: Math.max(0.8, Number.isFinite(p.ancho) ? p.ancho : 2.4)
    }))
  }
  const r = rect(zona)
  const largoLado = { n: zona.tam[0], s: zona.tam[0], e: zona.tam[1], o: zona.tam[1] }
  const puertas = []
  for (const v of hermanas) {
    if (v === zona) continue
    const q = rect(v)
    const solX = [Math.max(r.x0, q.x0), Math.min(r.x1, q.x1)]
    const solZ = [Math.max(r.z0, q.z0), Math.min(r.z1, q.z1)]
    const tramos = [
      ['n', Math.abs(q.z1 - r.z0) <= TOLERANCIA_VECINA, solX, r.x0],
      ['s', Math.abs(q.z0 - r.z1) <= TOLERANCIA_VECINA, solX, r.x0],
      ['o', Math.abs(q.x1 - r.x0) <= TOLERANCIA_VECINA, solZ, r.z0],
      ['e', Math.abs(q.x0 - r.x1) <= TOLERANCIA_VECINA, solZ, r.z0]
    ]
    for (const [lado, toca, [a, b], origen] of tramos) {
      if (!toca || b - a < 1.5) continue
      puertas.push({
        lado,
        en: ((a + b) / 2 - origen) / largoLado[lado],
        ancho: Math.min(3.2, Math.max(1.6, (b - a) * 0.45))
      })
    }
  }
  if (tipo === 'tunel') {
    const alLargoX = zona.tam[0] >= zona.tam[1]
    for (const lado of alLargoX ? ['e', 'o'] : ['n', 's']) {
      if (!puertas.some((p) => p.lado === lado)) puertas.push({ lado, en: 0.5, ancho: Math.min(3, (alLargoX ? zona.tam[1] : zona.tam[0]) * 0.6) })
    }
  }
  if (!puertas.length) puertas.push({ lado: 's', en: 0.5, ancho: Math.min(3, zona.tam[0] * 0.4) })
  return puertas
}

// Intervalos de muro [a, b] dentro de [ini, fin] que quedan entre los huecos
function tramosDeMuro(huecos, ini, fin) {
  const orden = huecos.map((h) => [h.c - h.a / 2, h.c + h.a / 2]).sort((x, y) => x[0] - y[0])
  const salida = []
  let cursor = ini
  for (const [a, b] of orden) {
    if (b <= cursor) continue
    if (a > cursor) salida.push([cursor, Math.min(a, fin)])
    cursor = Math.max(cursor, b)
  }
  if (cursor < fin) salida.push([cursor, fin])
  return salida.filter(([a, b]) => b - a > 0.05)
}

const caja = (w, h, d, x, y, z) => new BoxGeometry(w, h, d).translate(x, y, z)

// Muros de la zona (en coordenadas locales: centro de la zona en x/z, suelo en y = 0) y
// geometría de aristas (losa + muros). `muros` es null si la zona no tiene muros.
export function construirZona(zona, puertas) {
  const tipo = tipoZona(zona)
  const [ancho, fondo] = zona.tam
  const g = grosorLosa(tipo)
  const losa = caja(ancho, g, fondo, 0, -g / 2, 0)
  const alto = altoZona(zona)

  if (tipo === 'exterior') {
    return { muros: null, aristas: new EdgesGeometry(losa, 20), alto }
  }

  const t = Math.min(tipo === 'tunel' ? GROSOR_MURO * 1.4 : GROSOR_MURO, ancho / 3, fondo / 3)
  const cajas = []
  const centroDe = (lado, L) =>
    puertas.filter((p) => p.lado === lado).map((p) => ({ c: (p.en - 0.5) * L, a: p.ancho }))

  // n y s recorren todo el ancho; e y o van entre ellos para no solaparse en las esquinas
  for (const lado of ['n', 's']) {
    const z = (lado === 'n' ? -1 : 1) * (fondo / 2 - t / 2)
    for (const [a, b] of tramosDeMuro(centroDe(lado, ancho), -ancho / 2, ancho / 2)) {
      cajas.push(caja(b - a, alto, t, (a + b) / 2, alto / 2, z))
    }
  }
  for (const lado of ['e', 'o']) {
    const x = (lado === 'e' ? 1 : -1) * (ancho / 2 - t / 2)
    for (const [a, b] of tramosDeMuro(centroDe(lado, fondo), -fondo / 2 + t, fondo / 2 - t)) {
      cajas.push(caja(t, alto, b - a, x, alto / 2, (a + b) / 2))
    }
  }

  const muros = cajas.length ? mergeGeometries(cajas) : null
  cajas.forEach((c) => c.dispose())
  const todo = mergeGeometries([losa, ...(muros ? [muros] : [])])
  const aristas = new EdgesGeometry(todo, 20)
  losa.dispose()
  todo.dispose()
  return { muros, aristas, alto }
}
