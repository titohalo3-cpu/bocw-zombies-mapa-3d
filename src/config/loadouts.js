// Proyecto externo de loadouts que se abre en la ventana flotante.
// Pendiente: rellenar cuando haya enlace. Con `url` vacío la ventana muestra un aviso.
// - url:      web publicada que se incrusta (GitHub Pages, Vercel…). Su dominio se añade solo a la CSP (vite.config.js).
// - repo:     repositorio de GitHub del autor (se enlaza en el pie).
// - autor:    nombre o usuario del autor, para la atribución.
// - licencia: licencia del repositorio (MIT, Apache-2.0…). Sin licencia, solo enlazar/incrustar su web, no copiar código.
export const LOADOUTS = {
  url: '',
  repo: '',
  autor: '',
  licencia: ''
}

// Origen de la web incrustada, o null si no hay enlace válido (solo https)
export function origenLoadouts() {
  try {
    const u = new URL(LOADOUTS.url)
    return u.protocol === 'https:' ? u.origin : null
  } catch {
    return null
  }
}
