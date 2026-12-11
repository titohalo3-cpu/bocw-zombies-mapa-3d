// Hitos del mapa (mapa.detalles): referencias de escenario low-poly originales.
// Todos los hitos de una planta se funden en dos mallas (cuerpo y luz) que siguen el
// estado de la planta (activa / tenue). La escalera es aparte porque se estira en la vista «todas».
import { useContext, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CtxPlanta } from './contexto.js'
import { Constructor, PALETA as P, aleatorio } from './construir.js'

const RAD = Math.PI / 180
const VERDE = '#1f3a33'
const TRONCO = '#3a2c22'
const PIEDRA = '#4a4f60'
const PIEDRA_OSC = '#363a49'
const ETER = '#b26bff'

// Cada función dibuja un hito en coordenadas locales (centro en el origen, suelo en y = 0).
// `w`/`f` = tam (ancho/fondo), `h` = alto, `r` = generador aleatorio determinista.
const HITOS = {
  // Fuselaje partido con alas, cola y ventanillas
  avion(c, { w, f }) {
    const s = Math.max(w ?? 14, f ?? 14) / 14
    c.origen(c.ox, 0, c.oz, c.giro, s)
    c.cil(1.1, 1.1, 5.2, 0, 1.4, -3.3, P.aceroClaro, { eje: 'z', seg: 10, rot: [0, 0, 0] })
    c.cil(0.2, 1.1, 1.6, 0, 1.4, -6.7, P.aceroClaro, { eje: 'z', seg: 10 })
    c.cil(1.1, 1.1, 3.4, 0.6, 1.1, 3.4, P.aceroClaro, { eje: 'z', seg: 10, rot: [4, 10, 8] })
    c.toro(1.1, 0.12, 0, 1.4, -0.7, P.negro, { seg: 10 })
    c.toro(1.1, 0.1, 0.1, 1.2, 1.7, P.negro, { seg: 10, rot: [4, 10, 8] })
    c.caja(7, 0.14, 1.9, 0, 1.0, -3.0, P.acero)
    c.caja(3.2, 0.14, 1.5, 4.3, 0.55, 1.5, P.acero, { rot: [0, -25, -12] })
    c.caja(0.14, 1.9, 1.4, 0.7, 1.6, 4.9, P.acero, { rot: [0, 10, 8] })
    c.caja(3.0, 0.12, 1.0, 2.1, 1.2, 4.9, P.acero, { rot: [0, 10, 8] })
    for (let i = 0; i < 6; i++) for (const x of [-1.12, 1.12]) c.caja(0.06, 0.28, 0.2, x, 1.7, -1.3 - i * 0.6, P.negro)
    c.caja(0.8, 0.2, 1.4, -1.5, 0.1, 1.5, PIEDRA_OSC, { rot: [0, 30, 0] })
  },

  // Anillo grande con detectores y una línea luminosa
  acelerador(c, { w, f }) {
    const R = Math.min(w ?? 18, f ?? 18) * 0.45
    c.toro(R, 0.7, 0, 0.9, 0, P.aceroClaro, { eje: 'y', seg: 36, segTubo: 7 })
    c.toro(R, 0.16, 0, 1.6, 0, 1, { eje: 'y', seg: 36, luz: ETER })
    for (let i = 0; i < 4; i++) {
      const a = i * 90 * RAD
      c.caja(2.6, 2.2, 2.6, Math.cos(a) * R, 0, Math.sin(a) * R, P.aceroOsc, { rot: [0, -i * 90, 0] })
      c.caja(1.2, 0.2, 1.2, Math.cos(a) * R, 2.2, Math.sin(a) * R, 1, { luz: ETER })
    }
    c.cil(1.3, 1.5, 0.6, 0, 0, 0, P.aceroOsc, { seg: 12 })
  },

  // Muros rotos de alturas irregulares y escombro alrededor
  ruinas(c, { w, f, r }) {
    const ancho = w ?? 10
    const fondo = f ?? 10
    for (const [x0, z0, x1, z1] of [
      [-ancho / 2, -fondo / 2, ancho / 2, -fondo / 2], [ancho / 2, -fondo / 2, ancho / 2, fondo / 2],
      [ancho / 2, fondo / 2, -ancho / 2, fondo / 2], [-ancho / 2, fondo / 2, -ancho / 2, -fondo / 2]
    ]) {
      const largo = Math.hypot(x1 - x0, z1 - z0)
      const n = Math.max(2, Math.round(largo / 2.2))
      for (let i = 0; i < n; i++) {
        if (r() < 0.22) continue // hueco
        const t0 = i / n, t1 = (i + 0.9) / n
        c.tira(x0 + (x1 - x0) * t0, z0 + (z1 - z0) * t0, x0 + (x1 - x0) * t1, z0 + (z1 - z0) * t1,
          0.5, 0.7 + r() * 2.3, 0, r() < 0.5 ? PIEDRA : PIEDRA_OSC)
      }
    }
    for (let i = 0; i < 10; i++) {
      c.caja(0.3 + r() * 0.5, 0.2 + r() * 0.4, 0.3 + r() * 0.5, (r() - 0.5) * ancho, 0, (r() - 0.5) * fondo, PIEDRA_OSC, { rot: [0, r() * 180, 0] })
    }
  },

  // Disco de agua oscuro y brillante con borde
  estanque(c, { w, f }) {
    const rx = (w ?? 10) / 2
    const rz = (f ?? w ?? 10) / 2
    c.cil(1, 1, 0.12, 0, 0, 0, PIEDRA_OSC, { seg: 28, esc: [rx, 1, rz] })
    c.cil(0.9, 0.9, 0.04, 0, 0.1, 0, '#0d2a3a', { seg: 28, esc: [rx, 1, rz], luz: true })
    c.cil(0.55, 0.55, 0.04, 0, 0.12, 0, '#1b5a78', { seg: 24, esc: [rx, 1, rz], luz: true })
  },

  // Media esfera de rejilla (anillos y meridianos) con aro en la base
  cupula(c, { w, h }) {
    const R = (w ?? 10) / 2
    const alto = h ?? R
    const ptos = (phi, th) => [Math.cos(th) * Math.cos(phi) * R, Math.sin(th) * alto, Math.cos(th) * Math.sin(phi) * R]
    for (let m = 0; m < 8; m++) {
      const phi = (m / 8) * Math.PI * 2
      for (let k = 0; k < 5; k++) {
        c.segmento(ptos(phi, (k / 5) * (Math.PI / 2)), ptos(phi, ((k + 1) / 5) * (Math.PI / 2)), 0.14, 0.14, P.borde)
      }
    }
    for (const th of [0.35, 0.8, 1.2]) {
      c.toro(Math.cos(th) * R, 0.07, 0, Math.sin(th) * alto, 0, P.borde, { eje: 'y', seg: 18, segTubo: 4 })
    }
    c.toro(R, 0.25, 0, 0.2, 0, P.aceroClaro, { eje: 'y', seg: 20 })
    c.esfera(0.5, 0, alto, 0, 1, { luz: ETER })
  },

  // Disco con una H dibujada con cajas
  helipuerto(c, { w }) {
    const R = (w ?? 7) / 2
    c.cil(R, R, 0.15, 0, 0, 0, P.aceroOsc, { seg: 20 })
    c.toro(R * 0.92, 0.06, 0, 0.17, 0, 1, { eje: 'y', seg: 28, segTubo: 3, luz: P.aviso })
    const k = R / 3.5
    c.caja(0.5 * k, 0.04, 3 * k, -0.9 * k, 0.15, 0, P.aviso)
    c.caja(0.5 * k, 0.04, 3 * k, 0.9 * k, 0.15, 0, P.aviso)
    c.caja(1.9 * k, 0.04, 0.5 * k, 0, 0.15, 0, P.aviso)
  },

  // Torre de vigilancia: cuatro patas inclinadas, plataforma, cabina y antena
  torre(c, { w, h }) {
    const alto = h ?? 9
    const a = (w ?? 3) / 2
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      c.segmento([sx * a * 1.5, 0, sz * a * 1.5], [sx * a, alto, sz * a], 0.28, 0.28, P.acero)
    }
    for (const y of [alto * 0.35, alto * 0.7]) {
      const k = 1.5 - (y / alto) * 0.5
      c.segmento([-a * k, y, -a * k], [a * k, y, -a * k], 0.12, 0.12, P.aceroClaro)
      c.segmento([a * k, y, -a * k], [a * k, y, a * k], 0.12, 0.12, P.aceroClaro)
      c.segmento([a * k, y, a * k], [-a * k, y, a * k], 0.12, 0.12, P.aceroClaro)
      c.segmento([-a * k, y, a * k], [-a * k, y, -a * k], 0.12, 0.12, P.aceroClaro)
    }
    c.caja(a * 2.8, 0.25, a * 2.8, 0, alto, 0, P.aceroOsc)
    c.caja(a * 1.8, 1.3, a * 1.8, 0, alto + 0.25, 0, P.acero)
    c.caja(a * 2.4, 0.2, a * 2.4, 0, alto + 1.55, 0, P.aceroOsc)
    c.caja(a * 1.5, 0.35, 0.05, 0, alto + 0.75, a * 0.92, 1, { luz: P.aviso })
    c.cil(0.04, 0.04, 1.6, 0, alto + 1.75, 0, P.borde)
    c.esfera(0.12, 0, alto + 3.4, 0, 1, { luz: '#ff5a6a' })
  },

  // Segmento de muro con remate
  muro(c, { w, f, h }) {
    const alto = h ?? 3
    c.caja(w ?? 6, alto, f ?? 0.6, 0, 0, 0, PIEDRA_OSC)
    c.caja((w ?? 6) + 0.1, 0.2, (f ?? 0.6) + 0.15, 0, alto, 0, PIEDRA)
  },

  // Pino: tronco y dos conos. Con `tam` se convierte en un bosquecillo
  arbol(c, { w, f, h, r }) {
    const n = w || f ? Math.min(14, Math.max(2, Math.round(((w ?? 4) * (f ?? 4)) / 10))) : 1
    for (let i = 0; i < n; i++) {
      const x = n === 1 ? 0 : (r() - 0.5) * (w ?? 4)
      const z = n === 1 ? 0 : (r() - 0.5) * (f ?? 4)
      const k = (h ?? 4) / 4 * (0.8 + r() * 0.5)
      c.cil(0.16 * k, 0.22 * k, 1.3 * k, x, 0, z, TRONCO, { seg: 6 })
      c.cil(0, 1.2 * k, 2.2 * k, x, 0.9 * k, z, VERDE, { seg: 7 })
      c.cil(0, 0.85 * k, 1.8 * k, x, 2.2 * k, z, VERDE, { seg: 7 })
    }
  },

  // Furgoneta abandonada
  vehiculo(c, { w, f }) {
    const s = Math.max(w ?? 4.4, f ?? 1.9) / 4.4
    c.origen(c.ox, 0, c.oz, c.giro, s)
    c.caja(4.2, 0.9, 1.9, 0, 0.45, 0, P.acero)
    c.caja(2.0, 0.8, 1.7, -0.5, 1.35, 0, P.aceroClaro)
    c.caja(1.8, 0.45, 1.72, -0.5, 1.5, 0, P.negro)
    for (const x of [-1.4, 1.35]) for (const z of [-0.95, 0.95]) c.cil(0.45, 0.45, 0.3, x, 0.45, z, P.negro, { eje: 'z', seg: 8 })
    c.caja(0.05, 0.2, 0.4, 2.1, 0.8, 0.55, 0.8, { luz: P.aviso })
    c.caja(0.05, 0.2, 0.4, 2.1, 0.8, -0.55, 0.8, { luz: P.aviso })
  },

  // Contenedor con costillas
  contenedor(c, { w, f, h }) {
    const largo = w ?? 6
    const ancho = f ?? 2.4
    const alto = h ?? 2.4
    c.caja(largo, alto, ancho, 0, 0.1, 0, '#6b3f35')
    const n = Math.floor(largo / 0.6)
    for (let i = 0; i < n; i++) {
      const x = -largo / 2 + 0.35 + i * 0.6
      c.caja(0.12, alto - 0.2, ancho + 0.08, x, 0.2, 0, '#52302a')
    }
    c.caja(largo + 0.1, 0.12, ancho + 0.1, 0, alto + 0.1, 0, P.aceroOsc)
  },

  // Puente: tablero elevado, barandillas y pilares
  puente(c, { w, f, h }) {
    const largo = w ?? 10
    const ancho = f ?? 3
    const alto = h ?? 2.5
    c.caja(largo, 0.35, ancho, 0, alto - 0.35, 0, P.aceroClaro)
    for (const s of [-1, 1]) {
      c.caja(largo, 0.12, 0.12, 0, alto + 0.85, s * (ancho / 2 - 0.06), P.borde)
      c.caja(largo, 0.08, 0.1, 0, alto + 0.4, s * (ancho / 2 - 0.05), P.borde)
      for (let i = 0; i <= 4; i++) c.caja(0.1, 0.9, 0.1, -largo / 2 + 0.2 + (i * (largo - 0.4)) / 4, alto, s * (ancho / 2 - 0.06), P.borde)
    }
    for (const x of [-largo / 2 + 0.6, largo / 2 - 0.6]) for (const s of [-1, 1]) c.caja(0.5, alto - 0.35, 0.5, x, 0, s * (ancho / 2 - 0.3), P.acero)
  },

  // Fisura irregular del Éter: tiras luminosas en zigzag con un parche oscuro debajo
  grieta(c, { w, r }) {
    const largo = w ?? 8
    let x = -largo / 2
    let z = 0
    const n = Math.max(5, Math.round(largo / 1.1))
    for (let i = 0; i < n; i++) {
      const nx = x + largo / n
      const nz = (r() - 0.5) * 2.2
      c.tira(x, z, nx, nz, 0.25 + r() * 0.35, 0.05, 0.04, 1, { luz: ETER })
      if (r() < 0.45) c.tira(nx, nz, nx + (r() - 0.5) * 1.6, nz + (r() - 0.5) * 2.4, 0.14, 0.05, 0.04, 0.7, { luz: ETER })
      x = nx
      z = nz
    }
    c.cil(largo * 0.55, largo * 0.55, 0.03, 0, 0.01, 0, '#120b1c', { seg: 12, esc: [1, 1, 0.22] })
  },

  // Tren: locomotora y vagones sobre carriles
  tren(c, { w, f }) {
    const largo = w ?? 20
    const ancho = Math.min(f ?? 2.8, 3.2)
    const n = Math.max(2, Math.round(largo / 7))
    const lv = largo / n - 0.4
    for (let i = 0; i < n; i++) {
      const x = -largo / 2 + (i + 0.5) * (largo / n)
      const loco = i === 0
      c.caja(lv, loco ? 2.9 : 2.5, ancho, x, 0.5, 0, loco ? P.aceroOsc : i % 2 ? '#5b3d26' : P.acero)
      c.caja(lv * 0.9, 0.12, ancho + 0.1, x, 3.0 + (loco ? 0.4 : 0), 0, P.aceroOsc)
      for (const z of [-ancho / 2 - 0.01, ancho / 2 + 0.01]) for (let k = 0; k < 3; k++) {
        c.caja(0.7, 0.6, 0.04, x - lv / 3 + (k * lv) / 3, 1.7, z, P.negro)
      }
      for (const dx of [-lv / 3, lv / 3]) c.cil(0.4, 0.4, ancho + 0.2, x + dx, 0.4, 0, P.negro, { eje: 'z', seg: 8 })
    }
    for (const z of [-ancho / 3, ancho / 3]) c.caja(largo + 2, 0.08, 0.12, 0, 0, z, P.borde)
  },

  // Fila de columnas, alguna rota
  columnas(c, { w, h, r }) {
    const largo = w ?? 12
    const alto = h ?? 4
    const n = Math.max(2, Math.floor(largo / 3) + 1)
    for (let i = 0; i < n; i++) {
      const x = -largo / 2 + (i * largo) / (n - 1)
      const roto = r() < 0.25
      const a = roto ? alto * (0.35 + r() * 0.3) : alto
      c.caja(1, 0.3, 1, x, 0, 0, PIEDRA_OSC)
      c.cil(0.34, 0.4, a, x, 0.3, 0, PIEDRA, { seg: 8 })
      if (!roto) c.caja(1, 0.3, 1, x, alto + 0.3, 0, PIEDRA_OSC)
      else c.caja(0.4, 0.25, 0.3, x + 0.8, 0, 0.5, PIEDRA_OSC, { rot: [0, r() * 90, 0] })
    }
  },

  // Barricada de tablones con aspas
  barricada(c, { w, h }) {
    const largo = w ?? 3
    const alto = h ?? 1.4
    for (const x of [-largo / 2, largo / 2]) c.caja(0.2, alto + 0.3, 0.2, x, 0, 0, P.madera)
    for (let i = 0; i < 3; i++) c.caja(largo, 0.22, 0.12, 0, 0.2 + i * (alto / 3), i % 2 ? 0.05 : -0.05, i % 2 ? P.maderaClara : P.madera)
    c.segmento([-largo / 2, 0.1, 0.12], [largo / 2, alto, 0.12], 0.16, 0.08, P.maderaClara)
    c.segmento([largo / 2, 0.1, 0.12], [-largo / 2, alto, 0.12], 0.16, 0.08, P.madera)
  },

  // Montón de escombros
  escombros(c, { w, f, r }) {
    const ancho = w ?? 3
    const fondo = f ?? 3
    const n = Math.min(18, Math.max(6, Math.round((ancho * fondo) / 1.2)))
    for (let i = 0; i < n; i++) {
      const d = Math.sqrt(r())
      const x = Math.cos(r() * 6.28) * d * ancho * 0.5
      const z = Math.sin(r() * 6.28) * d * fondo * 0.5
      const s = 0.25 + r() * 0.5 * (1.2 - d)
      c.caja(s, s * (0.6 + r() * 0.6), s * (0.7 + r() * 0.6), x, 0, z, r() < 0.5 ? PIEDRA : PIEDRA_OSC, { rot: [r() * 25, r() * 180, r() * 25] })
    }
  }
}

