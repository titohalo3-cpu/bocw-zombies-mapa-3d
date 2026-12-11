import { useMemo, useState } from 'react'
import { ArrowLeft, Check, Crosshair, RotateCcw, X } from 'lucide-react'
import { useAtlas, useMapaActivo } from '../../store/useAtlas.js'

const SIN_PROGRESO = {}

const hechos = (guia, progreso) => guia.pasos.filter((p) => progreso[`${guia.id}/${p.id}`]).length

// Contador «7/12» y raíl de 2 px dividido en un segmento por paso
function Progreso({ guia, progreso }) {
  const hecho = hechos(guia, progreso)
  const total = guia.pasos.length
  const completa = total > 0 && hecho === total
  return (
    <div>
      <p
        className={`font-mono text-etiqueta ${completa ? 'text-exito' : 'text-texto-suave'}`}
      >
        <span aria-hidden="true">{hecho}/{total}</span>
        <span className="sr-only">Progreso: {hecho} de {total} pasos</span>
      </p>
      <div className="mt-1 flex h-0.5 gap-px bg-hundido" aria-hidden="true">
        {guia.pasos.map((p) => (
          <span key={p.id} className={`h-full flex-1 ${progreso[`${guia.id}/${p.id}`] ? 'bg-acento' : 'bg-borde'}`} />
        ))}
      </div>
    </div>
  )
}

