import { useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'

const V = new Vector3()

// Proyecta a pantalla la posición 3D de cada pin y etiqueta registrados y mueve su
// elemento DOM con `transform`. Una sola pasada por fotograma para todos los marcadores
// (sin una raíz de React por pin) (el latido del seleccionado es CSS).
export default function Proyector({ registro }) {
  const invalidate = useThree((s) => s.invalidate)

  useEffect(() => {
    registro.invalidar = invalidate
    invalidate()
    return () => { registro.invalidar = null }
  }, [registro, invalidate])

  useFrame((state) => {
    const { camera, size } = state
    camera.updateMatrixWorld()
    const ancho = size.width
    const alto = size.height

    for (const it of registro.items.values()) {
      V.set(it.x, it.y + (registro.niveles[it.nivel] || 0), it.z)
      const dist = camera.position.distanceTo(V)
      V.project(camera)
      const visible = V.z > -1 && V.z < 1 && Math.abs(V.x) < 1.15 && Math.abs(V.y) < 1.15
      if (visible !== it.visible) {
        it.el.style.visibility = visible ? 'visible' : 'hidden'
        it.visible = visible
      }
      if (!visible) continue
      const sx = (V.x * 0.5 + 0.5) * ancho
      const sy = (-V.y * 0.5 + 0.5) * alto
      if (Math.abs(sx - it.sx) > 0.05 || Math.abs(sy - it.sy) > 0.05) {
        it.el.style.transform = `translate3d(${sx.toFixed(1)}px,${sy.toFixed(1)}px,0)`
        it.sx = sx
        it.sy = sy
      }
      // los más cercanos a la cámara quedan encima
      const zi = it.base + Math.max(0, 4000 - Math.round(dist * 20))
      if (zi !== it.zi) {
        it.el.style.zIndex = zi
        it.zi = zi
      }
    }
  })

  return null
}