// Construye las mallas de todos los hitos de una planta (menos las escaleras)
function construirDetalles(detalles) {
  const c = new Constructor()
  detalles.forEach((d, i) => {
    const fn = HITOS[d.tipo]
    if (!fn) return // tipo desconocido (o escalera, que va aparte): se ignora sin error
    const [x, z] = d.pos
    c.ox = x
    c.oz = z
    c.giro = d.rot || 0
    c.origen(x, 0, z, c.giro, 1)
    fn(c, {
      w: d.tam?.[0], f: d.tam?.[1], h: d.alto,
      r: aleatorio(x * 7.3 + z * 3.1 + i)
    })
  })
  return c.resultado()
}

// Escalera escalonada que sube de `nivel` a `hasta`. Parte de y = 0 de su planta y llega a `subida`;
// en la vista «todas» las plantas se separan, así que se estira en y con la distancia real entre ambas.
function geometriaEscalera(d, subida) {
  const c = new Constructor()
  const ancho = d.tam?.[0] ?? 2.4
  const largo = d.tam?.[1] ?? Math.max(4, Math.abs(subida) * 1.7)
  const n = Math.max(3, Math.round(Math.abs(subida) / 0.4))
  c.origen(0, 0, 0, 0, 1)
  for (let i = 0; i < n; i++) {
    const top = (subida * (i + 1)) / n
    const z = -largo / 2 + ((i + 0.5) * largo) / n
    const alto = Math.abs(top)
    c.caja(ancho, alto, largo / n + 0.02, 0, top < 0 ? top : 0, z, i % 2 ? P.aceroClaro : P.acero)
  }
  for (const s of [-1, 1]) c.segmento([s * (ancho / 2 + 0.05), 0, -largo / 2], [s * (ancho / 2 + 0.05), subida + 1, largo / 2], 0.08, 0.08, P.borde)
  const g = c.resultado()
  g.luz?.dispose()
  return g.cuerpo
}

