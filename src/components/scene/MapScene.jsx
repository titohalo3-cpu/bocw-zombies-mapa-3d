import { useCallback, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useAtlas, useMapaActivo } from '../../store/useAtlas.js'
import { COLOR, prepararMapa } from './constantes.js'
import { crearRegistro } from './registro.js'
import { useEsMovil } from './useMovimientoReducido.js'
import Escena from './Escena.jsx'
import CapaHtml from './CapaHtml.jsx'
import ControlesVisor from './ControlesVisor.jsx'

// Visor 3D del mapa activo. Rellena el 100 % de su contenedor (que debe ser `position: relative`).
// Export por defecto para cargarlo con React.lazy.
export default function MapScene() {
  const mapa = useMapaActivo()
  const nivel = useAtlas((s) => s.nivel)
  const datos = useMemo(() => prepararMapa(mapa), [mapa])
  const registro = useRef(null)
  if (!registro.current) registro.current = crearRegistro()
  const esMovil = useEsMovil()
  // Sombras solo en equipos de sobremesa: puntero fino, pantalla ancha y varios núcleos.
  // En móvil/táctil se queda la oclusión falsa (parche oscuro bajo cada modelo).
  const sombras = useMemo(
    () =>
      window.matchMedia('(pointer: fine)').matches &&
      window.innerWidth >= 900 &&
      (navigator.hardwareConcurrency ?? 8) >= 4,
    []
  )
  // zoom relativo al encuadre: 0 muy cerca, 1 normal, 2 lejos
  const [zoom, setZoom] = useState(1)
  // `n` crece con cada orden de los botones; así el efecto de cámara distingue órdenes repetidas
  const [orden, setOrden] = useState({ vista: 'perspectiva', n: 0 })

  const reencuadrar = useCallback(() => setOrden((o) => ({ vista: 'perspectiva', n: o.n + 1 })), [])
  const alternarVista = useCallback(
    () => setOrden((o) => ({ vista: o.vista === 'cenital' ? 'perspectiva' : 'cenital', n: o.n + 1 })),
    []
  )

  // Etiquetas de zona: con una planta elegida, salvo cámara lejos; con todas, solo muy cerca
  // (y nunca en móvil con todas las plantas, donde saturan)
  const etiquetas = nivel === 'todos' ? zoom === 0 && !esMovil : zoom <= 1

  return (
    <div className="absolute inset-0 overflow-hidden bg-escena">
      <Canvas
        frameloop="demand"
        shadows={sombras ? 'percentage' : false}
        dpr={[1, 1.75]}
        flat
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ fov: 40, near: 0.1, far: 400, position: [30, 30, 30] }}
        style={{ background: COLOR.fondo }}
      >
        <Escena key={mapa.id} datos={datos} orden={orden} registro={registro.current} onZoom={setZoom} sombras={sombras} />
      </Canvas>
      <CapaHtml key={mapa.id} datos={datos} etiquetas={etiquetas} registro={registro.current} />
      <ControlesVisor vista={orden.vista} onReencuadrar={reencuadrar} onAlternarVista={alternarVista} />
    </div>
  )
}
