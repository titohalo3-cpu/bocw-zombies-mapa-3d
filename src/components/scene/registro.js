// Registro compartido entre la capa HTML (pines y etiquetas, DOM normal de React)
// y el <Proyector> que vive dentro del <Canvas>. Es un objeto mutable a propósito:
// se lee en useFrame sin provocar renders.
//
// items:   Map clave → { el, x, y, z, nivel, base, visible, sx, sy, zi }
// niveles: { [nivelId]: desplazamiento vertical actual } (vista explosionada, lo escribe <Planta>)
// anillo:  elemento DOM del anillo del marcador seleccionado (lo anima <Proyector>)
// invalidar: función para pedir un fotograma (frameloop="demand")
export function crearRegistro() {
  return { items: new Map(), niveles: {}, anillo: null, invalidar: null }
}
