import { useEffect, useRef, useState } from 'react'
import { Crosshair, ExternalLink, Minus, X } from 'lucide-react'
import { useAtlas } from '../../store/useAtlas.js'
import { LOADOUTS, origenLoadouts } from '../../config/loadouts.js'

const MARGEN = 8

// Ventana flotante con el proyecto externo de loadouts. No bloquea el mapa:
// sin fondo oscuro, se puede arrastrar por la barra (≥ lg), redimensionar y minimizar.
export default function LoadoutsVentana() {
  const abierta = useAtlas((s) => s.loadoutsAbierto)
  const setLoadouts = useAtlas((s) => s.setLoadouts)
  const [min, setMin] = useState(false)
  const [pos, setPos] = useState(null) // { x, y } tras arrastrar; null = posición por defecto (CSS)
  const ventana = useRef(null)
  const cerrar = useRef(null)
  const arrastre = useRef(null)
  const yaAbierta = useRef(false)
  const origen = origenLoadouts()

  // Al abrir: foco en la ventana; al cerrar: vuelve al botón de la cabecera
  useEffect(() => {
    if (abierta) {
      yaAbierta.current = true
      cerrar.current?.focus()
    } else if (yaAbierta.current) {
      document.getElementById('btn-loadouts')?.focus({ preventScroll: true })
    }
  }, [abierta])

  useEffect(() => {
    if (!abierta) return undefined
    const alTeclear = (e) => {
      if (e.key === 'Escape' && ventana.current?.contains(document.activeElement)) setLoadouts(false)
    }
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  }, [abierta, setLoadouts])

  if (!abierta) return null

  const empezar = (e) => {
    if (e.button !== 0 || e.target.closest('button, a') || !window.matchMedia('(min-width: 1024px)').matches) return
    const r = ventana.current.getBoundingClientRect()
    arrastre.current = { dx: e.clientX - r.left, dy: e.clientY - r.top }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const mover = (e) => {
    const a = arrastre.current
    if (!a) return
    const r = ventana.current.getBoundingClientRect()
    setPos({
      x: Math.min(Math.max(MARGEN, e.clientX - a.dx), window.innerWidth - r.width - MARGEN),
      y: Math.min(Math.max(MARGEN, e.clientY - a.dy), window.innerHeight - 48)
    })
  }
  const soltar = () => { arrastre.current = null }

  return (
    <section
      ref={ventana}
      role="dialog"
      aria-modal="false"
      aria-labelledby="loadouts-titulo"
      className={`ventana-loadouts animate-revelar ${min ? 'is-min' : ''}`}
      style={pos ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' } : undefined}
    >
      <header
        className="ventana-barra"
        onPointerDown={empezar}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={soltar}
      >
        <Crosshair size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-acento" />
        <h2 id="loadouts-titulo" className="rotulo flex-1 truncate text-dato text-texto">Mejores loadouts</h2>
        {origen ? (
          <a className="btn btn-fantasma btn-icono" href={LOADOUTS.url} target="_blank" rel="noopener noreferrer" aria-label="Abrir los loadouts en una pestaña nueva">
            <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        ) : null}
        <button type="button" className="btn btn-fantasma btn-icono" aria-label={min ? 'Restaurar ventana' : 'Minimizar ventana'} aria-expanded={!min} onClick={() => setMin((v) => !v)}>
          <Minus size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <button ref={cerrar} type="button" className="btn btn-fantasma btn-icono" aria-label="Cerrar loadouts" onClick={() => setLoadouts(false)}>
          <X size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </header>

      <div className="ventana-cuerpo" hidden={min}>
        {origen ? (
          <iframe
            src={LOADOUTS.url}
            title="Mejores loadouts de armas (proyecto externo)"
            className="h-full w-full border-0 bg-fondo"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full flex-col items-start justify-center gap-3 p-6">
            <p className="rotulo text-titulo text-texto">Pendiente de conectar</p>
            <p className="max-w-[36ch] text-cuerpo text-texto-suave">
              Aquí se mostrará el proyecto de loadouts de armas en cuanto se añada su enlace en
              <code className="mx-1 font-mono text-dato text-acento">src/config/loadouts.js</code>.
            </p>
          </div>
        )}
      </div>

      {!min && (LOADOUTS.autor || LOADOUTS.repo) ? (
        <footer className="ventana-pie">
          Proyecto de {LOADOUTS.autor || 'otro autor'}
          {LOADOUTS.licencia ? ` · licencia ${LOADOUTS.licencia}` : ''}
          {LOADOUTS.repo ? (
            <>
              {' · '}
              <a href={LOADOUTS.repo} target="_blank" rel="noopener noreferrer" className="underline hover:text-texto">repositorio</a>
            </>
          ) : null}
        </footer>
      ) : null}
    </section>
  )
}
