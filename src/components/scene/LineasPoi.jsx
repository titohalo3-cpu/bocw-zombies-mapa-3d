import { alturaPin } from './constantes.js'
import { useEffect, useMemo } from 'react'
import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { CAPA_POR_ID } from '../../data/capas.js'

const COLOR_TMP = new Color()

// Línea vertical de cada POI visible hasta el suelo de su planta, más un punto en la base.
// Dos geometrías por planta (líneas y puntos) con color por vértice: 2 draw calls en total.
export default function LineasPoi({ pois, sueloY }) {
  const { lineas, puntos } = useMemo(() => {
    const pos = new Float32Array(pois.length * 6)
    const col = new Float32Array(pois.length * 6)
    const base = new Float32Array(pois.length * 3)
    const colBase = new Float32Array(pois.length * 3)
    pois.forEach((p, i) => {
      COLOR_TMP.set(CAPA_POR_ID[p.categoria]?.color || '#c9ccd1')
      pos.set([p.pos[0], alturaPin(p), p.pos[2], p.pos[0], sueloY + 0.02, p.pos[2]], i * 6)
      col.set([COLOR_TMP.r, COLOR_TMP.g, COLOR_TMP.b, COLOR_TMP.r, COLOR_TMP.g, COLOR_TMP.b], i * 6)
      base.set([p.pos[0], sueloY + 0.02, p.pos[2]], i * 3)
      colBase.set([COLOR_TMP.r, COLOR_TMP.g, COLOR_TMP.b], i * 3)
    })
    const gl = new BufferGeometry()
    gl.setAttribute('position', new Float32BufferAttribute(pos, 3))
    gl.setAttribute('color', new Float32BufferAttribute(col, 3))
    const gp = new BufferGeometry()
    gp.setAttribute('position', new Float32BufferAttribute(base, 3))
    gp.setAttribute('color', new Float32BufferAttribute(colBase, 3))
    return { lineas: gl, puntos: gp }
  }, [pois, sueloY])

  useEffect(() => () => { lineas.dispose(); puntos.dispose() }, [lineas, puntos])

  if (!pois.length) return null
  return (
    <>
      <lineSegments geometry={lineas}>
        <lineBasicMaterial vertexColors transparent opacity={0.65} depthWrite={false} />
      </lineSegments>
      <points geometry={puntos}>
        <pointsMaterial vertexColors size={5} sizeAttenuation={false} transparent opacity={0.9} depthWrite={false} />
      </points>
    </>
  )
}
