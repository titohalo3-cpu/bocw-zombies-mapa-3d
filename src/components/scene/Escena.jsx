import { useEffect, useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import { useAtlas, esNivelEter } from '../../store/useAtlas.js'
import { zonaDePoi } from './constantes.js'
import { useMovimientoReducido } from './useMovimientoReducido.js'
import Entorno from './Entorno.jsx'
import Terreno from './Terreno.jsx'
import Camara from './Camara.jsx'
import Planta from './Planta.jsx'
import Proyector from './Proyector.jsx'

// Contenido del <Canvas>: entorno, cámara y una <Planta> por nivel del mapa.
export default function Escena({ datos, orden, registro, onZoom, sombras }) {
  const { gl, invalidate } = useThree()
  const nivelActivo = useAtlas((s) => s.nivel)
  const capas = useAtlas((s) => s.capas)
  const poiId = useAtlas((s) => s.poiId)
  const reducido = useMovimientoReducido()

  // Zona que contiene el POI seleccionado (se ilumina)
  const poi = useMemo(() => datos.mapa.pois.find((p) => p.id === poiId) || null, [datos, poiId])
  const zonaResaltadaId = useMemo(() => (poi ? zonaDePoi(datos, poi)?.id ?? null : null), [datos, poi])

  // Descripción accesible del <canvas>
  useEffect(() => {
    const m = datos.mapa
    gl.domElement.setAttribute('role', 'img')
    gl.domElement.setAttribute(
      'aria-label',
      `Maqueta 3D de ${m.nombre}: ${m.niveles.length} ${m.niveles.length === 1 ? 'planta' : 'plantas'}, ${m.zonas.length} zonas y ${m.pois.length} puntos de interés. Usa los marcadores o las guías para explorarla.`
    )
  }, [gl, datos])

  // El bucle es «demand»: cualquier cambio del filtro pide un fotograma
  useEffect(() => { invalidate() }, [nivelActivo, capas, poiId, invalidate])

  return (
    <>
      <Entorno limites={datos.limites} sombras={sombras} />
      {esNivelEter(nivelActivo) ? null : <Terreno mapa={datos.mapa} limites={datos.limites} sombras={sombras} />}
      <Camara datos={datos} orden={orden} onZoom={onZoom} />
      {datos.niveles.map((n) => (
        <Planta
          key={n.id}
          datos={datos}
          nivel={n}
          nivelActivo={nivelActivo}
          capas={capas}
          poiId={poiId}
          sombras={sombras}
          zonaResaltadaId={zonaResaltadaId}
          destello={poiId}
          reducido={reducido}
          registro={registro}
        />
      ))}
      <Proyector registro={registro} />
    </>
  )
}
