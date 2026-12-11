import { useEffect, useMemo } from 'react'
import { BufferGeometry, CircleGeometry, Color, ExtrudeGeometry, Float32BufferAttribute, PlaneGeometry, Shape } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Base de la maqueta propia de cada mapa (mapa.terreno): una losa con cantos redondeados ajustada
// a la huella del mapa, con manchas de terreno o calles según el tema. Sustituye al suelo infinito con rejilla.
const TEMAS = {
  bosque: { base: '#1b2318', canto: '#10140e', borde: '#3d4d35', manchas: ['#232d1e', '#28301f', '#1e281a', '#2c2a1e'] },
  jungla: { base: '#122219', canto: '#0a130e', borde: '#2e5841', manchas: ['#183224', '#1c3a29', '#14291d', '#20301f'] },
  yermo: { base: '#231e18', canto: '#14110d', borde: '#4d4232', manchas: ['#2c251c', '#322a1f', '#27211a', '#2a2a26'] },
  urbano: { base: '#17191e', canto: '#0d0e11', borde: '#3b404c', calle: '#22252c', linea: '#6b664c' },
  neutro: { base: '#0f1117', canto: '#090a0e', borde: '#2a2f3d', manchas: [] }
}

const GROSOR = 1.4

// Generador pseudoaleatorio con semilla: el terreno de un mapa sale igual en cada carga
function aleatorio(semilla) {
  let h = 1779033703
  for (const ch of semilla) h = Math.imul(h ^ ch.charCodeAt(0), 3432918353)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

function pintar(geo, hex) {
  const c = new Color(hex)
  const n = geo.attributes.position.count
  const col = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3)
  geo.setAttribute('color', new Float32BufferAttribute(col, 3))
  return geo
}

// Rectángulo redondeado en el plano (x, -z) para extruirlo hacia arriba
function contorno(x0, x1, z0, z1, r) {
  const s = new Shape()
  s.moveTo(x0 + r, -z0)
  s.lineTo(x1 - r, -z0)
  s.quadraticCurveTo(x1, -z0, x1, -z0 - r)
  s.lineTo(x1, -z1 + r)
  s.quadraticCurveTo(x1, -z1, x1 - r, -z1)
  s.lineTo(x0 + r, -z1)
  s.quadraticCurveTo(x0, -z1, x0, -z1 + r)
  s.lineTo(x0, -z0 - r)
  s.quadraticCurveTo(x0, -z0, x0 + r, -z0)
  return s
}

function construir(mapa, limites) {
  const tema = TEMAS[mapa.terreno] || TEMAS.neutro
  const rnd = aleatorio(mapa.id)
  const pad = Math.max(5, limites.tam * 0.08)
  const x0 = limites.min[0] - pad, x1 = limites.max[0] + pad
  const z0 = limites.min[2] - pad, z1 = limites.max[2] + pad
  const ancho = x1 - x0, fondo = z1 - z0
  const y = limites.min[1] - 0.06 // cara superior de la base, justo bajo la planta más baja
  const forma = contorno(x0, x1, z0, z1, pad * 0.7)

  const losa = new ExtrudeGeometry(forma, { depth: GROSOR, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.35, bevelSegments: 2, curveSegments: 6 })
  losa.rotateX(-Math.PI / 2)
  losa.translate(0, y - GROSOR, 0)

  const borde = new BufferGeometry().setFromPoints(forma.getPoints(6).map((p) => ({ x: p.x, y: y + 0.03, z: -p.y })))

  // Detalle de superficie: manchas irregulares (naturaleza) o calles con líneas (ciudad)
  const piezas = []
  if (mapa.terreno === 'urbano') {
    const paso = 16
    for (let x = x0 + paso / 2; x < x1 - 2; x += paso) piezas.push(pintar(new PlaneGeometry(3.4, fondo - pad).rotateX(-Math.PI / 2).translate(x, y + 0.012, (z0 + z1) / 2), tema.calle))
    for (let z = z0 + paso / 2; z < z1 - 2; z += paso) piezas.push(pintar(new PlaneGeometry(ancho - pad, 3.4).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, y + 0.014, z), tema.calle))
    // líneas discontinuas en el eje de las calles
    for (let x = x0 + paso / 2; x < x1 - 2; x += paso) {
      for (let z = z0 + pad; z < z1 - pad; z += 3) piezas.push(pintar(new PlaneGeometry(0.15, 1.4).rotateX(-Math.PI / 2).translate(x, y + 0.02, z), tema.linea))
    }
  } else if (tema.manchas.length) {
    const n = Math.round((ancho * fondo) / 45)
    for (let i = 0; i < n; i++) {
      const r = 1.2 + rnd() * 4.5
      const g = new CircleGeometry(r, 7).rotateX(-Math.PI / 2)
      g.scale(0.6 + rnd() * 0.8, 1, 0.6 + rnd() * 0.8)
      g.rotateY(rnd() * Math.PI)
      g.translate(x0 + pad * 0.6 + rnd() * (ancho - pad * 1.2), y + 0.01 + i * 0.0004, z0 + pad * 0.6 + rnd() * (fondo - pad * 1.2))
      piezas.push(pintar(g, tema.manchas[Math.floor(rnd() * tema.manchas.length)]))
    }
  }
  const detalle = piezas.length ? mergeGeometries(piezas) : null
  piezas.forEach((g) => g.dispose())

  return { tema, losa, borde, detalle }
}

export default function Terreno({ mapa, limites, sombras }) {
  const t = useMemo(() => construir(mapa, limites), [mapa, limites])

  useEffect(() => () => {
    t.losa.dispose()
    t.borde.dispose()
    t.detalle?.dispose()
  }, [t])

  return (
    <group>
      <mesh geometry={t.losa} receiveShadow={sombras}>
        <meshStandardMaterial attach="material-0" color={t.tema.base} roughness={1} metalness={0} />
        <meshStandardMaterial attach="material-1" color={t.tema.canto} roughness={1} metalness={0} />
      </mesh>
      {t.detalle ? (
        <mesh geometry={t.detalle} receiveShadow={sombras}>
          <meshStandardMaterial vertexColors roughness={1} metalness={0} polygonOffset polygonOffsetFactor={-1} />
        </mesh>
      ) : null}
      <lineLoop geometry={t.borde}>
        <lineBasicMaterial color={t.tema.borde} transparent opacity={0.8} />
      </lineLoop>
    </group>
  )
}
