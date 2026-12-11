import { useEffect, useRef } from 'react'
import { Crosshair } from 'lucide-react'
import { MAPAS } from '../../data/maps/index.js'
import { useAtlas } from '../../store/useAtlas.js'

// Cabecera: marca + pestañas de los mapas (desplazables en horizontal en móvil)
export default function MapSelector() {
  const mapaId = useAtlas((s) => s.mapaId)
  const setMapa = useAtlas((s) => s.setMapa)
  const activa = useRef(null)
  const loadouts = useAtlas((s) => s.loadoutsAbierto)
  const setLoadouts = useAtlas((s) => s.setLoadouts)

  // mantiene a la vista la pestaña activa dentro del contenedor desplazable
  useEffect(() => {
    activa.current?.scrollIntoView({ inline: 'nearest', block: 'nearest' })
  }, [mapaId])

  return (
    <header className="flex h-cabecera min-w-0 items-stretch border-b border-borde bg-fondo">
      <h1 className="rotulo flex shrink-0 items-center border-r border-borde px-4 text-titulo text-texto">
        Aether Atlas
      </h1>
      <div role="group" aria-label="Mapas" className="sin-barra flex min-w-0 flex-1 items-stretch overflow-x-auto">
        {MAPAS.map((m) => {
          const esActivo = m.id === mapaId
          return (
            <button
              key={m.id}
              type="button"
              ref={esActivo ? activa : null}
              aria-pressed={esActivo}
              onClick={() => setMapa(m.id)}
              className={`relative flex shrink-0 flex-col items-start justify-center px-4 text-left transition-colors duration-120 ease-salida hover:bg-superficie hover:text-texto ${
                esActivo ? 'text-texto' : 'text-texto-suave'
              }`}
            >
              <span className="rotulo text-dato">{m.nombre}</span>
              {m.lugar ? <span className="font-mono text-etiqueta text-texto-tenue">{m.lugar}</span> : null}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-0.5 transition-opacity duration-180 ease-salida ${
                  esActivo ? 'bg-acento opacity-100' : 'opacity-0'
                }`}
              />
            </button>
          )
        })}
      </div>
      <button
        id="btn-loadouts"
        type="button"
        aria-pressed={loadouts}
        aria-label="Mejores loadouts"
        onClick={() => setLoadouts(!loadouts)}
        className={`flex shrink-0 items-center gap-2 border-l border-borde px-4 transition-colors duration-120 ease-salida hover:bg-superficie hover:text-texto ${
          loadouts ? 'bg-superficie text-acento' : 'text-texto-suave'
        }`}
      >
        <Crosshair size={16} strokeWidth={1.5} aria-hidden="true" />
        <span className="rotulo text-dato max-md:sr-only">Loadouts</span>
      </button>
    </header>
  )
}
