import { useCallback, useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { CameraControls } from '@react-three/drei'
import { Box3, MathUtils, Vector3 } from 'three'
import { useAtlas } from '../../store/useAtlas.js'
import { calcularEncuadre, desplazamientoNivel, limitesNivel } from './constantes.js'
import { movimientoReducido } from './useMovimientoReducido.js'

const SUAVIDAD_BASE = 0.2   // s: arrastre y zoom
const SUAVIDAD_VUELO = 0.3  // s: ≈ 0,9 s hasta asentarse (vuelo a un POI y reencuadre)
const V_POS = new Vector3()
const V_OBJ = new Vector3()
const V_DIR = new Vector3()
const EJE_Y = new Vector3(0, 1, 0)

// Cámara libre (rotar, zoom, panear; táctil incluido) con límites, encuadre inicial,
// reencuadre bajo demanda y vuelo suave hacia el POI seleccionado.
export default function Camara({ datos, orden, onZoom }) {
  const ref = useRef(null)
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const umbral = useRef(Infinity)
  const poiId = useAtlas((s) => s.poiId)
  const nivel = useAtlas((s) => s.nivel)
  const enfoque = useAtlas((s) => s.enfoque)
  const mapaListo = useRef(null)
  const nivelPrevio = useRef(nivel)

  const restaurarSuavidad = useCallback(() => {
    if (ref.current) ref.current.smoothTime = SUAVIDAD_BASE
  }, [])

  const alActualizar = useCallback(() => {
    const c = ref.current
    if (c) onZoom(c.distance / umbral.current < 0.7 ? 0 : c.distance / umbral.current < 1.25 ? 1 : 2)
  }, [onZoom])

  const irA = useCallback((pos, objetivo, transicion) => {
    const c = ref.current
    if (!c) return
    c.smoothTime = transicion ? SUAVIDAD_VUELO : SUAVIDAD_BASE
    c.setLookAt(pos[0], pos[1], pos[2], objetivo[0], objetivo[1], objetivo[2], transicion)
  }, [])

  // Cambio de mapa: límites, distancias y encuadre inicial (sin transición)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const { limites: L } = datos
    const aspecto = size.width / Math.max(size.height, 1)
    const persp = calcularEncuadre(L, camera.fov, aspecto, 'perspectiva')
    const cenit = calcularEncuadre(L, camera.fov, aspecto, 'cenital')
    const lejos = Math.max(persp.dist, cenit.dist)
    c.minDistance = Math.max(2, L.tam * 0.1)
    c.maxDistance = lejos * 1.6
    umbral.current = lejos // referencia para el nivel de zoom de las etiquetas
    const m = L.tam * 0.25
    c.setBoundary(
      new Box3(
        new Vector3(L.min[0] - m, L.min[1] - 3, L.min[2] - m),
        new Vector3(L.max[0] + m, L.max[1] + 1, L.max[2] + m)
      )
    )
    camera.far = Math.max(200, lejos * 6)
    camera.updateProjectionMatrix()
    irA(persp.pos, persp.objetivo, false)
    mapaListo.current = datos
    // el tamaño del lienzo se lee una vez al cambiar de mapa
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [datos])

  // Botones «Reencuadrar» y «Cenital / Perspectiva»
  useEffect(() => {
    if (orden.n === 0 || mapaListo.current !== datos) return
    const aspecto = size.width / Math.max(size.height, 1)
    const L = nivel === 'todos' ? datos.limites : limitesNivel(datos, nivel)
    const e = calcularEncuadre(L, camera.fov, aspecto, orden.vista)
    irA(e.pos, e.objetivo, !movimientoReducido())
    // solo reacciona a una orden nueva
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orden])

  // Filtro de planta: encuadra la planta elegida (o el mapa entero con «todas»), salvo que haya un POI enfocado
  useEffect(() => {
    if (nivelPrevio.current === nivel) return
    nivelPrevio.current = nivel
    if (mapaListo.current !== datos || useAtlas.getState().poiId) return
    const aspecto = size.width / Math.max(size.height, 1)
    const L = nivel === 'todos' ? datos.limites : limitesNivel(datos, nivel)
    const e = calcularEncuadre(L, camera.fov, aspecto, 'perspectiva')
    irA(e.pos, e.objetivo, !movimientoReducido())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nivel])

  // Enfoque: al seleccionar un POI la cámara vuela hacia él conservando su orientación
  useEffect(() => {
    const c = ref.current
    if (!c || !poiId) return
    const poi = datos.mapa.pois.find((p) => p.id === poiId)
    if (!poi) return
    const desp = desplazamientoNivel(datos, poi.nivel, useAtlas.getState().nivel)
    V_OBJ.set(poi.pos[0], poi.pos[1] + desp, poi.pos[2]) // objetivo en la máquina, no en el pin
    c.getPosition(V_POS)
    c.getTarget(V_DIR)
    const actual = V_POS.distanceTo(V_DIR)
    V_POS.sub(V_DIR)
    V_POS.y = Math.max(V_POS.y, V_POS.length() * 0.4) // evita ver el mapa casi de canto
    V_POS.normalize()
    const dist = MathUtils.clamp(Math.min(actual, datos.limites.radio * 0.7), c.minDistance * 1.5, c.maxDistance)
    // En pantallas estrechas la ficha tapa la mitad inferior del visor: el objetivo se desplaza
    // hacia abajo en pantalla para que el pin quede en el tercio superior (≈ 30 % desde arriba).
    if (window.innerWidth < 1024) {
      const alto = dist * Math.tan((camera.fov * Math.PI) / 360) * 0.55 // altura en mundo de 0,55 del semialto de pantalla (pin al ~22 % desde arriba)
      V_DIR.copy(V_POS).negate()                       // dirección de la mirada
      V_DIR.cross(EJE_Y).normalize()                   // derecha de la cámara
      V_DIR.crossVectors(V_DIR, V_POS).normalize()     // = -«arriba» de la cámara (V_POS apunta del objetivo al ojo)
      V_OBJ.addScaledVector(V_DIR, alto)               // objetivo = pin + «abajo» → el pin sube en pantalla
    }
    V_POS.multiplyScalar(dist).add(V_OBJ)
    irA([V_POS.x, V_POS.y, V_POS.z], [V_OBJ.x, V_OBJ.y, V_OBJ.z], !movimientoReducido())
  }, [poiId, enfoque, datos, irA])

  return (
    <CameraControls
      ref={ref}
      makeDefault
      smoothTime={SUAVIDAD_BASE}
      draggingSmoothTime={0.08}
      minPolarAngle={0.005}
      maxPolarAngle={Math.PI / 2 - 0.06}
      dollyToCursor
      onRest={restaurarSuavidad}
      onControlStart={restaurarSuavidad}
      onUpdate={alActualizar}
    />
  )
}