function Escalera({ d, subida, nivelId, hastaId, registro }) {
  const ctx = useContext(CtxPlanta)
  const geo = useMemo(() => geometriaEscalera(d, subida), [d, subida])
  useEffect(() => () => geo?.dispose(), [geo])
  const malla = useRef(null)

  useFrame(() => {
    const m = malla.current
    if (!m || !registro || Math.abs(subida) < 0.01) return
    const extra = (registro.niveles[hastaId] ?? 0) - (registro.niveles[nivelId] ?? 0)
    m.scale.y = (subida + extra) / subida
  })

  return (
    <mesh
      ref={malla} geometry={geo} material={ctx.cuerpo} castShadow={ctx.sombras} receiveShadow={ctx.sombras}
      position={[d.pos[0], 0, d.pos[1]]} rotation-y={((d.rot || 0) * Math.PI) / 180}
    />
  )
}

// Hitos de una planta. Debe ir dentro del grupo de objetos de <Planta> (con el contexto de la planta).
export default function DetallesPlanta({ detalles, datos, nivelId, registro }) {
  const ctx = useContext(CtxPlanta)
  const { cuerpo, luz } = useMemo(() => construirDetalles(detalles), [detalles])
  useEffect(() => () => { cuerpo?.dispose(); luz?.dispose() }, [cuerpo, luz])

  const escaleras = useMemo(() => {
    const y0 = datos.nivelPorId[nivelId]?.y ?? 0
    return detalles
      .filter((d) => d.tipo === 'escalera' && datos.nivelPorId[d.hasta] && d.hasta !== nivelId)
      .map((d) => ({ d, subida: datos.nivelPorId[d.hasta].y - y0, hasta: d.hasta }))
  }, [detalles, datos, nivelId])

  return (
    <>
      {cuerpo && <mesh geometry={cuerpo} material={ctx.cuerpo} castShadow={ctx.sombras} receiveShadow={ctx.sombras} />}
      {luz && <mesh geometry={luz} material={ctx.luz} />}
      {escaleras.map(({ d, subida, hasta }, i) => (
        <Escalera key={i} d={d} subida={subida} nivelId={nivelId} hastaId={hasta} registro={registro} />
      ))}
    </>
  )
}
