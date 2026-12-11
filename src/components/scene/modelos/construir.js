// Constructor de modelos low-poly: junta primitivas de three en solo dos geometrías fusionadas
// (cuerpo con color por vértice y luz con color por vértice) para que cada modelo cueste 2 draw calls.
//
// Convenciones:
//  · Unidades de la maqueta; el modelo mira a +z, el suelo está en y = 0.
//  · `caja` y `cil` (sin `eje`) reciben la y de la BASE; el resto (toro, esfera, octaedro, segmento,
//    piezas con `eje`) reciben la y del CENTRO.
//  · Rotaciones en grados, orden YXZ (se inclina y después se gira en Y).
//  · `color` de una pieza de cuerpo es un hex. En las piezas `luz` puede ser un número (brillo 0..1,
//    que multiplica el color del material: así cada máquina usa su propio acento) o un hex absoluto.
import {
  BoxGeometry, CircleGeometry, Color, CylinderGeometry, Euler, Float32BufferAttribute, Matrix4,
  OctahedronGeometry, Quaternion, SphereGeometry, TorusGeometry, Vector3
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const RAD = Math.PI / 180
const E = new Euler()
const Q = new Quaternion()
const V = new Vector3()
const ESC = new Vector3()
const M = new Matrix4()
const EJE_Y = new Vector3(0, 1, 0)

export const PALETA = {
  acero: '#3a4052',
  aceroClaro: '#59607a',
  aceroOsc: '#242836',
  negro: '#0c0d12',
  borde: '#7a819a',
  madera: '#5b3d26',
  maderaClara: '#6c4a2e',
  cobre: '#b8743e',
  aviso: '#e8c35a',
  suelo: '#12141c'
}

export class Constructor {
  constructor() {
    this.cuerpo = []
    this.luz = []
    this.base = new Matrix4()
  }

  // Sitúa lo que se construya a continuación (posición, giro en Y en grados, escala uniforme)
  origen(x = 0, y = 0, z = 0, giro = 0, escala = 1) {
    this.base.compose(V.set(x, y, z), Q.setFromAxisAngle(EJE_Y, giro * RAD), ESC.setScalar(escala))
    return this
  }

  // Añade una geometría ya creada (se pasa a no indexada, sin uv, con color por vértice)
  _anadir(geo, [x, y, z], rot, color, luz) {
    if (typeof luz === 'string') color = luz // luz con color absoluto (hitos)
    let g = geo.index ? geo.toNonIndexed() : geo
    if (g !== geo) geo.dispose()
    g.deleteAttribute('uv')
    E.set((rot?.[0] || 0) * RAD, (rot?.[1] || 0) * RAD, (rot?.[2] || 0) * RAD, 'YXZ')
    M.compose(V.set(x, y, z), Q.setFromEuler(E), ESC.set(1, 1, 1))
    M.premultiply(this.base)
    g.applyMatrix4(M)
    const c = typeof color === 'number' ? new Color().setScalar(color) : new Color(color)
    const n = g.getAttribute('position').count
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b }
    g.setAttribute('color', new Float32BufferAttribute(arr, 3))
    ;(luz ? this.luz : this.cuerpo).push(g)
    return this
  }

  _eje(geo, eje) {
    if (eje === 'x') geo.rotateZ(Math.PI / 2)
    else if (eje === 'z') geo.rotateX(Math.PI / 2)
    return geo
  }

  caja(w, h, d, x, y, z, color, o = {}) {
    return this._anadir(new BoxGeometry(w, h, d), [x, y + h / 2, z], o.rot, color, o.luz)
  }

  cil(rArriba, rAbajo, h, x, y, z, color, o = {}) {
    const g = this._eje(new CylinderGeometry(rArriba, rAbajo, h, o.seg || 10, 1), o.eje)
    if (o.esc) g.scale(...o.esc)
    return this._anadir(g, [x, o.eje ? y : y + h / 2, z], o.rot, color, o.luz)
  }

  // Anillo de radio mayor R y grosor del tubo r. `eje` = hacia dónde mira el agujero (por defecto z)
  toro(R, r, x, y, z, color, o = {}) {
    const g = new TorusGeometry(R, r, o.segTubo || 5, o.seg || 14)
    if (o.eje === 'y') g.rotateX(Math.PI / 2)
    else if (o.eje === 'x') g.rotateY(Math.PI / 2)
    if (o.esc) g.scale(...o.esc)
    return this._anadir(g, [x, y, z], o.rot, color, o.luz)
  }

  esfera(r, x, y, z, color, o = {}) {
    const g = new SphereGeometry(r, o.seg || 8, o.seg ? Math.ceil(o.seg / 2) : 5)
    if (o.esc) g.scale(...o.esc)
    return this._anadir(g, [x, y, z], o.rot, color, o.luz)
  }

  octa(r, x, y, z, color, o = {}) {
    const g = new OctahedronGeometry(r, 0)
    if (o.esc) g.scale(...o.esc)
    return this._anadir(g, [x, y, z], o.rot, color, o.luz)
  }

  // Pieza alargada entre dos puntos 3D (ancho x grueso de sección)
  segmento(p0, p1, ancho, grueso, color, o = {}) {
    const a = new Vector3(...p0)
    const b = new Vector3(...p1)
    const largo = a.distanceTo(b)
    const g = new BoxGeometry(ancho, largo, grueso)
    const q = new Quaternion().setFromUnitVectors(EJE_Y, b.clone().sub(a).normalize())
    g.applyQuaternion(q)
    const c = a.add(b).multiplyScalar(0.5)
    return this._anadir(g, [c.x, c.y, c.z], null, color, o.luz)
  }

  // Tira plana sobre el suelo entre dos puntos (x, z), de ancho x alto, con base en y
  tira(x0, z0, x1, z1, ancho, alto, y, color, o = {}) {
    const dx = x1 - x0
    const dz = z1 - z0
    const largo = Math.hypot(dx, dz)
    return this.caja(largo, alto, ancho, (x0 + x1) / 2, y, (z0 + z1) / 2, color, {
      ...o, rot: [0, -Math.atan2(dz, dx) / RAD + (o.rot?.[1] || 0), 0]
    })
  }

  // Parche oscuro bajo el modelo: oclusión de contacto «de mentira» sin coste extra
  sombra(rx, rz) {
    const g = new CircleGeometry(1, 14).rotateX(-Math.PI / 2).scale(rx, 1, rz)
    return this._anadir(g, [0, 0.03, 0], null, PALETA.suelo, false)
  }

  resultado() {
    const unir = (lista) => {
      if (!lista.length) return null
      const g = mergeGeometries(lista)
      lista.forEach((x) => x.dispose())
      return g
    }
    return { cuerpo: unir(this.cuerpo), luz: unir(this.luz) }
  }
}

// Generador pseudoaleatorio determinista (mulberry32): los hitos salen igual en cada carga
export function aleatorio(semilla) {
  let a = (Math.floor(semilla * 1000) ^ 0x9e3779b9) >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
