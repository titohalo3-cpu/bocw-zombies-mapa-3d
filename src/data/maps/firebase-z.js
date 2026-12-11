// Firebase Z (Black Ops Cold War, temporada 1 Reloaded). Maqueta aproximada vista desde arriba (norte = -z).
// Outpost 25 sigue la silueta del mapa de Tracker Network: tres zonas de defensa en «dedos» (Jungle al
// oeste, Rocky al noreste y Scorched al sur) alrededor de un núcleo de edificios con el Helipad en el
// centro. Ese mapa no trae nombres, así que cada sala se ha colocado según las conexiones que describen
// los planos de codzombified (Helipad → Barracks, Motor Pool y Open Lot; Barracks → Data Center;
// Data Center → Rocky Defense; Military Command → Jungle Defense, Colonel's Office y Sky Bridge hacia
// Open Lot; Mission Control → Open Lot y Scorched Defense). Posiciones y tamaños aproximados.
// La aldea de los científicos va aparte, al sur (+z): en el juego no es contigua y se llega por el
// teletransportador. Los reactores de éter están en Military Command, Data Center y Mission Control.
// Fuentes: Tracker Network (guía de Firebase Z), codzombified.blogspot.com (planos por zonas), Call of
// Duty Wiki, codzombiesguides.com, Rock Paper Shotgun, guía de Steam «Story Quest Firebase Z», EEHT y GINX.
// Textos con palabras propias.
export default {
  id: 'firebase-z',
  nombre: 'Firebase Z',
  lugar: 'Outpost 25, base del Grupo Omega en Vietnam, 1984',
  terreno: 'jungla', // base de la maqueta: jungla vietnamita
  resumen:
    'Base de investigación del Grupo Omega en la jungla vietnamita, levantada sobre una brecha al Éter oscuro. Se empieza en la aldea de los científicos con Ravenov, se teletransporta a la base para activar tres reactores de éter y, en el Easter Egg, se rescata a Samantha Maxis.',

  niveles: [
    { id: 'planta-baja', nombre: 'Planta baja', y: 0 },
    { id: 'superior', nombre: 'Plantas altas y pasarelas', y: 6 }
  ],

  zonas: [
    // Outpost 25
    { id: 'jungle-defense', nombre: 'Jungle Defense', nivel: 'planta-baja', tipo: 'exterior', pos: [-35.5, 0], tam: [13, 26], alto: 2 },
    { id: 'military-command', nombre: 'Military Command', nivel: 'planta-baja', tipo: 'interior', pos: [-23, 0.5], tam: [12, 21], alto: 5, puertas: [{ lado: 'o', en: 0.5, ancho: 4 }, { lado: 'e', en: 0.33, ancho: 4 }, { lado: 'e', en: 0.83, ancho: 2.8 }] },
    { id: 'weapon-lab', nombre: 'Weapon Lab', nivel: 'planta-baja', tipo: 'interior', pos: [-13, -3], tam: [8, 14], alto: 3.5, puertas: [{ lado: 'o', en: 0.5, ancho: 4 }, { lado: 'e', en: 0.5, ancho: 4 }] },
    { id: 'helipad', nombre: 'Helipad', nivel: 'planta-baja', tipo: 'exterior', pos: [-0.5, -3.5], tam: [17, 15], alto: 2 },
    { id: 'open-lot', nombre: 'Open Lot', nivel: 'planta-baja', tipo: 'exterior', pos: [-8, 11], tam: [18, 14], alto: 2 },
    { id: 'motor-pool', nombre: 'Motor Pool', nivel: 'planta-baja', tipo: 'patio', pos: [1, -18.5], tam: [20, 15], alto: 3, puertas: [{ lado: 's', en: 0.43, ancho: 4 }, { lado: 'e', en: 0.5, ancho: 4 }] },
    { id: 'data-center', nombre: 'Data Center', nivel: 'planta-baja', tipo: 'interior', pos: [18.5, -18], tam: [15, 20], alto: 5, puertas: [{ lado: 's', en: 0.3, ancho: 3.6 }, { lado: 'e', en: 0.45, ancho: 4 }, { lado: 'o', en: 0.48, ancho: 4 }] },
    { id: 'rocky-defense', nombre: 'Rocky Defense', nivel: 'planta-baja', tipo: 'exterior', pos: [32.5, -19.5], tam: [13, 19], alto: 2 },
    { id: 'barracks', nombre: 'Barracks', nivel: 'planta-baja', tipo: 'interior', pos: [14, -2], tam: [12, 12], alto: 3, puertas: [{ lado: 'o', en: 0.5, ancho: 4 }, { lado: 'n', en: 0.63, ancho: 3.6 }, { lado: 'e', en: 0.5, ancho: 4 }] },
    { id: 'field-hospital', nombre: 'Field Hospital', nivel: 'planta-baja', tipo: 'interior', pos: [25, -2], tam: [10, 12], alto: 3.5, puertas: [{ lado: 'o', en: 0.5, ancho: 4 }, { lado: 's', en: 0.5, ancho: 4 }] },
    { id: 'mission-control', nombre: 'Mission Control', nivel: 'planta-baja', tipo: 'interior', pos: [10.5, 13], tam: [19, 18], alto: 5, puertas: [{ lado: 'o', en: 0.39, ancho: 4 }, { lado: 'e', en: 0.28, ancho: 4 }, { lado: 's', en: 0.3, ancho: 3 }, { lado: 's', en: 0.75, ancho: 3 }] },
    { id: 'planning-offices', nombre: 'Planning Offices', nivel: 'planta-baja', tipo: 'interior', pos: [25, 9], tam: [10, 10], alto: 4, puertas: [{ lado: 'o', en: 0.5, ancho: 4 }, { lado: 'n', en: 0.5, ancho: 4 }] },
    { id: 'scorched-defense', nombre: 'Scorched Defense', nivel: 'planta-baja', tipo: 'exterior', pos: [17, 30], tam: [22, 16], alto: 2 },
    // Plantas altas de Outpost 25
    { id: 'colonels-office', nombre: 'Colonel’s Office (planta alta de Military Command)', nivel: 'superior', tipo: 'interior', pos: [-23, -2], tam: [12, 16], alto: 3, puertas: [{ lado: 'e', en: 0.88, ancho: 2 }] },
    { id: 'sky-bridge', nombre: 'Sky Bridge', nivel: 'superior', tipo: 'tunel', pos: [-11, 4], tam: [12, 4], alto: 2, puertas: [{ lado: 'o', en: 0.5, ancho: 2 }, { lado: 'e', en: 0.5, ancho: 2 }] },
    { id: 'opc', nombre: 'OPC (sobre Mission Control)', nivel: 'superior', tipo: 'interior', pos: [11, 14], tam: [14, 12], alto: 3.5 },
    { id: 'data-center-alta', nombre: 'Data Center: planta alta', nivel: 'superior', tipo: 'interior', pos: [18.5, -22], tam: [15, 12], alto: 3 },
    // Aldea (zona de inicio, aparte)
    { id: 'courtyard', nombre: 'Courtyard', nivel: 'planta-baja', tipo: 'patio', pos: [1, 60], tam: [14, 12], alto: 2, puertas: [{ lado: 'n', en: 0.5, ancho: 4 }, { lado: 'e', en: 0.58, ancho: 4 }, { lado: 'o', en: 0.42, ancho: 4 }, { lado: 's', en: 0.5, ancho: 4 }] },
    { id: 'mess-hall', nombre: 'Mess Hall', nivel: 'planta-baja', tipo: 'interior', pos: [13, 61], tam: [10, 10], alto: 3, puertas: [{ lado: 'o', en: 0.5, ancho: 4 }, { lado: 's', en: 0.5, ancho: 4 }] },
    { id: 'atrium', nombre: 'Atrium', nivel: 'planta-baja', tipo: 'interior', pos: [-11, 58], tam: [10, 12], alto: 5, puertas: [{ lado: 'e', en: 0.58, ancho: 4 }, { lado: 's', en: 0.5, ancho: 4 }] },
    { id: 'equipment-storage', nombre: 'Equipment Storage', nivel: 'planta-baja', tipo: 'interior', pos: [-11, 68], tam: [10, 8], alto: 3.5, puertas: [{ lado: 'n', en: 0.5, ancho: 4 }, { lado: 'e', en: 0.63, ancho: 2.4 }] },
    { id: 'scientist-quarters', nombre: 'Scientist Quarters', nivel: 'planta-baja', tipo: 'interior', pos: [1, 70], tam: [14, 8], alto: 4, puertas: [{ lado: 'n', en: 0.5, ancho: 4 }, { lado: 'e', en: 0.5, ancho: 3.2 }, { lado: 'o', en: 0.38, ancho: 2.4 }] },
    { id: 'briefing-room', nombre: 'Briefing Room', nivel: 'planta-baja', tipo: 'interior', pos: [13, 70], tam: [10, 8], alto: 3.5, puertas: [{ lado: 'o', en: 0.5, ancho: 3.2 }, { lado: 'n', en: 0.5, ancho: 4 }] },
    { id: 'atrium-alta', nombre: 'Atrium: planta alta y balcón', nivel: 'superior', tipo: 'interior', pos: [-11, 58], tam: [10, 12], alto: 3, puertas: [{ lado: 's', en: 0.5, ancho: 4 }] },
    { id: 'azotea-aldea', nombre: 'Azotea del teletransportador', nivel: 'superior', tipo: 'patio', pos: [-11, 68], tam: [10, 8], alto: 1, puertas: [{ lado: 'n', en: 0.5, ancho: 4 }] }
  ],

  pois: [
    // Ventajas (colores propios de la maqueta, no los del juego)
    { id: 'ventaja-juggernog', nombre: 'Juggernog', categoria: 'ventaja', nivel: 'planta-baja', pos: [-28.4, 1.2, 7], rot: 90, color: '#e0525e', descripcion: 'Military Command, en la sala de control. Encima está el Colonel’s Office.' },
    { id: 'ventaja-quick-revive', nombre: 'Quick Revive', categoria: 'ventaja', nivel: 'planta-baja', pos: [-5.4, 1.2, 64], rot: 90, color: '#4aa3df', descripcion: 'En la zona de inicio de la aldea, junto a Equipment Storage.' },
    { id: 'ventaja-speed-cola', nombre: 'Speed Cola', categoria: 'ventaja', nivel: 'superior', pos: [25.4, 7.2, -22], rot: -90, color: '#7bd34f', descripcion: 'Planta alta del Data Center, junto a la salida hacia Rocky Defense. Cerca está la estación de memoria del Easter Egg.' },
    { id: 'ventaja-stamin-up', nombre: 'Stamin-Up', categoria: 'ventaja', nivel: 'planta-baja', pos: [6, 1.2, 4.6], rot: 0, color: '#f0a73a', descripcion: 'Mission Control. Posición dentro de la sala aproximada.' },
    { id: 'ventaja-wunderfizz', nombre: 'Der Wunderfizz', categoria: 'ventaja', nivel: 'planta-baja', pos: [17.4, 1.2, 60], rot: -90, color: '#46d9d0', descripcion: 'Mess Hall de la aldea. Da Deadshot, Elemental Pop, Death Perception, PhD Slider y otras al azar. Al lado está la diana del arma maravilla.' },
    { id: 'ventaja-tombstone', nombre: 'Tombstone Soda', categoria: 'ventaja', nivel: 'planta-baja', pos: [4, 1.2, -10.4], rot: 0, color: '#9aa0a8', descripcion: 'En el Helipad, cerca de la puerta hacia Barracks (añadida con una actualización). También sale en Der Wunderfizz.' },

    // Armas de pared (posición en el muro aproximada)
    { id: 'arma-magnum', nombre: 'Magnum (poco común)', categoria: 'arma', nivel: 'planta-baja', pos: [6, 1.2, 65.4], rot: 180, descripcion: '750 puntos. Courtyard de la aldea.' },
    { id: 'arma-hauer-77', nombre: 'Hauer 77 (rara)', categoria: 'arma', nivel: 'superior', pos: [-11, 7.2, 5.4], rot: 180, descripcion: '2000 puntos. Sky Bridge, la pasarela de Military Command al Open Lot. La posición de la pasarela en la maqueta es aproximada.' },
    { id: 'arma-ksp-45', nombre: 'KSP 45 (rara)', categoria: 'arma', nivel: 'planta-baja', pos: [11.6, 1.2, -14], rot: 90, descripcion: '2250 puntos. Data Center.' },
    { id: 'arma-ak-47', nombre: 'AK-47 (poco común)', categoria: 'arma', nivel: 'planta-baja', pos: [22, 1.2, -8.6], rot: 180, descripcion: '1750 puntos. Data Center.' },
    { id: 'arma-qbz-83', nombre: 'QBZ-83 (poco común)', categoria: 'arma', nivel: 'planta-baja', pos: [-17.6, 1.2, -8], rot: -90, descripcion: '1750 puntos. Military Command.' },
    { id: 'arma-aug', nombre: 'AUG (poco común)', categoria: 'arma', nivel: 'planta-baja', pos: [-4, 1.2, -25.4], rot: 0, descripcion: '1500 puntos. Motor Pool.' },
    { id: 'arma-type-63', nombre: 'Type 63 (poco común)', categoria: 'arma', nivel: 'planta-baja', pos: [10, 1.2, -7.4], rot: 0, descripcion: '1500 puntos. Barracks.' },
    { id: 'arma-stoner-63', nombre: 'Stoner 63 (rara)', categoria: 'arma', nivel: 'planta-baja', pos: [17.4, 1.2, 70], rot: -90, descripcion: '3250 puntos. Briefing Room. Según los planos de codzombified, la Briefing Room está en la aldea, junto a Scientist Quarters y el Mess Hall.' },
    { id: 'arma-m82', nombre: 'M82 (poco común)', categoria: 'arma', nivel: 'planta-baja', pos: [6.6, 1.2, 30], rot: 90, descripcion: '2000 puntos. Scorched Defense.' },
    { id: 'arma-ffar-1', nombre: 'FFAR 1', categoria: 'arma', nivel: 'planta-baja', pos: [1.6, 1.2, 18], rot: 90, descripcion: '1750 puntos. Mission Control, en la planta baja (según el plano de codzombified). Rareza no confirmada en las fuentes consultadas.' },
    { id: 'arma-ak-74u', nombre: 'AK-74u', categoria: 'arma', nivel: 'planta-baja', pos: [-8.4, 1.2, -8], rot: 90, descripcion: 'Helipad. El plano de codzombified indica 1250 puntos en solitario; rareza no confirmada.' },

    // Caja misteriosa
    { id: 'caja-military-command', nombre: 'Caja misteriosa: Military Command', categoria: 'caja', nivel: 'planta-baja', pos: [-24, 1.2, -7], descripcion: '950 puntos por tirada.' },
    { id: 'caja-motor-pool', nombre: 'Caja misteriosa: Motor Pool', categoria: 'caja', nivel: 'planta-baja', pos: [2, 1.2, -16], descripcion: '950 puntos.' },
    { id: 'caja-data-center', nombre: 'Caja misteriosa: Data Center', categoria: 'caja', nivel: 'planta-baja', pos: [18, 1.2, -20], descripcion: '950 puntos.' },
    { id: 'caja-field-hospital', nombre: 'Caja misteriosa: Field Hospital', categoria: 'caja', nivel: 'planta-baja', pos: [27, 1.2, -2], descripcion: '950 puntos. El Field Hospital forma parte del conjunto de Barracks.' },
    { id: 'caja-mission-control', nombre: 'Caja misteriosa: Mission Control', categoria: 'caja', nivel: 'planta-baja', pos: [15, 1.2, 18], descripcion: '950 puntos.' },
    { id: 'caja-planning-offices', nombre: 'Caja misteriosa: Planning Offices', categoria: 'caja', nivel: 'planta-baja', pos: [25, 1.2, 11], descripcion: '950 puntos.' },
    { id: 'caja-courtyard', nombre: 'Caja misteriosa: Courtyard', categoria: 'caja', nivel: 'planta-baja', pos: [4, 1.2, 58], descripcion: '950 puntos. La única ubicación de la aldea.' },

    // Pack-a-Punch, teletransportes, reactores y mesas
    { id: 'servicio-pap', nombre: 'Pack-a-Punch', categoria: 'servicio', nivel: 'planta-baja', modelo: 'pap', rot: 90, pos: [-15.4, 1.2, 58], descripcion: 'En el Atrium de la aldea, junto a la sala de Ravenov y bajo el balcón del conejo. Se enciende al volver con Ravenov tras activar los tres reactores.' },
    { id: 'servicio-teletransporte', nombre: 'Teletransportador de la aldea', categoria: 'servicio', nivel: 'superior', modelo: 'teletransporte', pos: [-11, 7.2, 68], descripcion: 'En la azotea de la aldea (en la maqueta, sobre Equipment Storage; posición aproximada). Lleva al Helipad de Outpost 25 y viceversa.' },
    { id: 'servicio-teletransporte-helipad', nombre: 'Teletransportador del Helipad', categoria: 'servicio', nivel: 'planta-baja', modelo: 'teletransporte', pos: [-5, 1.2, 1], descripcion: 'Portal de vuelta a la aldea, en el borde del Helipad.' },
    { id: 'servicio-trials', nombre: 'Máquina de Trials', categoria: 'servicio', nivel: 'planta-baja', pos: [2, 1.2, 2.5], rot: 180, descripcion: 'En el Helipad, el centro de la base, junto al teletransportador. La recompensa legendaria puede dar el RAI K-84.' },
    { id: 'servicio-reactor-military', nombre: 'Reactor de éter: Military Command', categoria: 'servicio', nivel: 'planta-baja', modelo: 'generador', pos: [-23, 1.2, 2], descripcion: 'Actívalo y defiéndelo matando zombis a su alrededor hasta llenar la carga; da la corriente a la zona.' },
    { id: 'servicio-reactor-mission', nombre: 'Reactor de éter: Mission Control', categoria: 'servicio', nivel: 'planta-baja', modelo: 'generador', pos: [10, 1.2, 13], descripcion: 'En el centro de la planta baja de Mission Control. La barra del HUD muestra carga y daño recibido.' },
    { id: 'servicio-reactor-data', nombre: 'Reactor de éter: Data Center', categoria: 'servicio', nivel: 'planta-baja', modelo: 'generador', pos: [18, 1.2, -14], descripcion: 'Uno de los tres reactores. Al terminar la carga, una descarga mata a los zombis cercanos.' },
    { id: 'servicio-arsenal', nombre: 'Arsenal', categoria: 'servicio', nivel: 'planta-baja', modelo: 'arsenal', rot: 90, pos: [-16.4, 1.2, -7], descripcion: 'Weapon Lab. A su derecha está el cargador de la célula de energía del RAI K-84. El plano de codzombified marca otra estación de mejora en Barracks.' },

    // Trampas
    { id: 'trampa-esencia', nombre: 'Estación de trampas de esencia', categoria: 'trampa', nivel: 'superior', pos: [16, 7.2, -24], descripcion: 'Memory Transference Station, planta alta del Data Center. Da una trampa de esencia por jugador: se lanza junto a un enemigo con poca vida y se activa pulsando dos veces interactuar. En las fuentes consultadas no hay trampas de pago clásicas en este mapa.' },

    // Intel y coleccionables
    { id: 'intel-cinta-scientist', nombre: 'Cinta de casete 1 («Lost»)', categoria: 'intel', nivel: 'planta-baja', pos: [5, 1.2, 72], descripcion: 'Scientist Quarters, en un estante de madera junto a las escaleras.' },
    { id: 'intel-cinta-equipment', nombre: 'Cinta de casete 2 («Lost»)', categoria: 'intel', nivel: 'planta-baja', pos: [-14, 1.2, 70], descripcion: 'Equipment Storage, en un estante a la izquierda del armario metálico cerrado.' },
    { id: 'intel-cinta-motor-pool', nombre: 'Cinta de casete 3 («Lost»)', categoria: 'intel', nivel: 'planta-baja', pos: [-7, 1.2, -14], descripcion: 'Oficina del Motor Pool, en el suelo entre un escritorio y un archivador verde.' },

    // Easter Egg
    { id: 'ee-ravenov', nombre: 'Ravenov', categoria: 'ee', nivel: 'planta-baja', pos: [-10, 1.2, 56], descripcion: 'En el Atrium de la aldea. Inicia la misión, enciende el Pack-a-Punch y entrega su tarjeta ID para las taquillas del suero.' },
    { id: 'ee-peck', nombre: 'Despacho del Dr. Peck', categoria: 'ee', nivel: 'planta-baja', pos: [8, 1.2, 19.5], descripcion: 'Mission Control, bajo la plataforma y tras un cristal. A la izquierda de su puerta está la taquilla del Aetherómetro.' },
    { id: 'ee-suero-equipment', nombre: 'Taquilla del suero: Equipment Storage', categoria: 'ee', nivel: 'planta-baja', pos: [-11, 1.2, 66], descripcion: 'Taquilla alta con teclado en la aldea, enfrente del Pack-a-Punch. Se abre con la tarjeta ID de Ravenov.' },
    { id: 'ee-suero-coronel', nombre: 'Taquilla del suero: Colonel’s Office', categoria: 'ee', nivel: 'superior', pos: [-20, 7.2, -6], descripcion: 'En el Colonel’s Office, la planta alta de Military Command, encima de Juggernog. Ahí también está la caja fuerte del Easter Egg de la cabeza.' },
    { id: 'ee-mezclador', nombre: 'Mezclador químico', categoria: 'ee', nivel: 'planta-baja', pos: [22, 1.2, -5], descripcion: 'Field Hospital, en la mesa con tubos a la izquierda de la puerta principal. Con los tres compuestos fabrica el suero de la verdad (salen hellhounds).' },
    { id: 'ee-aire-acondicionado', nombre: 'Aire acondicionado de Peck', categoria: 'ee', nivel: 'superior', pos: [7, 7.2, 18], descripcion: 'Sobre el despacho de Peck, saliendo hacia el OPC: gira a la izquierda antes de sus escaleras y salta la barandilla. Ahí se coloca el sistema de liberación del suero.' },
    { id: 'ee-mainframe', nombre: 'Quantum Mainframe y ordenador de satélites', categoria: 'ee', nivel: 'planta-baja', pos: [22, 1.2, 7], descripcion: 'Planning Offices. El disquete de memorias abre el OPC; el ordenador de la pared sirve para alinear el satélite.' },
    { id: 'ee-pala', nombre: 'Pala', categoria: 'ee', nivel: 'planta-baja', pos: [9, 1.2, 36], descripcion: 'Scorched Defense, en el búnker de la izquierda. Sirve para desenterrar los contenedores de éter.' },
    { id: 'ee-contenedor-open-lot', nombre: 'Contenedor de éter: Open Lot', categoria: 'ee', nivel: 'planta-baja', pos: [-9, 1.2, 12], descripcion: 'Al desenterrarlo salen muchos contenedores falsos: el bueno es el que no tiene partículas negras. Si fallas, salen enemigos especiales y toca esperar a la siguiente ronda.' },
    { id: 'ee-contenedor-barracks', nombre: 'Contenedor de éter: Barracks', categoria: 'ee', nivel: 'planta-baja', pos: [12, 1.2, 0], descripcion: 'Pasados los barracones, camino del Data Center. Se teletransporta al acercarte: frénalo con el lanzagranadas del RAI K-84.' },
    { id: 'ee-contenedor-jungla', nombre: 'Contenedor de éter: Jungle Defense', categoria: 'ee', nivel: 'planta-baja', pos: [-36, 1.2, 0], descripcion: 'Al desenterrarlo aparece una burbuja amarilla: aguanta dentro la oleada hasta que termine.' },
    { id: 'ee-panel-opc', nombre: 'Panel del OPC', categoria: 'ee', nivel: 'superior', pos: [14, 7.2, 12], descripcion: 'Sala de la brecha sobre Mission Control. El panel de la derecha inicia la escena del rescate de Samantha y el combate final.' },
    { id: 'ee-orda', nombre: 'Combate contra la Orda', categoria: 'ee', nivel: 'planta-baja', pos: [1, 1.2, 55.5], descripcion: 'La Orda irrumpe por la puerta principal de la aldea. En la zona hay Pack-a-Punch, estación de armadura y Wunderfizz; no hay límite de tiempo.' },
    { id: 'ee-conejo', nombre: 'Conejo de peluche', categoria: 'ee', nivel: 'superior', pos: [-6.6, 7.2, 62], descripcion: 'Segunda planta del Atrium, al final de un balcón bloqueado que da al patio, encima del Pack-a-Punch. Activa el Easter Egg de Juggernog gratis.' },
    { id: 'ee-plano-rai', nombre: 'Plano y mesa del RAI K-84', categoria: 'ee', nivel: 'planta-baja', pos: [-12, 1.2, -8], descripcion: 'Weapon Lab: plano en la pared sobre una mesa, ordenador de Kuhlklay con escáner de retina y mesa de montaje a su izquierda.' },
    { id: 'ee-ojo-kuhlklay', nombre: 'Cadáver del Dr. Kuhlklay', categoria: 'ee', nivel: 'planta-baja', pos: [20, 1.2, 32.5], descripcion: 'Scorched Defense, apoyado en un vehículo en llamas. Arráncale el ojo para el escáner de retina. Junto a él hay una pieza de intel.' }
  ],

  // Hitos de la maqueta. Formas y orientaciones aproximadas; las escaleras marcan los puntos de subida.
  detalles: [
    { tipo: 'helipuerto', nivel: 'planta-baja', pos: [0, -4], tam: [9, 9] },
    { tipo: 'vehiculo', nivel: 'planta-baja', pos: [-4, -19], tam: [5, 2.5], rot: 90 },
    { tipo: 'vehiculo', nivel: 'planta-baja', pos: [5, -21], tam: [5, 2.5] },
    { tipo: 'contenedor', nivel: 'planta-baja', pos: [8, -13], tam: [4, 2] },
    { tipo: 'cupula', nivel: 'superior', pos: [11, 14], tam: [10, 10] },
    { tipo: 'grieta', nivel: 'superior', pos: [11, 14], tam: [4, 4] },
    { tipo: 'barricada', nivel: 'planta-baja', pos: [-37, -8], tam: [1, 4] },
    { tipo: 'barricada', nivel: 'planta-baja', pos: [16, 37], tam: [4, 1] },
    { tipo: 'barricada', nivel: 'planta-baja', pos: [35, -20], tam: [1, 4] },
    { tipo: 'torre', nivel: 'planta-baja', pos: [-40, 10], alto: 5 },
    { tipo: 'torre', nivel: 'planta-baja', pos: [26, 24], alto: 5 },
    { tipo: 'torre', nivel: 'planta-baja', pos: [37, -27], alto: 5 },
    { tipo: 'vehiculo', nivel: 'planta-baja', pos: [20, 34.5], tam: [5, 2.5], rot: 20 },
    { tipo: 'escombros', nivel: 'planta-baja', pos: [12, 30], tam: [3, 3] },
    { tipo: 'escombros', nivel: 'planta-baja', pos: [31, -14], tam: [4, 3] },
    { tipo: 'contenedor', nivel: 'planta-baja', pos: [-13, 15], tam: [4, 2] },
    { tipo: 'contenedor', nivel: 'planta-baja', pos: [-2, 15], tam: [4, 2], rot: 90 },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [-41, -4] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [-41, 4] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [-33, -11] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [32, 40] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [-20, 50] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [22, 50] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [-20, 76] },
    { tipo: 'arbol', nivel: 'planta-baja', pos: [22, 76] },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [-14, 63], rot: 0, hasta: 'superior' },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [-8, 70], rot: 180, hasta: 'superior' },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [-19, -8], rot: 90, hasta: 'superior' },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [2.5, 20], rot: 0, hasta: 'superior' },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [12.5, -26], rot: 90, hasta: 'superior' },
    { tipo: 'escalera', nivel: 'planta-baja', pos: [-6, 5], rot: -90, hasta: 'superior' }
  ],

  guias: [
    {
      id: 'maxis-potential',
      nombre: 'Maxis Potential (Easter Egg principal)',
      tipo: 'principal',
      descripcion:
        'Rescatar a Samantha Maxis del Éter oscuro drogando al Dr. Peck con su propio suero de la verdad. Necesitas los tres reactores y el RAI K-84. Algunos detalles varían entre guías y se indican en el paso.',
      pasos: [
        { id: 'p01', titulo: 'Habla con Ravenov', texto: 'En el Atrium de la aldea. Al lado ves el Pack-a-Punch apagado.', poi: 'ee-ravenov' },
        { id: 'p02', titulo: 'Viaja a Outpost 25', texto: 'Sube a la azotea y usa el teletransportador. En el Helipad, Peck os pide encender tres reactores a cambio de Samantha.', poi: 'servicio-teletransporte' },
        { id: 'p03', titulo: 'Reactor de Mission Control', texto: 'Actívalo y defiéndelo matando zombis cerca hasta llenar la barra de carga sin que lo destruyan.', poi: 'servicio-reactor-mission' },
        { id: 'p04', titulo: 'Reactor del Data Center', texto: 'Mismo proceso. Al completarse, la descarga mata a los zombis de la zona.', poi: 'servicio-reactor-data' },
        { id: 'p05', titulo: 'Reactor de Military Command', texto: 'Tercer reactor. Con los tres activos, toda la base tiene corriente.', poi: 'servicio-reactor-military' },
        { id: 'p06', titulo: 'Enciende el Pack-a-Punch', texto: 'Vuelve con Ravenov: al acercarte, el Pack-a-Punch se activa.', poi: 'servicio-pap' },
        { id: 'p07', titulo: 'Consigue el RAI K-84', texto: 'Por la misión del arma (guía «RAI K-84»), la caja o una recompensa legendaria de Trials. Este último método suele ser más rápido que esperar a la ronda 15.', poi: 'ee-plano-rai' },
        { id: 'p08', titulo: 'Peck y la tarjeta ID', texto: 'Habla con Ravenov, luego con Peck en Mission Control y otra vez con Ravenov, que te da su tarjeta ID.', poi: 'ee-peck' },
        { id: 'p09', titulo: 'Compuesto 1', texto: 'Abre la taquilla de Equipment Storage con la tarjeta y coge el frasco.', poi: 'ee-suero-equipment' },
        { id: 'p10', titulo: 'Compuesto 2', texto: 'Taquilla del Colonel’s Office, en la planta alta de Military Command.', poi: 'ee-suero-coronel' },
        { id: 'p11', titulo: 'Compuesto 3', texto: 'Tercera taquilla con teclado. Rock Paper Shotgun la sitúa en la Engineering Room, tras la puerta del pequeño túnel lateral; otra guía, en la planta baja del edificio junto a la cúpula. Ubicación dudosa: sigue el marcador si aparece.' },
        { id: 'p12', titulo: 'Fabrica el suero', texto: 'En el Field Hospital, mete los tres compuestos en el mezclador químico, aguanta a los hellhounds y recoge el sistema de liberación del agente.', poi: 'ee-mezclador' },
        { id: 'p13', titulo: 'Droga a Peck', texto: 'Sube por encima de su despacho, sal hacia el OPC, gira a la izquierda antes de las escaleras, salta la barandilla y coloca el dispositivo en el aire acondicionado.', poi: 'ee-aire-acondicionado' },
        { id: 'p14', titulo: 'Interroga a Peck', texto: 'Baja y habla con él: confiesa (y baila) y explica cómo abrir el portal.', poi: 'ee-peck' },
        { id: 'p15', titulo: 'Captura tres memorias', texto: 'Coge una trampa de esencia en el Data Center. Deja a un Mimic con muy poca vida, lanza la trampa y actívala. Llévalo a la estación: valen las memorias de Sokolov, Brahm o Zhabin. Una por ronda; termina la ronda y repite hasta tener tres.', poi: 'trampa-esencia' },
        { id: 'p16', titulo: 'Abre el OPC', texto: 'Recoge el disquete de la estación de memoria e insértalo en el Quantum Mainframe de Planning Offices.', poi: 'ee-mainframe' },
        { id: 'p17', titulo: 'Aetherómetro', texto: 'Entra en el OPC hasta que aparezca la brecha y baja a hablar con Peck. Cuando cierre su ventana, espera a que Ravenov dicte el código y abre la taquilla a la izquierda de la puerta de Peck.', poi: 'ee-peck' },
        { id: 'p18', titulo: 'Coge la pala', texto: 'En el búnker izquierdo de Scorched Defense.', poi: 'ee-pala' },
        { id: 'p19', titulo: 'Cristal del Open Lot', texto: 'Desentierra el contenedor y elige el que no tiene partículas negras. Mételo en un reactor (según codzombiesguides, el de Mission Control).', poi: 'ee-contenedor-open-lot' },
        { id: 'p20', titulo: 'Cristal de Barracks', texto: 'Desentiérralo y congélalo con el lanzagranadas del RAI K-84 antes de que se escape. Mételo en un reactor (según codzombiesguides, el del Data Center).', poi: 'ee-contenedor-barracks' },
        { id: 'p21', titulo: 'Cristal de Jungle Defense', texto: 'Desentiérralo y sobrevive dentro de la burbuja. Mételo en el último reactor (según codzombiesguides, Military Command). Con los tres, ve al OPC.', poi: 'ee-contenedor-jungla' },
        { id: 'p22', titulo: 'Alinea el satélite', texto: 'En Planning Offices, usa el ordenador de la pared. Mueve el punto azul hasta el orbe cuya bandera es un signo de interrogación y alinéalo (con teclado: Q, E, R y G).', poi: 'ee-mainframe' },
        { id: 'p23', titulo: 'Prepárate', texto: 'Lleva el RAI K-84 con Pack-a-Punch al menos una vez, ventajas, armadura y monos o racha de apoyo.', poi: 'servicio-pap' },
        { id: 'p24', titulo: 'Libera a Samantha', texto: 'Interactúa con el panel de la derecha del OPC. Tras la escena empieza el combate final.', poi: 'ee-panel-opc' },
        { id: 'p25', titulo: 'Derrota a la Orda', texto: 'Mantén la horda en movimiento, espera a que brillen sus puntos débiles y descarga todo en ellos. Esquiva sus barridos de cerca. Al vencer, escena final y logro.', poi: 'ee-orda' }
      ]
    },
    {
      id: 'pack-a-punch',
      nombre: 'Reactores y Pack-a-Punch',
      tipo: 'secundario',
      descripcion: 'Dar la corriente y encender el Pack-a-Punch. Lo marca el propio HUD.',
      pasos: [
        { id: 'pap1', titulo: 'Ravenov y el teletransporte', texto: 'Habla con Ravenov y usa el teletransportador de la azotea.', poi: 'servicio-teletransporte' },
        { id: 'pap2', titulo: 'Tres reactores', texto: 'Activa y defiende los reactores de Mission Control, Data Center y Military Command, en cualquier orden. Las plataformas de salto cercanas conectan con sus zonas de defensa.', poi: 'servicio-reactor-mission' },
        { id: 'pap3', titulo: 'Vuelve a la aldea', texto: 'Regresa por el teletransportador del Helipad y acércate a Ravenov: el Pack-a-Punch se enciende.', poi: 'servicio-pap' }
      ]
    },
    {
      id: 'rai-k84',
      nombre: 'RAI K-84 (arma maravilla)',
      tipo: 'secundario',
      descripcion: 'Misión para montar el arma de Kuhlklay. El paso del Mangler hace que no se complete antes de la ronda 15 aproximadamente.',
      pasos: [
        { id: 'rai1', titulo: 'Plano', texto: 'En el Weapon Lab, coge el plano de la pared sobre la mesa.', poi: 'ee-plano-rai' },
        { id: 'rai2', titulo: 'Ojo de Kuhlklay', texto: 'En Scorched Defense, arráncale el ojo al cadáver de Kuhlklay.', poi: 'ee-ojo-kuhlklay' },
        { id: 'rai3', titulo: 'Escáner de retina', texto: 'Úsalo en el ordenador de Kuhlklay del Weapon Lab: se abre un cajón con la llave de las taquillas.', poi: 'ee-plano-rai' },
        { id: 'rai4', titulo: 'Cañón', texto: 'Abre taquillas de los barracones hasta que salga un Mimic; al matarlo suelta el conjunto del cañón.', poi: 'arma-type-63' },
        { id: 'rai5', titulo: 'Convertidor de éter', texto: 'Mira en el ordenador del Weapon Lab dónde se para el sector tres veces. En la diana junto a Der Wunderfizz, dispara a esas tres posiciones y luego al centro.', poi: 'ventaja-wunderfizz' },
        { id: 'rai6', titulo: 'Célula de energía', texto: 'Cuando salga un Mangler, destrúyele el cañón del brazo mientras carga: suelta una célula sin carga. Ponla en el cargador a la derecha del Arsenal y espera un par de rondas.', poi: 'servicio-arsenal' },
        { id: 'rai7', titulo: 'Monta el arma', texto: 'Con todas las piezas, móntala en la mesa a la izquierda del ordenador de Kuhlklay.', poi: 'ee-plano-rai' }
      ]
    },
    {
      id: 'conejo-juggernog',
      nombre: 'Conejo: Juggernog gratis',
      tipo: 'secundario',
      descripcion: 'Con los tres reactores activos, un minijuego en un bosque oscuro da una caja con recompensas y un Juggernog seguro.',
      pasos: [
        { id: 'bun1', titulo: 'Mira al conejo', texto: 'En la segunda planta del Atrium, mira fijamente unos segundos al peluche del balcón bloqueado. Mejor sin zombis cerca: pierdes el control unos instantes.', poi: 'ee-conejo' },
        { id: 'bun2', titulo: 'Dispara al conejo rosa', texto: 'Apareces en un bosque oscuro. Busca el conejo rosa flotante y dispárale; se teletransporta. Repite hasta tres veces.' },
        { id: 'bun3', titulo: 'Abre la caja', texto: 'Tras el tercer disparo aparece una caja con recompensas, incluido un Juggernog.', poi: 'ee-conejo' }
      ]
    },
    {
      id: 'cancion-lost',
      nombre: 'Canción secreta «Lost»',
      tipo: 'secundario',
      descripcion: 'Interactúa con las tres cintas para que suene «Lost», cantada por Julie Nathanson.',
      pasos: [
        { id: 'lost1', titulo: 'Cinta de Scientist Quarters', texto: 'En un estante de madera junto a las escaleras.', poi: 'intel-cinta-scientist' },
        { id: 'lost2', titulo: 'Cinta de Equipment Storage', texto: 'En un estante a la izquierda del armario metálico cerrado.', poi: 'intel-cinta-equipment' },
        { id: 'lost3', titulo: 'Cinta del Motor Pool', texto: 'En el suelo de la oficina, entre un escritorio y un archivador verde.', poi: 'intel-cinta-motor-pool' }
      ]
    }
  ]
}