function GuiaVista({ guia, progreso }) {
  const poiId = useAtlas((s) => s.poiId)
  const togglePaso = useAtlas((s) => s.togglePaso)
  const reiniciarGuia = useAtlas((s) => s.reiniciarGuia)
  const seleccionarPoi = useAtlas((s) => s.seleccionarPoi)
  const setPanelMovil = useAtlas((s) => s.setPanelMovil)
  const [confirmando, setConfirmando] = useState(false)

  const hecho = hechos(guia, progreso)
  const primerPendiente = guia.pasos.find((p) => !progreso[`${guia.id}/${p.id}`])?.id

  const verEnMapa = (poi) => {
    seleccionarPoi(poi)
    setPanelMovil(null) // en móvil se cierra la hoja para ver el mapa
  }

  return (
    <div className="space-y-4">
      {guia.descripcion ? <p className="max-w-[65ch] text-cuerpo text-texto-suave">{guia.descripcion}</p> : null}
      <Progreso guia={guia} progreso={progreso} />

      <ol className="space-y-0.5">
        {guia.pasos.map((paso, i) => {
          const clave = `${guia.id}/${paso.id}`
          const marcado = !!progreso[clave]
          const siguiente = paso.id === primerPendiente
          const enfocado = !!paso.poi && paso.poi === poiId
          return (
            <li
              key={paso.id}
              aria-current={siguiente ? 'step' : undefined}
              className={`rounded-sm border p-2 transition-colors duration-180 ease-salida ${
                enfocado ? 'border-acento-linea bg-acento-velo' : siguiente ? 'border-borde bg-superficie-alta' : 'border-transparent'
              }`}
            >
              <label className="relative flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={marcado}
                  onChange={() => togglePaso(guia.id, paso.id)}
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-xs border transition-colors duration-180 ease-salida peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-acento ${
                    marcado ? 'border-acento bg-acento text-sobre-acento' : 'border-borde-control bg-hundido'
                  }`}
                >
                  {marcado ? <Check size={14} strokeWidth={2} /> : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className="font-mono text-etiqueta text-texto-tenue">{String(i + 1).padStart(2, '0')}</span>
                    <span
                      className={`text-dato font-semibold ${
                        marcado ? 'text-texto-tenue line-through decoration-texto-tenue' : 'text-texto'
                      }`}
                    >
                      {paso.titulo}
                    </span>
                    {siguiente ? <span className="ml-auto font-mono text-etiqueta text-acento">SIGUIENTE</span> : null}
                  </span>
                  <span className={`mt-1 block max-w-[65ch] text-cuerpo ${marcado ? 'text-texto-tenue' : 'text-texto-suave'}`}>
                    {paso.texto}
                  </span>
                </span>
              </label>
              {paso.poi ? (
                <div className="mt-1 pl-[30px]">
                  <button
                    type="button"
                    className="btn btn-fantasma -ml-3"
                    aria-label={`Ver en el mapa: ${paso.titulo}`}
                    onClick={() => verEnMapa(paso.poi)}
                  >
                    <Crosshair size={16} strokeWidth={1.5} aria-hidden="true" />
                    Ver en el mapa
                  </button>
                </div>
              ) : null}
            </li>
          )
        })}
      </ol>

      <div className="border-t border-borde pt-4">
        {confirmando ? (
          <div role="group" aria-label="Confirmar reinicio" className="space-y-2">
            <p className="text-dato text-texto">¿Borrar el progreso de esta guía? No se puede deshacer.</p>
            <div className="flex gap-2">
              <button type="button" className="btn btn-sec" autoFocus onClick={() => setConfirmando(false)}>
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-peligro"
                onClick={() => {
                  reiniciarGuia(guia.id)
                  setConfirmando(false)
                }}
              >
                Sí, reiniciar
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="btn btn-peligro" disabled={hecho === 0} onClick={() => setConfirmando(true)}>
            <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
            Reiniciar
          </button>
        )}
      </div>
    </div>
  )
}

export default function GuidePanel() {
  const mapa = useMapaActivo()
  const guiaId = useAtlas((s) => s.guiaId)
  const progresoMapa = useAtlas((s) => s.progreso[s.mapaId])
  const abierto = useAtlas((s) => s.panelMovil === 'guia')
  const setGuia = useAtlas((s) => s.setGuia)
  const setPanelMovil = useAtlas((s) => s.setPanelMovil)

  const progreso = progresoMapa ?? SIN_PROGRESO
  const guias = useMemo(
    () => [...mapa.guias].sort((a, b) => (a.tipo === 'principal' ? 0 : 1) - (b.tipo === 'principal' ? 0 : 1)),
    [mapa]
  )
  const guia = guias.find((g) => g.id === guiaId)

  return (
    <aside id="guia" aria-label="Guías" data-abierto={abierto} className="panel panel-guia">
      <div className="relative flex shrink-0 items-center justify-between gap-2 border-b border-borde px-4 pb-2 pt-5 lg:pt-3">
        <span aria-hidden="true" className="absolute left-1/2 top-2 h-1 w-9 -translate-x-1/2 rounded-full bg-borde-fuerte lg:hidden" />
        {guia ? (
          <>
            <button type="button" className="btn btn-fantasma -ml-3 shrink-0" onClick={() => setGuia(null)}>
              <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              Guías
            </button>
            <h2 className="rotulo min-w-0 flex-1 truncate text-right text-titulo text-texto" title={guia.nombre}>
              {guia.nombre}
            </h2>
          </>
        ) : (
          <h2 className="rotulo text-titulo text-texto">Guías</h2>
        )}
        <button type="button" className="btn btn-fantasma btn-icono lg:hidden" aria-label="Cerrar guías" onClick={() => setPanelMovil(null)}>
          <X size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
        {guia ? (
          <GuiaVista key={`${mapa.id}/${guia.id}`} guia={guia} progreso={progreso} />
        ) : guias.length === 0 ? (
          <p className="text-dato text-texto-tenue">Este mapa aún no tiene guías.</p>
        ) : (
          <ul>
            {guias.map((g, i) => {
              const separar = i > 0 && g.tipo !== 'principal' && guias[i - 1].tipo === 'principal'
              return (
                <li key={g.id} className={separar ? 'mt-3 border-t border-borde pt-3' : i > 0 ? 'mt-1' : ''}>
                  <button
                    type="button"
                    onClick={() => setGuia(g.id)}
                    className="block w-full rounded-sm p-2 text-left transition-colors duration-120 ease-salida hover:bg-superficie-alta active:bg-superficie-activa"
                  >
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-dato font-semibold text-texto">{g.nombre}</span>
                      <span className="shrink-0 font-mono text-etiqueta uppercase text-texto-tenue">
                        {g.tipo === 'principal' ? 'Principal' : 'Secundaria'}
                      </span>
                    </span>
                    {g.descripcion ? (
                      <span className="mt-1 line-clamp-2 block text-dato text-texto-suave">{g.descripcion}</span>
                    ) : null}
                    <span className="mt-2 block">
                      <Progreso guia={g} progreso={progreso} />
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </aside>
  )
}
