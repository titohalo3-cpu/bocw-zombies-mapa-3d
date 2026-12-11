// Capas de puntos de interés. El id es el valor de `categoria` en cada POI.
// `icono` es la clave del mapa ICONOS de src/components/IconoCapa.jsx.
// `color` lo usan la escena 3D (marcadores) y la UI (chips de filtro).
export const CAPAS = [
  { id: 'ee',       nombre: 'Easter Egg',         icono: 'orbita', color: '#b26bff' },
  { id: 'ventaja',  nombre: 'Ventajas',           icono: 'matraz', color: '#4fd1a5' },
  { id: 'arma',     nombre: 'Armas de pared',     icono: 'mira', color: '#e8c35a' },
  { id: 'caja',     nombre: 'Caja misteriosa',    icono: 'caja', color: '#5aa9e8' },
  { id: 'servicio', nombre: 'Pack-a-Punch y mesas', icono: 'llave', color: '#ff8a4c' },
  { id: 'trampa',   nombre: 'Trampas',            icono: 'rayo', color: '#ff5a6a' },
  { id: 'intel',    nombre: 'Intel',              icono: 'documento', color: '#c9ccd1' }
]

export const CAPA_POR_ID = Object.fromEntries(CAPAS.map((c) => [c.id, c]))
