import { memo, useContext, useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Color, MeshBasicMaterial } from 'three'
import { useAtlas } from '../../../store/useAtlas.js'
import { ACENTO_POR_DEFECTO, geometriaModelo, tipoDeModelo } from './catalogo.js'
import { CtxPlanta, aplicarFundido } from './contexto.js'

const DURACION_LATIDO = 4   // s que late el Pack-a-Punch tras seleccionarlo (luego se queda fijo)
const PERIODO_LATIDO = 1.6  // s

// Latido suave de la luz del Pack-a-Punch. Solo corre unos segundos tras seleccionarlo
// (con frameloop="demand" no se mantiene un bucle permanente) y no existe con movimiento reducido.
function Latido({ material, activo, reducido }) {
  const t = useRef(DURACION_LATIDO)
  const base = useRef(null)
  if (!base.current) base.current = material.color.clone()
  const invalidate = useThree((s) => s.invalidate)

  useEffect(() => {
    if (activo && !reducido) { t.current = 0; invalidate() }
  }, [activo, reducido, invalidate])

  useFrame((state, dt) => {
    if (t.current >= DURACION_LATIDO) return
    t.current += dt
    const fin = t.current >= DURACION_LATIDO
    const f = fin ? 1 : 0.8 + 0.3 * Math.sin((t.current / PERIODO_LATIDO) * Math.PI * 2)
    material.color.copy(base.current).multiplyScalar(f)
    state.invalidate()
  })
  return null
}

// Máquina low-poly bajo un POI: dos mallas (cuerpo compartido por la planta y luz con el acento
// propio del POI), apoyada en el suelo de su planta y orientada con poi.rot. El pin flota encima.
function Modelo({ poi, capaColor, seleccionado, reducido }) {
  const ctx = useContext(CtxPlanta)
  const gl = useThree((s) => s.gl)
  const seleccionarPoi = useAtlas((s) => s.seleccionarPoi)
  const tipo = tipoDeModelo(poi)
  const geo = tipo ? geometriaModelo(tipo) : null
  const acento = poi.color || ACENTO_POR_DEFECTO[tipo] || capaColor

  const matLuz = useMemo(
    () => new MeshBasicMaterial({ vertexColors: true, color: new Color(acento), transparent: true, opacity: ctx.fade.current, depthWrite: ctx.fade.current > 0.5 }),
    [acento, ctx]
  )
  useEffect(() => {
    ctx.extra.add(matLuz)
    aplicarFundido(matLuz, ctx.fade.current)
    return () => { ctx.extra.delete(matLuz); matLuz.dispose() }
  }, [ctx, matLuz])
  // si el modelo desaparece con el cursor encima, se restaura el cursor
  useEffect(() => () => { gl.domElement.style.cursor = '' }, [gl])

  if (!geo?.cuerpo) return null

  const activa = () => ctx.fade.current > 0.5
  const alClic = (e) => {
    if (!activa()) return
    e.stopPropagation()
    seleccionarPoi(poi.id)
  }
  const alEntrar = (e) => {
    if (!activa()) return
    e.stopPropagation()
    gl.domElement.style.cursor = 'pointer'
  }
  const alSalir = () => { gl.domElement.style.cursor = '' }

  return (
    <group
      position={[poi.pos[0], 0, poi.pos[2]]}
      rotation-y={((poi.rot || 0) * Math.PI) / 180}
      onClick={alClic}
      onPointerOver={alEntrar}
      onPointerOut={alSalir}
    >
      <mesh geometry={geo.cuerpo} material={ctx.cuerpo} castShadow={ctx.sombras} receiveShadow={ctx.sombras} />
      {geo.luz && <mesh geometry={geo.luz} material={matLuz} />}
      {tipo === 'pap' && <Latido material={matLuz} activo={seleccionado} reducido={reducido} />}
    </group>
  )
}

export default memo(Modelo)
