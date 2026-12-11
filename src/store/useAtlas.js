import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { CAPAS } from '../data/capas.js'
import { MAPAS, MAPA_POR_ID } from '../data/maps/index.js'

// Plantas del Éter oscuro (nivel.eter): fuera de «Todas las plantas»; solo se ven al elegirlas
export const NIVELES_ETER = new Set(MAPAS.flatMap((m) => m.niveles.filter((n) => n.eter).map((n) => n.id)))
export const esNivelEter = (id) => NIVELES_ETER.has(id)

const esObjeto = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

// Normaliza el progreso guardado a { mapaId: { 'guia/paso': true } } y descarta lo demás
function limpiarProgreso(p) {
  if (!esObjeto(p)) return {}
  const limpio = {}
  for (const [mapaId, pasos] of Object.entries(p)) {
    if (!MAPA_POR_ID[mapaId] || !esObjeto(pasos)) continue
    limpio[mapaId] = Object.fromEntries(Object.entries(pasos).filter(([, v]) => v === true))
  }
  return limpio
}

// localStorage puede fallar (modo privado, cuota llena): sin persistencia, pero la app sigue
const almacenSeguro = {
  getItem: (k) => { try { return localStorage.getItem(k) } catch { return null } },
  setItem: (k, v) => { try { localStorage.setItem(k, v) } catch { /* sin persistencia */ } },
  removeItem: (k) => { try { localStorage.removeItem(k) } catch { /* nada */ } }
}

const todasLasCapas = (valor) => Object.fromEntries(CAPAS.map((c) => [c.id, valor]))

// Estado global de la app. Contrato compartido entre UI (components/ui) y escena (components/scene).
export const useAtlas = create(
  persist(
    (set, get) => ({
      mapaId: MAPAS[0].id,
      nivel: 'todos',                 // 'todos' o id de un nivel del mapa activo
      capas: todasLasCapas(true),     // { [capaId]: boolean }
      poiId: null,                    // POI seleccionado (abre ficha y enfoca la cámara)
      enfoque: 0,                     // contador: sube en cada seleccionarPoi para re-enfocar el mismo POI
      guiaId: null,                   // guía abierta en el panel
      progreso: {},                   // { [mapaId]: { [`${guiaId}/${pasoId}`]: true } }
      loadoutsAbierto: false,         // ventana flotante de loadouts (no se persiste)
      panelMovil: null,               // 'filtros' | 'guia' | null (solo < lg)

      setMapa: (mapaId) => set({ mapaId, nivel: 'todos', poiId: null, guiaId: null }),
      setNivel: (nivel) => set({ nivel }),
      toggleCapa: (id) => set((s) => ({ capas: { ...s.capas, [id]: !s.capas[id] } })),
      setTodasCapas: (valor) => set({ capas: todasLasCapas(valor) }),
      soloCapa: (id) => set({ capas: { ...todasLasCapas(false), [id]: true } }),
      seleccionarPoi: (poiId) => {
        if (!poiId) return set({ poiId: null })
        const poi = MAPA_POR_ID[get().mapaId]?.pois.find((p) => p.id === poiId)
        if (!poi) return
        // al enfocar un POI se asegura de que su capa y su nivel estén visibles
        set((s) => ({
          poiId,
          enfoque: s.enfoque + 1,
          capas: { ...s.capas, [poi.categoria]: true },
          nivel: s.nivel === poi.nivel || (s.nivel === 'todos' && !esNivelEter(poi.nivel)) ? s.nivel : poi.nivel
        }))
      },
      setGuia: (guiaId) => set({ guiaId }),
      togglePaso: (guiaId, pasoId) =>
        set((s) => {
          const clave = `${guiaId}/${pasoId}`
          const delMapa = { ...(s.progreso[s.mapaId] || {}) }
          if (delMapa[clave]) delete delMapa[clave]
          else delMapa[clave] = true
          return { progreso: { ...s.progreso, [s.mapaId]: delMapa } }
        }),
      reiniciarGuia: (guiaId) =>
        set((s) => {
          const delMapa = Object.fromEntries(
            Object.entries(s.progreso[s.mapaId] || {}).filter(([k]) => !k.startsWith(`${guiaId}/`))
          )
          return { progreso: { ...s.progreso, [s.mapaId]: delMapa } }
        }),
      setPanelMovil: (panelMovil) => set({ panelMovil }),
      setLoadouts: (loadoutsAbierto) => set({ loadoutsAbierto })
    }),
    {
      name: 'aether-atlas',
      version: 1,
      storage: createJSONStorage(() => almacenSeguro),
      migrate: (s) => s,
      partialize: (s) => ({ mapaId: s.mapaId, capas: s.capas, progreso: s.progreso }),
      // si cambian los mapas o las capas, se descarta lo guardado que ya no existe
      merge: (guardado, actual) => {
        const g = esObjeto(guardado) ? guardado : {}
        const capasG = esObjeto(g.capas) ? g.capas : {}
        return {
          ...actual,
          mapaId: MAPA_POR_ID[g.mapaId] ? g.mapaId : actual.mapaId,
          capas: { ...actual.capas, ...Object.fromEntries(Object.entries(capasG).filter(([k]) => k in actual.capas).map(([k, v]) => [k, !!v])) },
          progreso: limpiarProgreso(g.progreso)
        }
      }
    }
  )
)

// Selectores de conveniencia
export const useMapaActivo = () => useAtlas((s) => MAPA_POR_ID[s.mapaId])
export const poiVisible = (poi, { nivel, capas }) =>
  capas[poi.categoria] && (nivel === 'todos' ? !esNivelEter(poi.nivel) : poi.nivel === nivel)
