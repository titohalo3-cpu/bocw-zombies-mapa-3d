import { alturaPin } from './constantes.js'
import { memo, useEffect, useRef } from 'react'
import IconoCapa from '../IconoCapa.jsx'

const BASE_NORMAL = 5000
const BASE_SELECCIONADO = 9000

// Pin de un POI: un <button> ligero con el icono de su capa, en la capa HTML del visor.
// Su posición en pantalla la escribe el <Proyector> (registro). El color de la capa llega
// por la variable CSS --c; hover y foco se resuelven con CSS, sin estado de React.
function Marcador({ poi, capa, seleccionado, registro, onSeleccionar }) {
  const raiz = useRef(null)
  const anillo = useRef(null)

  useEffect(() => {
    const clave = `p:${poi.id}`
    registro.items.set(clave, {
      el: raiz.current, x: poi.pos[0], y: alturaPin(poi), z: poi.pos[2], nivel: poi.nivel,
      base: seleccionado ? BASE_SELECCIONADO : BASE_NORMAL,
      visible: null, sx: -1e9, sy: -1e9, zi: -1
    })
    registro.invalidar?.()
    return () => { registro.items.delete(clave) }
  }, [poi, seleccionado, registro])

  useEffect(() => {
    if (!seleccionado) return
    const el = anillo.current
    registro.anillo = el
    registro.invalidar?.()
    return () => { if (registro.anillo === el) registro.anillo = null }
  }, [seleccionado, registro])

  return (
    <div
      ref={raiz}
      className="pointer-events-none invisible absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      style={{ '--c': capa.color }}
    >
      <div className="group relative">
        <button
          type="button"
          aria-label={`${poi.nombre} — ${capa.nombre}`}
          aria-pressed={seleccionado}
          onClick={() => onSeleccionar(poi.id)}
          className="pointer-events-auto relative grid size-8 cursor-pointer before:absolute before:-inset-1.5 before:content-[''] place-items-center rounded-sm border-2 border-(--c) bg-escena text-(color:--c) transition-[transform,background-color,color] duration-120 ease-salida hover:bg-(--c) hover:text-escena focus-visible:bg-(--c) focus-visible:text-escena aria-pressed:scale-125 aria-pressed:bg-(--c) aria-pressed:text-escena lg:size-7 lg:before:-inset-2"
        >
          <IconoCapa capa={poi.categoria} size={16} />
        </button>
        {seleccionado && (
          <span
            ref={anillo}
            data-latido=""
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-sm border border-texto"
          />
        )}
        <span
          className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-sm border border-borde-fuerte bg-superficie-alta px-2 py-0.5 text-etiqueta whitespace-nowrap text-texto ${
            seleccionado ? 'block' : 'hidden group-hover:block group-has-focus-visible:block'
          }`}
        >
          {poi.nombre}
        </span>
      </div>
    </div>
  )
}

export default memo(Marcador)
