import { memo, useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Color } from 'three'
import { CAJA, COLOR, OPACIDAD, TIEMPO, tipoZona } from './constantes.js'
import { construirZona, grosorLosa } from './geometria.js'

const EPS = 0.003

// Opacidades objetivo (suelo, muros, aristas) según el estado de la planta
function objetivoOpacidad(estado, resaltada) {
  return {
    suelo: resaltada ? Math.max(OPACIDAD.suelo[estado], 0.9) : OPACIDAD.suelo[estado],
    volumen: resaltada ? Math.max(OPACIDAD.volumen[estado], 0.5) : OPACIDAD.volumen[estado],
    arista: resaltada ? 1 : OPACIDAD.arista[estado]
  }
}

const hex = (c) => `#${c.getHexString()}`
const C = new Color()
const clarear = (base, k) => hex(C.set(base).lerp(new Color('#ffffff'), k))
const terreno = (base) => hex(C.set(base).lerp(new Color(COLOR.terreno), 0.55))

// Bloque de una zona con volumen: losa de suelo + muros finos (según `zona.tipo`) + aristas.
// Las opacidades se interpolan en useFrame (sin re-render) y solo se pide un
// fotograma más mientras algo se está moviendo (frameloop="demand").
function Zona({ zona, nivelY, color, estado, resaltada, destello, reducido, puertas, sombras }) {
  const invalidate = useThree((s) => s.invalidate)
  const tipo = tipoZona(zona)
  const objetivo = objetivoOpacidad(estado, resaltada)
  const meta = useRef(objetivo)      // hacia dónde va
  const inicial = useRef(objetivo).current // valor de las props: constante, para que React no pise la interpolación
  const actual = useRef({ ...objetivo }) // dónde está ahora
  const flash = useRef(0)
  const matSuelo = useRef(null)
  const matMuro = useRef(null)
  const matArista = useRef(null)
  const mallaMuros = useRef(null)

  const { muros, aristas } = useMemo(() => construirZona(zona, puertas), [zona, puertas])
  useEffect(() => () => { muros?.dispose(); aristas.dispose() }, [muros, aristas])

  // El objetivo cambia con el filtro de planta o con la selección
  useEffect(() => {
    meta.current = objetivo
    invalidate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [objetivo.suelo, objetivo.volumen, objetivo.arista, invalidate])

  // Destello de las aristas al enfocar un POI de esta zona (una sola vez, 600 ms)
  useEffect(() => {
    if (resaltada && !reducido) flash.current = 1
    invalidate()
  }, [resaltada, destello, reducido, invalidate])

  useFrame((state, dt) => {
    const a = actual.current
    const m = meta.current
    const k = 1 - Math.exp(-dt / (TIEMPO.capaPlanta / 3))
    let moviendo = false
    for (const clave of ['suelo', 'volumen', 'arista']) {
      const d = m[clave] - a[clave]
      if (reducido || Math.abs(d) < EPS) a[clave] = m[clave]
      else { a[clave] += d * k; moviendo = true }
    }
    if (matSuelo.current) {
      matSuelo.current.opacity = a.suelo
      matSuelo.current.depthWrite = a.suelo > 0.5
    }
    if (matMuro.current) {
      matMuro.current.opacity = a.volumen
      matMuro.current.depthWrite = a.volumen > 0.5
      matMuro.current.emissiveIntensity = 0.3 + 0.9 * flash.current
    }
    // una planta apagada no proyecta sombra
    if (mallaMuros.current) mallaMuros.current.castShadow = sombras && a.volumen > 0.5
    if (matArista.current) matArista.current.opacity = a.arista * (tipo === 'exterior' ? 0.55 : 1)
    if (flash.current > 0) {
      flash.current = Math.max(0, flash.current - dt / TIEMPO.resalte)
      moviendo = true
    }
    if (moviendo) state.invalidate()
  })

  const [ancho, fondo] = zona.tam
  const g = grosorLosa(tipo)
  const colorSuelo = resaltada ? COLOR.zonaResaltada : tipo === 'exterior' ? terreno(color) : color
  const colorMuro = clarear(color, 0.14) // el resalte va en suelo y aristas: muros violetas tapaban la sala
  const colorArista = resaltada ? COLOR.zonaResaltadaArista : estado === 'activa' ? COLOR.aristaActiva : COLOR.arista
  const emisivo = resaltada ? COLOR.zonaResaltadaEmisivo : '#000000'

  return (
    <group position={[zona.pos[0], nivelY, zona.pos[1]]}>
      <mesh geometry={CAJA} scale={[ancho, g, fondo]} position-y={-g / 2} receiveShadow={sombras}>
        <meshStandardMaterial
          ref={matSuelo} color={colorSuelo} roughness={1} metalness={0}
          transparent opacity={inicial.suelo} depthWrite={inicial.suelo > 0.5}
          emissive={emisivo} emissiveIntensity={0.18}
          polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1}
        />
      </mesh>
      {muros && (
        <mesh ref={mallaMuros} geometry={muros} castShadow={sombras}>
          <meshStandardMaterial
            ref={matMuro} color={colorMuro} roughness={1} metalness={0}
            transparent opacity={inicial.volumen} depthWrite={inicial.volumen > 0.5}
            emissive={emisivo} emissiveIntensity={0.3}
            polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1}
          />
        </mesh>
      )}
      <lineSegments geometry={aristas}>
        <lineBasicMaterial ref={matArista} color={colorArista} transparent opacity={inicial.arista * (tipo === 'exterior' ? 0.55 : 1)} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

export default memo(Zona)
