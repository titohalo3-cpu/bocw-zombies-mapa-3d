import { useEffect, useMemo } from 'react'
import { X } from 'lucide-react'
import { CAPA_POR_ID } from '../../data/capas.js'
import { useAtlas, useMapaActivo } from '../../store/useAtlas.js'
import IconoCapa from '../IconoCapa.jsx'

const esMovil = () => window.matchMedia('(max-width: 1023px)').matches

// Ficha flotante del POI seleccionado (hoja inferior en móvil)
export default function PoiCard() {
  const mapa = useMapaActivo()
  const poiId = useAtlas((s) => s.poiId)
  const panelAbierto = useAtlas((s) => s.panelMovil !== null)
  const seleccionarPoi = useAtlas((s) => s.seleccionarPoi)
  const setGuia = useAtlas((s) => s.setGuia)
  const setPanelMovil = useAtlas((s) => s.setPanelMovil)

  const poi = useMemo(() => mapa.pois.find((p) => p.id === poiId), [mapa, poiId])

  // pasos de guía que referencian este POI
  const pasos = useMemo(() => {
    if (!poi) return []
    return mapa.guias.flatMap((g) =>
      g.pasos.map((paso, i) => ({ guia: g, paso, numero: i + 1 })).filter((x) => x.paso.poi === poi.id)
    )
  }, [mapa, poi])

  useEffect(() => {
    if (!poi) return undefined
    const alTeclear = (e) => {
      if (e.key !== 'Escape') return
      if (e.target.closest?.('input, textarea, select') || useAtlas.getState().panelMovil) return
      seleccionarPoi(null)
    }
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  }, [poi, seleccionarPoi])

  if (!poi) return null

  const capa = CAPA_POR_ID[poi.categoria]
  const planta = mapa.niveles.find((n) => n.id === poi.nivel)?.nombre ?? poi.nivel
  const [x, y, z] = poi.pos
  const f = (n) => Number(n).toFixed(1)

  const irAlPaso = (guiaId) => {
    setGuia(guiaId)
    if (esMovil()) setPanelMovil('guia')
  }

  return (
    <aside
      aria-label={`Ficha: ${poi.nombre}`}
      className={`animate-subir fixed inset-x-0 bottom-[calc(var(--spacing-pestanas)+env(safe-area-inset-bottom))] z-20 max-h-hoja overflow-y-auto overscroll-contain rounded-t-lg border-t border-borde-fuerte bg-superficie-alta p-4 shadow-hoja lg:absolute lg:inset-x-auto lg:bottom-auto lg:right-3 lg:top-3 lg:max-h-[calc(100%-1.5rem)] lg:w-ficha lg:animate-revelar lg:rounded-md lg:border lg:shadow-flotante ${
        panelAbierto ? 'max-lg:hidden' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 font-mono text-etiqueta uppercase" style={{ color: capa?.color }}>
          <span aria-hidden="true" className="size-2.5 shrink-0 rounded-xs" style={{ backgroundColor: capa?.color }} />
          <IconoCapa capa={poi.categoria} className="shrink-0" />
          <span className="truncate">{capa?.nombre ?? poi.categoria}</span>
        </p>
        <button type="button" className="btn btn-fantasma btn-icono -mr-2 -mt-2" aria-label="Cerrar ficha" onClick={() => seleccionarPoi(null)}>
          <X size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <h2 className="rotulo mt-1 text-titulo text-texto">{poi.nombre}</h2>
      <p className="mt-1 font-mono text-etiqueta text-texto-tenue">
        {planta} · X {f(x)} Y {f(y)} Z {f(z)}
      </p>
      {poi.descripcion ? <p className="mt-3 max-w-[65ch] text-cuerpo text-texto-suave">{poi.descripcion}</p> : null}

      {pasos.length > 0 ? (
        <div className="mt-4 border-t border-borde pt-3">
          <p className="mb-1 font-mono text-etiqueta uppercase text-texto-tenue">En las guías</p>
          <ul className="space-y-0.5">
            {pasos.map(({ guia, paso, numero }) => (
              <li key={`${guia.id}/${paso.id}`}>
                <button type="button" className="fila" onClick={() => irAlPaso(guia.id)}>
                  <span className="shrink-0 font-mono text-etiqueta text-texto-tenue">{String(numero).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-dato font-semibold text-texto">{paso.titulo}</span>
                    <span className="block truncate text-etiqueta text-texto-tenue">{guia.nombre}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </aside>
  )
}
