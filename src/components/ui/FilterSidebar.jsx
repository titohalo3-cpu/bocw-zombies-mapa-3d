import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, Search, X } from 'lucide-react'
import { CAPAS, CAPA_POR_ID } from '../../data/capas.js'
import { useAtlas, useMapaActivo, esNivelEter } from '../../store/useAtlas.js'
import IconoCapa from '../IconoCapa.jsx'

const normalizar = (t) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

// Código mono de cada planta respecto a la planta del suelo (y = 0): P-1, P0, P1…
function codigosPlanta(niveles) {
  const orden = [...niveles].sort((a, b) => a.y - b.y)
  let base = orden.findIndex((n) => n.y >= 0)
  if (base < 0) base = orden.length - 1
  return Object.fromEntries(orden.map((n, i) => [n.id, `P${i - base}`]))
}

export default function FilterSidebar() {
  const mapa = useMapaActivo()
  const nivel = useAtlas((s) => s.nivel)
  const capas = useAtlas((s) => s.capas)
  const abierto = useAtlas((s) => s.panelMovil === 'filtros')
  const setNivel = useAtlas((s) => s.setNivel)
  const toggleCapa = useAtlas((s) => s.toggleCapa)
  const setTodasCapas = useAtlas((s) => s.setTodasCapas)
  const soloCapa = useAtlas((s) => s.soloCapa)
  const seleccionarPoi = useAtlas((s) => s.seleccionarPoi)
  const setPanelMovil = useAtlas((s) => s.setPanelMovil)

  const [consulta, setConsulta] = useState('')
  const [verEter, setVerEter] = useState(false)
  useEffect(() => setConsulta(''), [mapa.id])

  const codigos = useMemo(() => codigosPlanta(mapa.niveles), [mapa])

  // POIs de cada capa en la planta elegida (con independencia de si la capa está activa)
  const conteo = useMemo(() => {
    const c = {}
    for (const p of mapa.pois) if (nivel === 'todos' ? !esNivelEter(p.nivel) : p.nivel === nivel) c[p.categoria] = (c[p.categoria] || 0) + 1
    return c
  }, [mapa, nivel])

  const texto = consulta.trim()
  const resultados = useMemo(() => {
    if (!texto) return []
    const q = normalizar(texto)
    return mapa.pois.filter((p) => normalizar(p.nombre).includes(q))
  }, [mapa, texto])

  const elegirPoi = (id) => {
    seleccionarPoi(id)
    setConsulta('')
    setPanelMovil(null) // en móvil se cierra la hoja para ver el mapa
  }

  const plantas = [
    { id: 'todos', nombre: 'Todas las plantas', codigo: 'TOD' },
    ...mapa.niveles.filter((n) => !n.eter).map((n) => ({ ...n, codigo: codigos[n.id] }))
  ]
  // El Éter oscuro va aparte: plegado y fuera de «Todas las plantas» hasta que se pulsa
  const plantasEter = mapa.niveles.filter((n) => n.eter).map((n) => ({ ...n, codigo: codigos[n.id] }))
  const eterAbierto = verEter || esNivelEter(nivel)

  return (
    <aside id="filtros" aria-label="Filtros" data-abierto={abierto} className="panel panel-filtros">
      <div className="relative flex shrink-0 items-center justify-between px-4 pb-2 pt-5 lg:hidden">
        <span aria-hidden="true" className="absolute left-1/2 top-2 h-1 w-9 -translate-x-1/2 rounded-full bg-borde-fuerte" />
        <p className="rotulo text-titulo text-texto">Filtros</p>
        <button type="button" className="btn btn-fantasma btn-icono" aria-label="Cerrar filtros" onClick={() => setPanelMovil(null)}>
          <X size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-4 py-4">
        <div role="search">
          <label htmlFor="buscar-poi" className="sr-only">Buscar punto de interés por nombre</label>
          <div className="relative">
            <Search size={16} strokeWidth={1.5} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-texto-tenue" />
            <input
              id="buscar-poi"
              type="search"
              autoComplete="off"
              spellCheck="false"
              placeholder="Buscar punto de interés"
              value={consulta}
              onChange={(e) => setConsulta(e.target.value)}
              className="campo pl-9"
            />
          </div>
        </div>

        {texto ? (
          <section aria-labelledby="titulo-resultados">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h2 id="titulo-resultados" className="rotulo text-titulo text-texto">Resultados</h2>
              <span className="font-mono text-etiqueta text-texto-tenue" role="status">{resultados.length}</span>
            </div>
            {resultados.length === 0 ? (
              <p className="text-dato text-texto-tenue">Ningún punto coincide con «{texto}».</p>
            ) : (
              <ul className="space-y-0.5">
                {resultados.map((p) => (
                  <li key={p.id}>
                    <button type="button" className="fila" onClick={() => elegirPoi(p.id)}>
                      <IconoCapa capa={p.categoria} style={{ color: CAPA_POR_ID[p.categoria]?.color }} className="shrink-0" />
                      <span className="min-w-0 flex-1 truncate text-texto">{p.nombre}</span>
                      <span className="shrink-0 font-mono text-etiqueta text-texto-tenue">{codigos[p.nivel] ?? ''}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : (
          <>
            <section aria-labelledby="titulo-plantas">
              <h2 id="titulo-plantas" className="rotulo mb-2 text-titulo text-texto">Planta</h2>
              <ul className="space-y-0.5">
                {plantas.map((n) => <FilaPlanta key={n.id} n={n} sel={nivel === n.id} onElegir={setNivel} />)}
              </ul>
              {plantasEter.length ? (
                <div className="mt-3 border-t border-borde pt-2">
                  <button
                    type="button"
                    aria-expanded={eterAbierto}
                    aria-controls="lista-eter"
                    onClick={() => {
                      if (eterAbierto && esNivelEter(nivel)) setNivel('todos')
                      setVerEter(!eterAbierto)
                    }}
                    className={`fila ${eterAbierto ? 'text-acento' : 'text-texto-suave'}`}
                  >
                    <span className="w-9 shrink-0 font-mono text-etiqueta text-acento">ÉTER</span>
                    <span className="min-w-0 flex-1 truncate">Éter oscuro</span>
                    <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" className={`shrink-0 transition-transform duration-180 ${eterAbierto ? 'rotate-180' : ''}`} />
                  </button>
                  {eterAbierto ? (
                    <ul id="lista-eter" className="mt-0.5 space-y-0.5">
                      {plantasEter.map((n) => <FilaPlanta key={n.id} n={n} sel={nivel === n.id} onElegir={setNivel} />)}
                    </ul>
                  ) : null}
                </div>
              ) : null}
            </section>

            <section aria-labelledby="titulo-capas">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h2 id="titulo-capas" className="rotulo text-titulo text-texto">Capas</h2>
                <div className="flex items-center">
                  <button type="button" className="btn btn-fantasma text-etiqueta" onClick={() => setTodasCapas(true)}>Todas</button>
                  <button type="button" className="btn btn-fantasma text-etiqueta" onClick={() => setTodasCapas(false)}>Ninguna</button>
                </div>
              </div>
              <ul className="space-y-0.5">
                {CAPAS.map((c) => {
                  const activa = !!capas[c.id]
                  return (
                    <li key={c.id} className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-pressed={activa}
                        onClick={() => toggleCapa(c.id)}
                        title={c.nombre}
                        className="fila min-w-0 flex-1"
                      >
                        <span
                          aria-hidden="true"
                          className="size-2.5 shrink-0 rounded-xs border"
                          style={{ borderColor: c.color, backgroundColor: activa ? c.color : 'transparent' }}
                        />
                        <IconoCapa capa={c.id} className={`shrink-0 ${activa ? '' : 'text-texto-tenue'}`} style={activa ? { color: c.color } : undefined} />
                        <span className={`min-w-0 flex-1 truncate ${activa ? 'text-texto' : 'text-texto-tenue'}`}>{c.nombre}</span>
                        <span className="shrink-0 font-mono text-etiqueta text-texto-tenue">{conteo[c.id] || 0}</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-fantasma shrink-0 px-2 text-etiqueta"
                        aria-label={`Mostrar solo ${c.nombre}`}
                        onClick={() => soloCapa(c.id)}
                      >
                        Solo
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          </>
        )}
      </div>

      <p className="shrink-0 border-t border-borde px-4 py-3 text-etiqueta text-texto-tenue">
        Guía no oficial hecha por fans. No afiliada a Activision ni Treyarch.
      </p>
    </aside>
  )
}

// Fila de una planta (mundo real o Éter oscuro)
function FilaPlanta({ n, sel, onElegir }) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={sel}
        onClick={() => onElegir(n.id)}
        className={`fila ${sel ? 'border-acento-linea bg-acento-velo' : ''}`}
      >
        <span className={`w-9 shrink-0 font-mono text-etiqueta ${sel ? 'text-acento' : 'text-texto-tenue'}`}>{n.codigo}</span>
        <span className={`min-w-0 flex-1 truncate ${sel ? 'text-texto' : 'text-texto-suave'}`}>{n.nombre}</span>
      </button>
    </li>
  )
}
