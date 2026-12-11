import { useEffect, useMemo, useRef } from 'react'
import { Object3D } from 'three'
import { COLOR } from './constantes.js'

// Fondo, niebla y luces (DESIGN.md → Escena 3D). La base de cada mapa la dibuja Terreno.jsx.
// Todo se dimensiona según el tamaño del mapa. Con `sombras`, la luz principal proyecta un mapa de
// sombras de 1024 que cubre toda la maqueta (solo muros y modelos proyectan; los suelos reciben).
export default function Entorno({ limites, sombras }) {
  const { tam, centro, radio } = limites
  const luz = useRef(null)
  const objetivo = useMemo(() => new Object3D(), [])
  // la rejilla se centra en coordenadas enteras para que sus líneas coincidan con las unidades del mapa
  const gx = Math.round(centro[0])
  const gz = Math.round(centro[2])
  // dirección de la luz principal (la de DESIGN.md: [12, 20, 8]) a distancia suficiente para abarcar el mapa
  const dist = radio * 1.6
  const norma = Math.hypot(12, 20, 8)
  const pos = [centro[0] + (12 / norma) * dist, centro[1] + (20 / norma) * dist, centro[2] + (8 / norma) * dist]
  const k = tam / 20

  useEffect(() => {
    objetivo.position.set(centro[0], centro[1], centro[2])
    objetivo.updateMatrixWorld()
    const l = luz.current
    if (!l) return
    l.target = objetivo
    const c = l.shadow.camera
    const r = radio * 1.05
    c.left = -r; c.right = r; c.top = r; c.bottom = -r
    c.near = 0.5; c.far = dist + radio * 1.5
    c.updateProjectionMatrix()
  }, [objetivo, centro, radio, dist, sombras])

  return (
    <>
      <color attach="background" args={[COLOR.fondo]} />
      <fog attach="fog" args={[COLOR.fondo, tam * 1.5, tam * 4]} />

      <ambientLight color={COLOR.ambiente} intensity={0.95} />
      <primitive object={objetivo} />
      <directionalLight
        ref={luz} color={COLOR.principal} intensity={2.1} position={pos}
        castShadow={sombras} shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} shadow-normalBias={0.06}
      />
      <directionalLight color={COLOR.contra} intensity={0.35} position={[gx - 10 * k, -4 * k, gz - 12 * k]} />

    </>
  )
}
