import { useEffect } from 'react'
import { BookOpen, Map, SlidersHorizontal } from 'lucide-react'
import { useAtlas } from '../../store/useAtlas.js'

const PESTANAS = [
  { id: 'filtros', texto: 'Filtros', Icono: SlidersHorizontal, controla: 'filtros' },
  { id: null, texto: 'Mapa', Icono: Map },
  { id: 'guia', texto: 'Guía', Icono: BookOpen, controla: 'guia' }
]

// Barra inferior solo en < lg (1024 px) + capa que atenúa el visor cuando hay una hoja abierta
export default function MobileTabs() {
  const panel = useAtlas((s) => s.panelMovil)
  const setPanelMovil = useAtlas((s) => s.setPanelMovil)

  useEffect(() => {
    if (!panel) return undefined
    const alTeclear = (e) => {
      if (e.key === 'Escape') setPanelMovil(null)
    }
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  }, [panel, setPanelMovil])

  return (
    <>
      {panel ? (
        <div aria-hidden="true" className="animate-aparecer fixed inset-0 z-20 bg-fondo/60 lg:hidden" onClick={() => setPanelMovil(null)} />
      ) : null}
      <nav
        aria-label="Paneles"
        className="fixed inset-x-0 bottom-0 z-40 flex h-[calc(var(--spacing-pestanas)+env(safe-area-inset-bottom))] border-t border-borde bg-fondo pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {PESTANAS.map(({ id, texto, Icono, controla }) => {
          const activa = panel === id
          return (
            <button
              key={texto}
              type="button"
              aria-pressed={activa}
              aria-controls={controla}
              onClick={() => setPanelMovil(activa ? null : id)}
              className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 font-mono text-etiqueta uppercase transition-colors duration-180 ease-salida active:bg-superficie-activa ${
                activa ? 'text-acento' : 'text-texto-suave'
              }`}
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-0.5 ${activa ? 'bg-acento' : 'bg-transparent'}`} />
              <Icono size={20} strokeWidth={1.5} aria-hidden="true" />
              {texto}
            </button>
          )
        })}
      </nav>
    </>
  )
}
