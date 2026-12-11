import { memo, useEffect, useRef } from 'react'

// Rótulo discreto con el nombre de una zona, en la capa HTML del visor.
function EtiquetaZona({ zona, nivel, nivelY, registro }) {
  const raiz = useRef(null)

  useEffect(() => {
    const clave = `z:${zona.id}`
    registro.items.set(clave, {
      el: raiz.current, x: zona.pos[0], y: nivelY + 0.2, z: zona.pos[1], nivel,
      base: 0, visible: null, sx: -1e9, sy: -1e9, zi: -1
    })
    registro.invalidar?.()
    return () => { registro.items.delete(clave) }
  }, [zona, nivel, nivelY, registro])

  return (
    <div ref={raiz} className="pointer-events-none invisible absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2">
      <span className="block max-w-40 rounded-xs bg-escena/70 px-1 text-center font-mono text-etiqueta whitespace-nowrap text-texto-tenue uppercase select-none">
        {zona.nombre}
      </span>
    </div>
  )
}

export default memo(EtiquetaZona)
