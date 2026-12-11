// Registro de mapas. Cada archivo exporta por defecto un objeto con el esquema
// descrito en CLAUDE.md («Esquema de datos de un mapa»).
import dieMaschine from './die-maschine.js'
import firebaseZ from './firebase-z.js'
import mauerDerToten from './mauer-der-toten.js'
import forsaken from './forsaken.js'

export const MAPAS = [dieMaschine, firebaseZ, mauerDerToten, forsaken]
export const MAPA_POR_ID = Object.fromEntries(MAPAS.map((m) => [m.id, m]))
