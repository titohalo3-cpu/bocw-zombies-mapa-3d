import { useMemo } from 'react'
import { useAtlas, useMapaActivo, poiVisible } from '../../store/useAtlas.js'

// Marcas de registro en las esquinas y lectura de planta / POIs visibles (DESIGN.md, «Visor 3D»)
const ESQUINAS = [
  'top-2 left-2 border-t border-l',
  'top-2 right-2 border-t border-r',
  'bottom-2 left-2 border-b border-l',
  'bottom-2 right-2 border-b border-r'
]

export default function VisorMarco() {
  const mapa = useMapaActivo()
  const nivel = useAtlas((s) => s.nivel)
  const capas = useAtlas((s) => s.capas)

  const visibles = useMemo(
    () => mapa.pois.filter((p) => poiVisible(p, { nivel, capas })).length,
    [mapa, nivel, capas]
  )
  const planta = nivel === 'todos' ? 'Todas las plantas' : mapa.niveles.find((n) => n.id === nivel)?.nombre ?? nivel

  return (
    <>
      {ESQUINAS.map((c) => (
        <span key={c} aria-hidden="true" className={`pointer-events-none absolute z-10 size-3 border-borde-fuerte ${c}`} />
      ))}
      <p
        className="pointer-events-none absolute bottom-4 left-5 z-10 max-w-[calc(100%-2.5rem)] truncate font-mono text-etiqueta text-texto-tenue"
        aria-live="polite"
      >
        {planta} · {visibles} {visibles === 1 ? 'POI' : 'POIs'}
      </p>
    </>
  )
}
