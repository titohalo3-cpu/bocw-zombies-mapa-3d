// Die Maschine (Black Ops Cold War, lanzamiento). Maqueta aproximada vista desde arriba (norte = -z).
// Distribución calcada a ojo de los mapas de superficie y subsuelo de Tracker Network (mismo encuadre):
// Crash Site con el avión al norte, las ruinas de Nacht der Untoten en el centro (Omega Outpost y Living
// Room en L, con planta alta y azotea), Pond al oeste y el Yard al sureste. Bajo tierra, el túnel en
// diagonal une Crash Site con Pond; de él salen Control Room, Medical Bay (bajo Crash Site), Weapons Lab
// (oeste) y el Particle Accelerator (sureste), con Main Power y su salida al Yard en el extremo.
// Escala aproximada: 1 unidad ≈ 5 píxeles de esos mapas. Las posiciones dentro de cada sala son orientativas.
// Las plantas «Éter oscuro» son copias simplificadas para situar lo que solo aparece allí.
// Fuentes: Tracker Network (guía y mapas de Die Maschine), Call of Duty Wiki, Nazi Zombies Wiki,
// codzombified.blogspot.com (planos por zonas), PowerPyx y GINX. Textos redactados con palabras propias.
export default {
  id: 'die-maschine',
  nombre: 'Die Maschine',
  lugar: 'Projekt Endstation, Morasko (Polonia), 1983',
  terreno: 'bosque', // base de la maqueta: claro de bosque polaco
  resumen:
    'Instalación nazi abandonada donde un acelerador de partículas abrió una brecha al Éter oscuro. Se empieza en el Yard, junto a las ruinas de Nacht der Untoten, y se baja a los laboratorios para reactivar el ciclotrón, forjar el Pack-a-Punch y, al final, cerrar la brecha con ayuda de Orlov.',

  niveles: [
    { id: 'eter-subterraneo', nombre: 'Éter oscuro: instalación', y: -18, eter: true },
    { id: 'eter-oscuro', nombre: 'Éter oscuro: superficie', y: -12, eter: true },
    { id: 'subterraneo', nombre: 'Instalación subterránea', y: -6 },
    { id: 'planta-baja', nombre: 'Superficie y planta baja', y: 0 },
    { id: 'superior', nombre: 'Planta alta de las ruinas', y: 6 },
    { id: 'azotea', nombre: 'Azotea de las ruinas (Penthouse)', y: 10 }
  ],

  zonas: [
    // Superficie
    { id: 'yard', nombre: 'Yard (patio de inicio)', nivel: 'planta-baja', tipo: 'exterior', pos: [24, 21.5], tam: [28, 33], alto: 2.5 },
    { id: 'omega-outpost', nombre: 'Omega Outpost (sala original de Nacht)', nivel: 'planta-baja', tipo: 'interior', pos: [14, 0.5], tam: [24, 9], alto: 4, puertas: [{ lado: 's', en: 0.67, ancho: 4 }, { lado: 's', en: 0.17, ancho: 3.2 }, { lado: 'n', en: 0.5, ancho: 4 }, { lado: 'o', en: 0.72, ancho: 2 }, { lado: 'o', en: 0.22, ancho: 2 }] },
    { id: 'living-room', nombre: 'Living Room', nivel: 'planta-baja', tipo: 'interior', pos: [6, 19.5], tam: [8, 29], alto: 4, puertas: [{ lado: 'e', en: 0.5, ancho: 4 }, { lado: 'n', en: 0.5, ancho: 3.2 }, { lado: 'o', en: 0.29, ancho: 4 }] },
    { id: 'crash-site', nombre: 'Crash Site', nivel: 'planta-baja', tipo: 'exterior', pos: [12, -16], tam: [48, 24], alto: 2.5 },
    { id: 'crash-site-norte', nombre: 'Crash Site: claro norte', nivel: 'planta-baja', tipo: 'exterior', pos: [22, -33.5], tam: [26, 11], alto: 2 },
    { id: 'pond', nombre: 'Pond', nivel: 'planta-baja', tipo: 'exterior', pos: [-20, 11], tam: [44, 22], alto: 2 },
    { id: 'paso-hongo', nombre: 'Camino del árbol (Pond – Crash Site)', nivel: 'planta-baja', tipo: 'exterior', pos: [-2, -2], tam: [8, 4], alto: 2 },
    // Planta alta y azotea de las ruinas de Nacht
    { id: 'mezzanine', nombre: 'Mezzanine', nivel: 'superior', tipo: 'interior', pos: [6, 8], tam: [8, 24], alto: 3, puertas: [{ lado: 'e', en: 0.19, ancho: 3.6 }] },
    { id: 'bedroom', nombre: 'Bedroom', nivel: 'superior', tipo: 'interior', pos: [18, 0.5], tam: [16, 9], alto: 3, puertas: [{ lado: 'o', en: 0.5, ancho: 3.6 }, { lado: 'n', en: 0.85, ancho: 2 }] },
    { id: 'penthouse', nombre: 'Penthouse (azotea)', nivel: 'azotea', tipo: 'patio', pos: [11, 0.5], tam: [18, 9], alto: 1 },
    // Instalación subterránea
    { id: 'tunnel-crash', nombre: 'Tunnel: rampa de Crash Site', nivel: 'subterraneo', tipo: 'tunel', pos: [-10, -24], tam: [8, 10], alto: 3, puertas: [{ lado: 'n', en: 0.5, ancho: 3 }, { lado: 's', en: 0.13, ancho: 2 }, { lado: 's', en: 0.63, ancho: 2.4 }] },
    { id: 'tunnel', nombre: 'Tunnel', nivel: 'subterraneo', tipo: 'tunel', pos: [-18, -14.5], tam: [12, 9], alto: 3, puertas: [{ lado: 'n', en: 0.92, ancho: 2 }, { lado: 's', en: 0.08, ancho: 2 }, { lado: 'e', en: 0.5, ancho: 3.6 }] },
    { id: 'tunnel-pond', nombre: 'Tunnel: rampa de Pond', nivel: 'subterraneo', tipo: 'tunel', pos: [-28, -4], tam: [12, 12], alto: 3, puertas: [{ lado: 'n', en: 0.92, ancho: 2 }, { lado: 's', en: 0.4, ancho: 3 }] },
    { id: 'control-room-pasillo', nombre: 'Control Room: pasillo', nivel: 'subterraneo', tipo: 'interior', pos: [-6, -13], tam: [12, 12], alto: 3.5, puertas: [{ lado: 'o', en: 0.38, ancho: 3.6 }, { lado: 'n', en: 0.25, ancho: 2.4 }, { lado: 's', en: 0.71, ancho: 2.8 }, { lado: 'e', en: 0.42, ancho: 4 }] },
    { id: 'control-room', nombre: 'Control Room (sala de Trials)', nivel: 'subterraneo', tipo: 'interior', pos: [-0.5, 1], tam: [13, 16], alto: 4, puertas: [{ lado: 'n', en: 0.27, ancho: 2.8 }, { lado: 'o', en: 0.78, ancho: 2.8 }, { lado: 'e', en: 0.66, ancho: 4 }, { lado: 's', en: 0.5, ancho: 4 }] },
    { id: 'medical-bay', nombre: 'Medical Bay', nivel: 'subterraneo', tipo: 'interior', pos: [12, -17.5], tam: [24, 17], alto: 5, puertas: [{ lado: 'o', en: 0.71, ancho: 4 }, { lado: 's', en: 0.71, ancho: 3.2 }] },
    { id: 'medical-escalera', nombre: 'Medical Bay: escalera al acelerador', nivel: 'subterraneo', tipo: 'interior', pos: [17, -5.5], tam: [8, 7], alto: 4, puertas: [{ lado: 'n', en: 0.5, ancho: 3.2 }, { lado: 's', en: 0.5, ancho: 3.2 }] },
    { id: 'weapons-lab', nombre: 'Weapons Lab', nivel: 'subterraneo', tipo: 'interior', pos: [-20.5, 11.5], tam: [27, 19], alto: 4, puertas: [{ lado: 'e', en: 0.18, ancho: 2.8 }, { lado: 'e', en: 0.68, ancho: 4 }] },
    { id: 'pa-anillo-norte', nombre: 'Particle Accelerator: acceso norte', nivel: 'subterraneo', tipo: 'interior', pos: [17, 3.5], tam: [22, 11], alto: 4, puertas: [{ lado: 'o', en: 0.5, ancho: 4 }, { lado: 'n', en: 0.5, ancho: 3.2 }, { lado: 's', en: 0.5, ancho: 4 }] },
    { id: 'particle-accelerator', nombre: 'Particle Accelerator', nivel: 'subterraneo', tipo: 'interior', pos: [10.5, 24.5], tam: [35, 31], alto: 5, puertas: [{ lado: 'n', en: 0.19, ancho: 4 }, { lado: 'n', en: 0.69, ancho: 4 }, { lado: 'o', en: 0.19, ancho: 4 }, { lado: 'e', en: 0.65, ancho: 4 }] },
    { id: 'main-power', nombre: 'Main Power', nivel: 'subterraneo', tipo: 'interior', pos: [35, 29], tam: [14, 14], alto: 4, puertas: [{ lado: 'o', en: 0.5, ancho: 4 }, { lado: 'e', en: 0.8, ancho: 3 }] },
    // Éter oscuro (copias simplificadas de la superficie y del acelerador)
    { id: 'eter-superficie', nombre: 'Éter oscuro: Crash Site', nivel: 'eter-oscuro', tipo: 'exterior', pos: [12, -21.5], tam: [48, 35], alto: 1.5 },
    { id: 'eter-pond', nombre: 'Éter oscuro: Pond', nivel: 'eter-oscuro', tipo: 'exterior', pos: [-20, 9], tam: [44, 26], alto: 1.5 },
    { id: 'eter-ruinas-yard', nombre: 'Éter oscuro: ruinas y Yard', nivel: 'eter-oscuro', tipo: 'exterior', pos: [20, 17], tam: [36, 42], alto: 1.5 },
    { id: 'eter-instalacion', nombre: 'Éter oscuro: Particle Accelerator', nivel: 'eter-subterraneo', tipo: 'interior', pos: [10.5, 19], tam: [35, 42], alto: 2.5 }
  ],

  pois: [
    // Ventajas (colores propios de la maqueta, no los del juego)
    { id: 'ventaja-juggernog', nombre: 'Juggernog', categoria: 'ventaja', nivel: 'planta-baja', pos: [2.6, 1.2, -27.4], rot: 0, color: '#e0525e', descripcion: 'Crash Site, en la parte oeste, cerca de la boca del túnel y del ala del avión. Funciona con generador propio, así que se puede comprar sin haber dado la corriente.' },
    { id: 'ventaja-quick-revive', nombre: 'Quick Revive', categoria: 'ventaja', nivel: 'planta-baja', pos: [-28, 1.2, 21.4], rot: 180, color: '#4aa3df', descripcion: 'En el lado sur de Pond. También va con generador. La exfiltración final del Easter Egg pasa justo por aquí.' },
    { id: 'ventaja-stamin-up', nombre: 'Stamin-Up', categoria: 'ventaja', nivel: 'superior', pos: [25.4, 7.2, 1], rot: -90, color: '#f0a73a', descripcion: 'Bedroom, en el extremo este de la planta alta de las ruinas, junto al escombro que da a Crash Site. Funciona sin corriente.' },
    { id: 'ventaja-speed-cola', nombre: 'Speed Cola', categoria: 'ventaja', nivel: 'subterraneo', pos: [0.6, -4.8, -23], rot: 90, color: '#7bd34f', descripcion: 'Medical Bay, frente a la cámara de Der Wechsler. Necesita la corriente. Mirándola se identifican las patas de Der Wechsler en el paso del Easter Egg. Posición en la sala aproximada.' },
    { id: 'ventaja-deadshot', nombre: 'Deadshot Daiquiri', categoria: 'ventaja', nivel: 'subterraneo', pos: [-16.6, -4.8, 20.4], rot: 180, color: '#8a6cf0', descripcion: 'Planta baja del Weapons Lab, junto a la bomba suspendida. A su derecha está la estación de gas que se usa para la mejora NOVA-5 del D.I.E.' },
    { id: 'ventaja-elemental-pop', nombre: 'Elemental Pop', categoria: 'ventaja', nivel: 'subterraneo', pos: [31, -4.8, 22.6], rot: 0, color: '#ff6fb5', descripcion: 'Main Power, la sala del interruptor en el extremo sureste del acelerador. Da a cada bala una pequeña probabilidad de aplicar un efecto de munición aleatorio. Cerca suele abrirse el portal al Éter oscuro para las piezas del Aetherscope.' },
    { id: 'ventaja-wunderfizz', nombre: 'Der Wunderfizz', categoria: 'ventaja', nivel: 'azotea', pos: [2.6, 11.2, 0.5], rot: 90, color: '#46d9d0', descripcion: 'En el Penthouse, la azotea de las ruinas de Nacht. Da una ventaja aleatoria por 1500 puntos; con las actualizaciones incluye Tombstone, Mule Kick, Death Perception y PhD Slider.' },

    // Armas de pared (posición en el muro aproximada)
    { id: 'arma-1911', nombre: '1911 (poco común)', categoria: 'arma', nivel: 'planta-baja', pos: [6, 1.2, -3.4], rot: 0, descripcion: '750 puntos. Omega Outpost, la antigua sala de inicio de Nacht der Untoten.' },
    { id: 'arma-hauer-77', nombre: 'Hauer 77 (poco común)', categoria: 'arma', nivel: 'planta-baja', pos: [9.4, 1.2, 14], rot: -90, descripcion: '1000 puntos. Living Room. Escopeta muy útil en las primeras rondas.' },
    { id: 'arma-mp5', nombre: 'MP5 (poco común)', categoria: 'arma', nivel: 'superior', pos: [14, 7.2, 4.4], rot: 180, descripcion: '1250 puntos. Bedroom, en la planta alta.' },
    { id: 'arma-m16', nombre: 'M16 (poco común)', categoria: 'arma', nivel: 'planta-baja', pos: [-41.4, 1.2, 6], rot: 90, descripcion: '1500 puntos. Pond, en su extremo oeste.' },
    { id: 'arma-diamatti', nombre: 'Diamatti (poco común)', categoria: 'arma', nivel: 'superior', pos: [2.6, 7.2, 12], rot: 90, descripcion: '1750 puntos. Mezzanine, en la planta alta de las ruinas.' },
    { id: 'arma-xm4', nombre: 'XM4 (poco común)', categoria: 'arma', nivel: 'subterraneo', pos: [-20, -4.8, -18.4], rot: 0, descripcion: '1750 puntos. En el túnel que baja de Crash Site y de Pond a la instalación; en el mismo tramo hay una mesa de fabricación.' },
    { id: 'arma-rpd', nombre: 'RPD (poco común)', categoria: 'arma', nivel: 'subterraneo', pos: [-28, -4.8, 2.6], rot: 0, descripcion: '2250 puntos. Weapons Lab.' },
    { id: 'arma-gallo', nombre: 'Gallo SA12 (rara)', categoria: 'arma', nivel: 'planta-baja', pos: [8, 1.2, -4.6], rot: 180, descripcion: '2000 puntos. Crash Site. En la maqueta se pone en la pared trasera de las ruinas: posición aproximada.' },
    { id: 'arma-ak74u', nombre: 'AK-74u (rara)', categoria: 'arma', nivel: 'subterraneo', pos: [-6.4, -4.8, -3], rot: 90, descripcion: '2250 puntos. Control Room.' },
    { id: 'arma-type-63', nombre: 'Type 63 (rara)', categoria: 'arma', nivel: 'subterraneo', pos: [12, -4.8, -25.4], rot: 0, descripcion: '2500 puntos. Medical Bay.' },
    { id: 'arma-krig-6', nombre: 'Krig 6 (rara)', categoria: 'arma', nivel: 'subterraneo', pos: [17, -4.8, 14.6], rot: 180, descripcion: '2750 puntos. Planta baja del Particle Accelerator, junto a la mesa de fabricación del centro (bajo el Pack-a-Punch).' },
    { id: 'arma-lw3-tundra', nombre: 'LW3-Tundra (épica)', categoria: 'arma', nivel: 'subterraneo', pos: [36, -4.8, 22.6], rot: 0, descripcion: '4000 puntos. Main Power, junto al interruptor. La única arma de pared épica del mapa.' },

    // Caja misteriosa
    { id: 'caja-crash-site', nombre: 'Caja misteriosa: Crash Site', categoria: 'caja', nivel: 'planta-baja', pos: [9, 1.2, -26.5], rot: 0, descripcion: '950 puntos por tirada. Posible ubicación inicial, al norte de Crash Site, cerca de Juggernog.' },
    { id: 'caja-pond', nombre: 'Caja misteriosa: Pond', categoria: 'caja', nivel: 'planta-baja', pos: [-16, 1.2, 10], descripcion: '950 puntos. Posible ubicación inicial, en el centro de Pond, entre las rocas.' },
    { id: 'caja-omega-outpost', nombre: 'Caja misteriosa: Omega Outpost', categoria: 'caja', nivel: 'planta-baja', pos: [3, 1.2, 1], rot: 90, descripcion: '950 puntos. En el mismo sitio que la caja original de Nacht der Untoten.' },
    { id: 'caja-yard', nombre: 'Caja misteriosa: Yard', categoria: 'caja', nivel: 'planta-baja', pos: [24, 1.2, 14], descripcion: '950 puntos. En el patio de inicio.' },
    { id: 'caja-particle-accelerator', nombre: 'Caja misteriosa: Particle Accelerator', categoria: 'caja', nivel: 'subterraneo', pos: [17.5, -4.8, 26], descripcion: '950 puntos. Planta baja de la sala del ciclotrón.' },
    { id: 'caja-weapons-lab', nombre: 'Caja misteriosa: Weapons Lab', categoria: 'caja', nivel: 'subterraneo', pos: [-21, -4.8, 15], descripcion: '950 puntos. En el laboratorio de armas.' },
    { id: 'caja-medical-bay', nombre: 'Caja misteriosa: Medical Bay', categoria: 'caja', nivel: 'subterraneo', pos: [20, -4.8, -21], descripcion: '950 puntos. En la enfermería.' },

    // Pack-a-Punch y mesas
    { id: 'servicio-pap', nombre: 'Pack-a-Punch', categoria: 'servicio', nivel: 'subterraneo', modelo: 'pap', rot: 180, pos: [17, -4.8, 19], descripcion: 'En el centro del Particle Accelerator, sobre la plataforma elevada rodeada por el anillo del ciclotrón (se sube por escaleras desde la planta baja). Hay que forjarlo con la pieza traída del Éter oscuro (logro «Heavy Metal»). Aquí empieza también la pelea final junto a Orlov.' },
    { id: 'servicio-energia', nombre: 'Interruptor de la corriente', categoria: 'servicio', nivel: 'subterraneo', pos: [30, -4.8, 30], rot: 90, descripcion: 'Main Power. Tras bajarlo hay que activar dos cuadros eléctricos que marca el HUD para reactivar el ciclotrón. Al dar la corriente se abre la puerta que sube al Yard.' },
    { id: 'servicio-arsenal', nombre: 'Arsenal', categoria: 'servicio', nivel: 'subterraneo', modelo: 'arsenal', rot: 0, pos: [9, -4.8, -1.4], descripcion: 'En el acceso norte del Particle Accelerator, cerca de la puerta que viene de Medical Bay (según el plano de codzombified). Sube la rareza del arma y aplica mods de munición con chatarra.' },
    { id: 'servicio-mesa-yard', nombre: 'Mesa de fabricación', categoria: 'servicio', nivel: 'planta-baja', pos: [12, 1.2, 7], rot: 90, descripcion: 'En la esquina noroeste del Yard, junto a las escaleras. Fabrica letales, tácticos, armaduras y rachas con chatarra.' },
    { id: 'servicio-trials', nombre: 'Máquina de Trials', categoria: 'servicio', nivel: 'subterraneo', pos: [2, -4.8, 6], rot: 180, descripcion: 'Control Room (sala de recompensas, la de las columnas). Propone retos por rondas; la recompensa legendaria puede dar el D.I.E. o ventajas.' },

    // Trampas
    { id: 'trampa-viento-die', nombre: 'Trampa de viento del D.I.E.', categoria: 'trampa', nivel: 'planta-baja', pos: [4, 1.2, 24], descripcion: 'Living Room. Gratis pero solo tras colocar el mando del D.I.E. en el agujero de la pared. Succiona zombis; al pasar por ella pierdes algo de vida. Con 20 bajas se abre la sala del D.I.E.' },

    // Intel y coleccionables
    { id: 'intel-cinta-living-room', nombre: 'Cinta de casete 1 («Alone»)', categoria: 'intel', nivel: 'planta-baja', pos: [3, 1.2, 30], descripcion: 'Living Room, dentro de la nevera rota a la derecha del sofá.' },
    { id: 'intel-cinta-accelerator', nombre: 'Cinta de casete 2 («Alone»)', categoria: 'intel', nivel: 'subterraneo', pos: [27, -4.8, 24], descripcion: 'Particle Accelerator, en la zona bajo el Pack-a-Punch, a la derecha del todo, encima de una máquina junto a una torre manchada de sangre.' },
    { id: 'intel-cinta-medical-bay', nombre: 'Cinta de casete 3 («Alone»)', categoria: 'intel', nivel: 'subterraneo', pos: [22, -4.8, -12], descripcion: 'Medical Bay, en el estante a la derecha de los armarios de pastillas, frente al terminal. Con las tres suena «Alone».' },

    // Easter Egg
    { id: 'ee-aetherscope-antena', nombre: 'Aetherscope: antena', categoria: 'ee', nivel: 'eter-oscuro', pos: [12, -10.8, 9], descripcion: 'Solo en el Éter oscuro. En el Yard, bajo las escaleras junto a la mesa de fabricación. Al cogerla aparecen plaguehounds.' },
    { id: 'ee-aetherscope-centro', nombre: 'Aetherscope: sección central', categoria: 'ee', nivel: 'eter-oscuro', pos: [17, -10.8, -22], descripcion: 'Solo en el Éter oscuro. Encima de los restos del avión de Crash Site.' },
    { id: 'ee-aetherscope-base', nombre: 'Aetherscope: base', categoria: 'ee', nivel: 'eter-subterraneo', pos: [17, -16.8, 15], descripcion: 'Solo en el Éter oscuro. En las escaleras centrales del Particle Accelerator.' },
    { id: 'ee-mesa-aetherscope', nombre: 'Mesa del Aetherscope', categoria: 'ee', nivel: 'subterraneo', modelo: 'mesa', pos: [13, -4.8, 21], descripcion: 'Mesa de fabricación especial en la planta baja del Particle Accelerator, detrás del Pack-a-Punch. Allí se monta el Aetherscope, que permite ver las anomalías.' },
    { id: 'ee-armario-die', nombre: 'Armario del mando del D.I.E.', categoria: 'ee', nivel: 'subterraneo', pos: [-33, -4.8, 3], descripcion: 'Weapons Lab, máquina con el cristal roto en una esquina (esquina aproximada). Con la tarjeta amarilla del Megaton se abre y da el mando a distancia del D.I.E.' },
    { id: 'ee-sala-die', nombre: 'Sala cerrada del D.I.E.', categoria: 'ee', nivel: 'planta-baja', pos: [8, 1.2, 31], descripcion: 'Living Room. Por un agujero en la pared se ve el D.I.E. en manos de un esqueleto. Ahí se coloca el mando para activar la trampa de viento.' },
    { id: 'ee-hongo', nombre: 'Árbol con hongo', categoria: 'ee', nivel: 'planta-baja', pos: [-2, 1.2, -2], descripcion: 'Entre Pond y Crash Site (posición aproximada). Un ataque radiactivo de Megaton debe darle al hongo para que se vuelva morado; después gotea el líquido para la mejora Cryo-Emitter.' },
    { id: 'ee-der-wechsler', nombre: 'Der Wechsler y terminal de Vogel', categoria: 'ee', nivel: 'subterraneo', pos: [9, -4.8, -16], descripcion: 'Medical Bay. Cámara de contención con cuatro patas, su terminal y la sala de observación en el despacho de Vogel (planta alta de la enfermería). Centro de la mitad final del Easter Egg.' },
    { id: 'ee-tanque', nombre: 'Tanque averiado', categoria: 'ee', nivel: 'planta-baja', pos: [29, 1.2, 24], descripcion: 'Yard. Se golpea con la llave del Éter; tras abrirse la escotilla, un explosivo hace que dispare y derribe la rama donde estaba el agente de descontaminación.' },
    { id: 'ee-agente', nombre: 'Agente de descontaminación', categoria: 'ee', nivel: 'planta-baja', pos: [13, 1.2, -16], descripcion: 'Esfera dorada que cae delante del avión de Crash Site al derribar la rama. Mientras la llevas no puedes disparar ni golpear.' },
    { id: 'ee-foto-orlov', nombre: 'Foto de la familia de Orlov', categoria: 'ee', nivel: 'planta-baja', pos: [24, 1.2, -2.5], descripcion: 'Omega Outpost, en una mesa de la esquina tras el monólogo de Orlov. Cogerla teletransporta a todo el equipo a la pelea final: prepárate antes.' },
    { id: 'ee-caja-nova', nombre: 'Caja con enredaderas (NOVA-5)', categoria: 'ee', nivel: 'planta-baja', pos: [-1, 1.2, -18], descripcion: 'Crash Site, contra la pared que va de la cabina del avión hacia Pond (posición aproximada). Se abre con el bote de gas NOVA-5 colocado encima y disparado.' },
    { id: 'ee-caja-cryo', nombre: 'Caja encadenada (Cryo-Emitter)', categoria: 'ee', nivel: 'subterraneo', pos: [3, -4.8, -12], descripcion: 'Medical Bay, frente al portal del Éter y cerca de Speed Cola. Las cadenas se rompen al congelarlas con el matraz lleno del hongo.' },
    { id: 'ee-caja-electro', nombre: 'Caja con bombillas (Electrobolt)', categoria: 'ee', nivel: 'subterraneo', pos: [24, -4.8, 30], descripcion: 'Al fondo a la derecha, bajo el Pack-a-Punch. Se carga disparándole la energía de los tres cristales del Éter con el D.I.E. Shockwave.' },
    { id: 'ee-camion-thermo', nombre: 'Camión con caja (Thermophasic)', categoria: 'ee', nivel: 'planta-baja', pos: [-7, 1.2, 14.5], descripcion: 'Camión averiado de Pond, en su lado este. La caja de la caja de carga se abre tras usar el fusible en el cortador láser del Éter oscuro.' }
  ],

  // Hitos de la maqueta. Formas y orientaciones aproximadas; las escaleras marcan los puntos de subida o bajada.
  detalles: [
    // Superficie
    { tipo: 'avion', nivel: 'planta-baja', pos: [17, -22], tam: [16, 6], rot: 35 },
    { tipo: 'ruinas', nivel: 'planta-baja', pos: [12, -7], tam: [10, 4] },
    { tipo: 'escombros', nivel: 'planta-baja', pos: [24, -6], tam: [4, 3] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [-3, -2] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [-9, -12] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [31, -35] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [34, -12] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [-38, 17] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [35, 33] },
    { tipo: 'estanque', nivel: 'planta-baja', pos: [-25, 12], tam: [12, 7] },
    { tipo: 'escombros', nivel: 'planta-baja', pos: [-35, 9], tam: [4, 3] },
    { tipo: 'escombros', nivel: 'planta-baja', pos: [-12, 5], tam: [3, 3] },
    { tipo: 'vehiculo', nivel: 'planta-baja', pos: [-7, 12], tam: [5, 2.5], rot: 30 },
    { tipo: 'vehiculo', nivel: 'planta-baja', pos: [31, 26], tam: [5, 3], rot: 60 },
    { tipo: 'contenedor', nivel: 'planta-baja', pos: [34, 10], tam: [4, 2], rot: 90 },
    { tipo: 'barricada', nivel: 'planta-baja', pos: [37, 18], tam: [1, 4] },
    { tipo: 'torre', nivel: 'planta-baja', pos: [36, 7], alto: 4 },
    { tipo: 'torre', nivel: 'planta-baja', pos: [-40, 20], alto: 4 },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [6, 3], rot: 0, hasta: 'superior' },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [24, -5.5], rot: 180, hasta: 'superior' },
    { tipo: 'escalera', nivel: 'superior', pos: [20, -2], rot: 90, hasta: 'azotea' },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [-10, -26], rot: 180, hasta: 'subterraneo' },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [-30, 1.5], rot: 0, hasta: 'subterraneo' },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [36, 36], rot: 0, hasta: 'subterraneo' },
    // Instalación
    { tipo: 'acelerador', nivel: 'subterraneo', pos: [17, 19], tam: [22, 22] },
    { tipo: 'columnas', nivel: 'subterraneo', pos: [-0.5, 1], tam: [8, 8] },
    { tipo: 'grieta', nivel: 'subterraneo', pos: [5, -13], tam: [3, 3] },
    { tipo: 'contenedor', nivel: 'subterraneo', pos: [-30, 17], tam: [4, 2] },
    // Éter oscuro
    { tipo: 'grieta', nivel: 'eter-oscuro', pos: [20, 0], tam: [4, 4] },
    { tipo: 'avion', nivel: 'eter-oscuro', pos: [17, -22], tam: [16, 6], rot: 35 },
    { tipo: 'arbol', nivel: 'eter-oscuro', pos: [-3, -2] },
    { tipo: 'arbol', nivel: 'eter-oscuro', pos: [-30, 6] },
    { tipo: 'acelerador', nivel: 'eter-subterraneo', pos: [17, 19], tam: [22, 22] }
  ],

  guias: [
    {
      id: 'seal-the-deal',
      nombre: 'Seal the Deal (Easter Egg principal)',
      tipo: 'principal',
      descripcion:
        'Cerrar la brecha de Projekt Endstation con ayuda de Orlov. Necesitas el D.I.E. y sus cuatro mejoras. Orden basado en la wiki de Call of Duty y PowerPyx; Electrobolt y Thermophasic se desbloquean tras el paso del diario de Vogel.',
      pasos: [
        { id: 'p01', titulo: 'Da la corriente', texto: 'Abre puertas hasta la instalación, baja el interruptor de Main Power y activa los dos cuadros eléctricos que marca el HUD.', poi: 'servicio-energia' },
        { id: 'p02', titulo: 'Forja el Pack-a-Punch', texto: 'Usa el teletransporte al Éter oscuro (junto al avión de Crash Site o en Pond), recoge la pieza y móntala en el Particle Accelerator.', poi: 'servicio-pap' },
        { id: 'p03', titulo: 'Entra en el Éter oscuro', texto: 'Tras forjar el Pack-a-Punch se abre otra brecha, normalmente junto a Elemental Pop (si no, en la azotea de Nacht). Dentro tienes tiempo limitado; si se acaba, la brecha vuelve a abrirse más tarde.', poi: 'ventaja-elemental-pop' },
        { id: 'p04', titulo: 'Pieza: antena', texto: 'En el Yard, bajo las escaleras junto a la mesa de fabricación. Las tres piezas salen de una en una y en orden aleatorio; cada una trae plaguehounds.', poi: 'ee-aetherscope-antena' },
        { id: 'p05', titulo: 'Pieza: sección central', texto: 'Sobre los restos del avión de Crash Site.', poi: 'ee-aetherscope-centro' },
        { id: 'p06', titulo: 'Pieza: base', texto: 'En las escaleras centrales del Particle Accelerator.', poi: 'ee-aetherscope-base' },
        { id: 'p07', titulo: 'Monta el Aetherscope', texto: 'Fabrícalo en la mesa especial detrás del Pack-a-Punch y recógelo. Weaver transmite la nueva orden: apagar el ciclotrón para siempre.', poi: 'ee-mesa-aetherscope' },
        { id: 'p08', titulo: 'Consigue el D.I.E. Machine', texto: 'Hazlo con la misión gratuita (guía «D.I.E. Machine gratis»), la caja misteriosa o una recompensa legendaria de Trials.', poi: 'ee-sala-die' },
        { id: 'p09', titulo: 'Mejoras NOVA-5 y Cryo-Emitter', texto: 'Completa estas dos mejoras del D.I.E., que no dependen de otros pasos (ver guía «Mejoras del D.I.E.»).', poi: 'ee-caja-nova' },
        { id: 'p10', titulo: 'Diario de Vogel', texto: 'Ojo: el terminal de Der Wechsler pide contraseña. Entra en la brecha de Medical Bay y coge el diario de Vogel de la mesa del terminal.', poi: 'ee-der-wechsler' },
        { id: 'p11', titulo: 'Reflejo de Vogel (1)', texto: 'En la planta baja de Medical Bay, junto al lavabo, aparece la anomalía: interactúa una vez para materializarlo y otra para darle el diario. Mientras haya alguien en el Éter aparecerá el Megaton gigante (Mayak).', poi: 'ee-der-wechsler' },
        { id: 'p12', titulo: 'Reflejos de Vogel (2 y 3)', texto: 'La segunda anomalía sale en Control Room, entre las salidas de recompensa de Trials (la de la derecha); la tercera, junto a la mesa del Aetherscope. No hace falta escuchar todo el monólogo.', poi: 'servicio-trials' },
        { id: 'p13', titulo: 'Desbloquea el terminal', texto: 'Al volver al mapa normal, usa el terminal de Der Wechsler: la cámara se enciende y aparecen las brechas para Electrobolt y Thermophasic.', poi: 'ee-der-wechsler' },
        { id: 'p14', titulo: 'Mejoras Electrobolt y Thermophasic', texto: 'Completa las dos mejoras restantes del D.I.E. (ver guía «Mejoras del D.I.E.»).', poi: 'ee-caja-electro' },
        { id: 'p15', titulo: 'Dispara las patas de Der Wechsler', texto: 'Mirando hacia Speed Cola: pata derecha con Electrobolt e izquierda con Cryo-Emitter. En el lado opuesto: derecha con NOVA-5 e izquierda con Thermophasic. Salta el aviso de que falta el agente de descontaminación.', poi: 'ventaja-speed-cola' },
        { id: 'p16', titulo: 'Llave del Éter', texto: 'Entra en la brecha nueva entre Medical Bay y el acelerador y activa la anomalía de los soldados Dmitriyev y Kalashnik. Al salir del Éter, la llave aparece donde estaba la anomalía.', poi: 'ee-der-wechsler' },
        { id: 'p17', titulo: 'Haz disparar el tanque', texto: 'Golpea tres veces el tanque del Yard con la llave, mata al zombi que asoma por la escotilla y lanza un explosivo (semtex o granada) a la escotilla.', poi: 'ee-tanque' },
        { id: 'p18', titulo: 'Lleva el agente a Der Wechsler', texto: 'Recoge la esfera dorada delante del avión y llévala a la caja eléctrica de Medical Bay. No puedes disparar mientras la cargas y salen plaguehounds: que te cubra el equipo.', poi: 'ee-agente' },
        { id: 'p19', titulo: 'Atrapa un Megaton dividido', texto: 'Divide un Megaton y lleva al Bomber y al Blaster bajo la cámara: los absorbe de uno en uno.', poi: 'ee-der-wechsler' },
        { id: 'p20', titulo: 'Descontaminación', texto: 'Todos los jugadores en la sala de observación (despacho de Vogel) y usad el terminal. La sala se sella, mueren los zombis y aparece Orlov, que rompe la contención; salen plaguehounds.', poi: 'ee-der-wechsler' },
        { id: 'p21', titulo: 'Anomalía de Orlov', texto: 'Entra en la última brecha del Living Room y activa la anomalía: Orlov habla de su familia. Al salir, la foto queda en una mesa de la esquina de Omega Outpost.', poi: 'ee-foto-orlov' },
        { id: 'p22', titulo: 'Coge la foto (sin vuelta atrás)', texto: 'Antes, compra ventajas, sube armadura y recarga equipo. Al coger la foto, todo el equipo aparece en el ciclotrón con Orlov.', poi: 'ee-foto-orlov' },
        { id: 'p23', titulo: 'Defiende a Orlov', texto: 'Orlov apaga tres sistemas del ciclotrón. Solo los zombis normales y pesados le interrumpen; Mayak, Megatons y plaguehounds van a por vosotros. Las mitades de Megaton sueltan munición.', poi: 'servicio-pap' },
        { id: 'p24', titulo: 'Escapa a la exfiltración', texto: 'Salen pilares azules: tocarlos quita vida y su centro te tumba. Sal por la puerta izquierda al Weapons Lab, baja junto a Deadshot, cruza Control Room, sube a Crash Site y gira a Pond. El helicóptero espera pasado Quick Revive (1:30).', poi: 'ventaja-quick-revive' }
      ]
    },
    {
      id: 'pack-a-punch',
      nombre: 'Forjar el Pack-a-Punch',
      tipo: 'secundario',
      descripcion: 'Paso obligatorio antes del Easter Egg. Da el logro «Heavy Metal». El HUD marca cada objetivo.',
      pasos: [
        { id: 'pap1', titulo: 'Abre camino a la instalación', texto: 'Desde el Yard, compra puertas hacia Crash Site y el túnel, o por Pond, hasta llegar a Main Power.', poi: 'arma-xm4' },
        { id: 'pap2', titulo: 'Interruptor y cuadros', texto: 'Baja el interruptor de Main Power y activa los dos cuadros eléctricos marcados.', poi: 'servicio-energia' },
        { id: 'pap3', titulo: 'Viaja al Éter oscuro', texto: 'Usa el teletransporte que se activa junto al avión o en Pond y recoge la pieza del Pack-a-Punch.', poi: 'caja-crash-site' },
        { id: 'pap4', titulo: 'Monta la máquina', texto: 'Llévala al centro del Particle Accelerator y forja el Pack-a-Punch.', poi: 'servicio-pap' }
      ]
    },
    {
      id: 'die-gratis',
      nombre: 'D.I.E. Machine gratis',
      tipo: 'secundario',
      descripcion: 'Misión corta para conseguir el arma maravilla sin depender de la caja. Da el logro «Carpe D.I.E.M.».',
      pasos: [
        { id: 'die1', titulo: 'Mata al primer Megaton', texto: 'Suele salir entre las rondas 6 y 10. Antes de matarlo, llévalo al árbol del hongo para que le dé con su ataque (sirve para la mejora Cryo-Emitter).', poi: 'ee-hongo' },
        { id: 'die2', titulo: 'Recoge la tarjeta amarilla', texto: 'Al dividirse, mata las dos mitades: una suelta una tarjeta amarilla en el suelo.' },
        { id: 'die3', titulo: 'Abre el armario del Weapons Lab', texto: 'Usa la tarjeta en la máquina del cristal roto y coge el mando a distancia del D.I.E.', poi: 'ee-armario-die' },
        { id: 'die4', titulo: 'Coloca el mando', texto: 'En el Living Room, mantén interactuar en el agujero de la pared de la sala cerrada para encender la trampa de viento.', poi: 'ee-sala-die' },
        { id: 'die5', titulo: '20 bajas con la trampa', texto: 'Junta una horda en el Yard, entra y activa la trampa (gratis, con breve recarga). No hace falta hacerlo de una vez.', poi: 'trampa-viento-die' },
        { id: 'die6', titulo: 'Recoge el D.I.E.', texto: 'Al llegar a 20, la puerta revienta y el arma queda libre. Disparo cargado con munición propia y aspiración secundaria que recarga.', poi: 'ee-sala-die' }
      ]
    },
    {
      id: 'mejoras-die',
      nombre: 'Mejoras del D.I.E. (cuatro elementos)',
      tipo: 'secundario',
      descripcion: 'Cuatro misiones para las variantes elementales. NOVA-5 y Cryo-Emitter se pueden hacer en cualquier momento; Electrobolt y Thermophasic necesitan el paso del diario de Vogel. Se cambia de variante volviendo a su caja.',
      pasos: [
        { id: 'nova1', titulo: 'NOVA-5: bote de gas', texto: 'En la planta alta de las ruinas hay un bote dorado sobre un escritorio, tras los escombros (algunas guías lo sitúan en la azotea). Atráelo con la aspiración del D.I.E. y cógelo.', poi: 'arma-diamatti' },
        { id: 'nova2', titulo: 'NOVA-5: llena el bote', texto: 'Colócalo en la estación de gas a la derecha de Deadshot y mata un plaguehound a su lado.', poi: 'ventaja-deadshot' },
        { id: 'nova3', titulo: 'NOVA-5: abre la caja', texto: 'Pon el bote sobre la caja de enredaderas de Crash Site y dispárale.', poi: 'ee-caja-nova' },
        { id: 'cryo1', titulo: 'Cryo: hongo mutado', texto: 'Haz que un Megaton (o una de sus mitades) acierte al hongo del árbol con su ataque radiactivo.', poi: 'ee-hongo' },
        { id: 'cryo2', titulo: 'Cryo: matraz', texto: 'En el Penthouse hay una caja con un vaso de precipitados pintado al borde de la azotea. Dispárale con el D.I.E. para que caiga y recoge el matraz junto al árbol.', poi: 'ventaja-wunderfizz' },
        { id: 'cryo3', titulo: 'Cryo: llena y congela', texto: 'Pon el matraz bajo el hongo, espera unos dos minutos y llévalo a la caja encadenada de Medical Bay.', poi: 'ee-caja-cryo' },
        { id: 'electro1', titulo: 'Electrobolt: brecha', texto: 'Entra en la brecha que aparece bajo el Pack-a-Punch.', poi: 'servicio-pap' },
        { id: 'electro2', titulo: 'Electrobolt: tres cristales', texto: 'Aspira con el D.I.E. Shockwave (sin variante) la energía de un cristal: en el Penthouse detrás del Wunderfizz, sobre el escombro entre Crash Site y el túnel, y en Pond hacia la entrada de la instalación.', poi: 'ventaja-wunderfizz' },
        { id: 'electro3', titulo: 'Electrobolt: carga la caja', texto: 'Dispara cada carga a las bombillas de la caja bajo el Pack-a-Punch, de una en una. Con las tres luces encendidas, se abre.', poi: 'ee-caja-electro' },
        { id: 'thermo1', titulo: 'Thermophasic: fusible', texto: 'En el Éter, la cabina del avión de Crash Site se levanta y deja ver un teletransporte rápido con una caja de fusibles. Dispárale o golpéala y coge el fusible.', poi: 'ee-aetherscope-centro' },
        { id: 'thermo2', titulo: 'Thermophasic: cortador láser', texto: 'Entra en la brecha entre Pond y Crash Site y coloca el fusible en el cortador láser. Su ubicación exacta varía entre guías (junto al camión o cerca de Deadshot): dato dudoso.', poi: 'ee-hongo' },
        { id: 'thermo3', titulo: 'Thermophasic: abre la caja', texto: 'De vuelta en el mapa normal, abre la caja de la parte trasera del camión de Pond.', poi: 'ee-camion-thermo' }
      ]
    },
    {
      id: 'cancion-alone',
      nombre: 'Canción secreta «Alone»',
      tipo: 'secundario',
      descripcion: 'Interactúa con las tres cintas de casete para que suene «Alone» de Kevin Sherwood.',
      pasos: [
        { id: 'alone1', titulo: 'Cinta del Living Room', texto: 'Dentro de la nevera rota a la derecha del sofá.', poi: 'intel-cinta-living-room' },
        { id: 'alone2', titulo: 'Cinta del acelerador', texto: 'Bajo el Pack-a-Punch, a la derecha del todo, encima de una máquina.', poi: 'intel-cinta-accelerator' },
        { id: 'alone3', titulo: 'Cinta de Medical Bay', texto: 'En el estante a la derecha de los armarios de pastillas, frente al terminal.', poi: 'intel-cinta-medical-bay' }
      ]
    }
  ]
}
