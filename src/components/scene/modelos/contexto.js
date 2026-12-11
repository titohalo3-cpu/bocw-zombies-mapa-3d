// Contexto de una planta para sus modelos e hitos: materiales compartidos y fundido.
// Lo crea <Planta> y lo consumen <Modelo> y <DetallesPlanta>.
import { createContext } from 'react'
import { Color, MeshBasicMaterial, MeshStandardMaterial } from 'three'

export const CtxPlanta = createContext(null)

// Materiales comunes de una planta: cuerpo (con luces, color por vértice) y luz (sin luces)
export function crearMateriales(opacidad) {
  const cuerpo = new MeshStandardMaterial({
    vertexColors: true, flatShading: true, roughness: 0.85, metalness: 0.05, transparent: true, opacity: opacidad,
    depthWrite: opacidad > 0.5
  })
  const luz = new MeshBasicMaterial({ vertexColors: true, color: new Color('#ffffff'), transparent: true, opacity: opacidad, depthWrite: opacidad > 0.5 })
  return { cuerpo, luz }
}

// Aplica el fundido (0 = apagada, 1 = plena) a un material
export function aplicarFundido(m, f) {
  m.opacity = f
  m.depthWrite = f > 0.5
}
