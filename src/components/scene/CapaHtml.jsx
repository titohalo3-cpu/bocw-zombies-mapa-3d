import { useMemo } from 'react'
import { CAPA_POR_ID } from '../../data/capas.js'
import { poiVisible, useAtlas } from '../../store/useAtlas.js'
import { estadoNivel } from './constantes.js'
import Marcador from './Marcador.jsx'
import EtiquetaZona from './EtiquetaZona.jsx'

// Capa HTML sobre el canvas: pines de los POIs visibles y etiquetas de zona.
// Es DOM normal de React; el <Proyector> (dentro del Canvas) los coloca en pantalla.
export default function CapaHtml({ datos, etiquetas, registro }) {
  const nivel = useAtlas((s) => s.nivel)
  const capas = useAtlas((s) => s.capas)
  const poiId = useAtlas((s) => s.poiId)
  const seleccionarPoi = useAtlas((s) => s.seleccionarPoi)

  const pois = useMemo(
    () => datos.mapa.pois.filter((p) => CAPA_POR_ID[p.categoria] && poiVisible(p, { nivel, capas })),
    [datos, nivel, capas]
  )

  return (
    <div className="pointer-events-none absolute inset-0 isolate overflow-hidden">
      {etiquetas &&
        datos.niveles.flatMap((n) =>
          ['tenue', 'oculta'].includes(estadoNivel(n.id, nivel))
            ? []
            : datos.zonasPorNivel[n.id].map((z) => (
                <EtiquetaZona key={z.id} zona={z} nivel={n.id} nivelY={n.y} registro={registro} />
              ))
        )}
      {pois.map((p) => (
        <Marcador
          key={p.id}
          poi={p}
          capa={CAPA_POR_ID[p.categoria]}
          seleccionado={p.id === poiId}
          registro={registro}
          onSeleccionar={seleccionarPoi}
        />
      ))}
    </div>
  )
}
