import { memo, useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { CAPA_POR_ID } from '../../data/capas.js'
import { poiVisible } from '../../store/useAtlas.js'
import { TIEMPO, desplazamientoNivel, estadoNivel } from './constantes.js'
import { puertasDeZona } from './geometria.js'
import { CtxPlanta, aplicarFundido, crearMateriales } from './modelos/contexto.js'
import Modelo from './modelos/Modelo.jsx'
import DetallesPlanta from './modelos/Detalles.jsx'
import Zona from './Zona.jsx'
import LineasPoi from './LineasPoi.jsx'

// Una planta del mapa: sus zonas con volumen, los modelos de máquinas, los hitos y las líneas al suelo.
// El grupo se desplaza en vertical (vista explosionada) con una interpolación suave.
// Los modelos y hitos comparten materiales y se funden juntos: en una planta «tenue» se ocultan.
function Planta({ datos, nivel, nivelActivo, capas, poiId, zonaResaltadaId, destello, reducido, registro, sombras }) {
  const invalidate = useThree((s) => s.invalidate)
  const grupo = useRef(null)
  const objetos = useRef(null)
  const estado = estadoNivel(nivel.id, nivelActivo)
  const objetivoY = desplazamientoNivel(datos, nivel.id, nivelActivo)
  const meta = useRef(objetivoY)
  const yInicial = useRef(objetivoY).current // constante: la altura real la mueve useFrame

  // Fundido de modelos e hitos (1 = visibles, 0 = ocultos) y materiales compartidos de la planta
  const metaFundido = estado === 'tenue' || estado === 'oculta' ? 0 : 1
  const metaF = useRef(metaFundido)
  const fade = useRef(metaFundido)
  const aplicado = useRef(metaFundido)
  const ctx = useMemo(() => {
    const m = crearMateriales(fade.current)
    return { ...m, fade, extra: new Set(), sombras }
  }, [sombras])
  useEffect(() => () => { ctx.cuerpo.dispose(); ctx.luz.dispose() }, [ctx])

  useEffect(() => {
    meta.current = objetivoY
    metaF.current = metaFundido
    invalidate()
  }, [objetivoY, metaFundido, invalidate])

  // El proyector de pines necesita la altura actual de la planta
  useEffect(() => {
    registro.niveles[nivel.id] = yInicial
    return () => { delete registro.niveles[nivel.id] }
  }, [registro, nivel.id, yInicial])

  useFrame((state, dt) => {
    const g = grupo.current
    if (!g) return
    const k = 1 - Math.exp(-dt / (TIEMPO.capaPlanta / 3))
    const d = meta.current - g.position.y
    if (reducido || Math.abs(d) < 0.002) g.position.y = meta.current
    else {
      g.position.y += d * k
      state.invalidate()
    }
    registro.niveles[nivel.id] = g.position.y

    const df = metaF.current - fade.current
    if (reducido || Math.abs(df) < 0.01) fade.current = metaF.current
    else { fade.current += df * k; state.invalidate() }
    if (fade.current !== aplicado.current) {
      aplicado.current = fade.current
      aplicarFundido(ctx.cuerpo, fade.current)
      aplicarFundido(ctx.luz, fade.current)
      for (const m of ctx.extra) aplicarFundido(m, fade.current)
      if (objetos.current) objetos.current.visible = fade.current > 0.02
    }
  })

  const zonas = datos.zonasPorNivel[nivel.id]
  const todos = datos.poisPorNivel[nivel.id]
  const detalles = datos.detallesPorNivel[nivel.id]
  const visibles = useMemo(
    () => todos.filter((p) => poiVisible(p, { nivel: nivelActivo, capas })),
    [todos, nivelActivo, capas]
  )
  // Puertas de cada zona (declaradas o deducidas de las zonas vecinas de la planta)
  const puertas = useMemo(() => Object.fromEntries(zonas.map((z) => [z.id, puertasDeZona(z, zonas)])), [zonas])

  return (
    <CtxPlanta.Provider value={ctx}>
      <group ref={grupo} position-y={yInicial} visible={estado !== 'oculta'}>
        {zonas.map((z) => (
          <Zona
            key={z.id}
            zona={z}
            nivelY={nivel.y}
            color={nivel.color}
            estado={estado}
            resaltada={z.id === zonaResaltadaId}
            destello={destello}
            reducido={reducido}
            puertas={puertas[z.id]}
            sombras={sombras}
          />
        ))}
        <group ref={objetos} position-y={nivel.y} visible={metaFundido > 0.02}>
          {detalles.length > 0 && <DetallesPlanta detalles={detalles} datos={datos} nivelId={nivel.id} registro={registro} />}
          {visibles.map((p) => (
            <Modelo
              key={p.id}
              poi={p}
              capaColor={CAPA_POR_ID[p.categoria]?.color || '#c9ccd1'}
              seleccionado={p.id === poiId}
              reducido={reducido}
            />
          ))}
        </group>
        <LineasPoi pois={visibles} sueloY={nivel.y} />
      </group>
    </CtxPlanta.Provider>
  )
}

export default memo(Planta)
