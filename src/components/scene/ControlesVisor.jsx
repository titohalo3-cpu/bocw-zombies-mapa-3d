import { Box, Map as IconoMapa, Scan } from 'lucide-react'

const BOTON =
  'inline-flex h-11 items-center gap-1.5 rounded-sm border border-borde-control bg-superficie px-3 text-dato font-semibold text-texto transition-colors duration-120 ease-salida hover:border-texto-suave hover:bg-superficie-activa active:bg-superficie-alta lg:h-8'

// Controles de cámara superpuestos al visor (esquina superior izquierda).
// Las marcas de registro y la lectura de planta / POIs las pone ui/VisorMarco.jsx.
export default function ControlesVisor({ vista, onReencuadrar, onAlternarVista }) {
  const sigVista = vista === 'cenital' ? 'Perspectiva' : 'Cenital'
  const IconoVista = vista === 'cenital' ? Box : IconoMapa

  return (
    <div className="absolute top-6 left-6 flex flex-col items-start gap-2">
      <button type="button" className={BOTON} onClick={onReencuadrar}>
        <Scan size={16} strokeWidth={1.5} strokeLinecap="square" aria-hidden="true" />
        Reencuadrar
      </button>
      <button type="button" className={BOTON} onClick={onAlternarVista} title={`Cambiar a vista ${sigVista.toLowerCase()}`}>
        <IconoVista size={16} strokeWidth={1.5} strokeLinecap="square" aria-hidden="true" />
        {sigVista}
      </button>
    </div>
  )
}
