// Forsaken (Black Ops Cold War, temporada 6). Distribución tomada del mapa mural que hay junto a
// cada teletransporte del juego (norte hacia -z): Main Street arriba, la zona de preparación a la
// izquierda, la Torre de observación en el centro, Anytown abajo y el búnker a la derecha. Dentro
// de cada zona se han seguido los planos por zonas de codzombified (Main Street, Anytown Oeste y
// Este, torre) orientándolos con las conexiones que describe la guía oficial. Como casi todo se
// une por teletransportes, las distancias entre bloques son aproximadas.
// Fuentes: guía oficial de callofduty.com, codzombified.blogspot.com (mapa mural y planos),
// Call of Duty Wiki (Forsaken, Pyrrhic Victory), codzombieguides.com y Turtle Beach.
// Textos redactados con palabras propias.
export default {
  id: 'forsaken',
  nombre: 'Forsaken',
  lugar: 'Complejo de Omega en el óblast de Zakarpatska (Ucrania, URSS), 1985',
  terreno: 'yermo', // base de la maqueta: complejo industrial abandonado
  resumen:
    'Final de la saga de Cold War: el equipo Requiem se infiltra en un complejo soviético con un pueblo americano falso, Anytown, para rescatar a Zykov antes que Kravchenko. La energía ya está encendida, pero el bloqueo de seguridad obliga a llegar a la Torre de observación.',

  niveles: [
    { id: 'bunker', nombre: 'Búnker', y: -6 },
    { id: 'superficie', nombre: 'Superficie', y: 0 },
    { id: 'alto', nombre: 'Azoteas y torre', y: 6 }
  ],

  zonas: [
    // --- Superficie: inicio y Main Street (noroeste) ---
    { id: 'zona-preparacion', nombre: 'Zona de preparación (inicio)', nivel: 'superficie', pos: [-37, -3], tam: [14, 16], alto: 2, tipo: 'patio' },
    { id: 'control', nombre: 'Control (Checkpoint)', nivel: 'superficie', pos: [-30, -20], tam: [12, 10], alto: 3, tipo: 'patio',
      puertas: [{ lado: 'e', en: 0.5, ancho: 4 }] },
    { id: 'calle-principal', nombre: 'Main Street', nivel: 'superficie', pos: [-13, -19], tam: [22, 8], alto: 3, tipo: 'exterior' },
    { id: 'beach-pizza', nombre: 'Beach Pizza', nivel: 'superficie', pos: [-20.5, -26.5], tam: [7, 7], alto: 3.5, tipo: 'interior',
      puertas: [{ lado: 's', en: 0.5, ancho: 2 }] },
    { id: 'almacen-10', nombre: 'Almacén 10', nivel: 'superficie', pos: [-12, -26.5], tam: [10, 7], alto: 4, tipo: 'interior',
      puertas: [{ lado: 's', en: 0.3, ancho: 3 }] },
    { id: 'almacen-5', nombre: 'Almacén 5 (planta baja)', nivel: 'superficie', pos: [-12, -11.5], tam: [12, 7], alto: 4, tipo: 'interior',
      puertas: [{ lado: 'n', en: 0.3, ancho: 3 }] },
    // Zona final del Easter Egg, al fondo de Main Street (posición aproximada: no sale en el mapa mural)
    { id: 'fase-plaza', nombre: 'Plaza del pueblo y puerta de contención (solo EE)', nivel: 'superficie', pos: [5, -20], tam: [14, 14], alto: 2.5, tipo: 'exterior' },

    // --- Superficie: Anytown (suroeste) ---
    { id: 'videoclub-arcade', nombre: 'Videoclub y salón recreativo', nivel: 'superficie', pos: [-29, 20.5], tam: [8, 13], alto: 4, tipo: 'interior',
      puertas: [{ lado: 'e', en: 0.3, ancho: 3 }, { lado: 'e', en: 0.7, ancho: 3 }] },
    { id: 'anytown-oeste', nombre: 'Anytown Oeste (calle)', nivel: 'superficie', pos: [-19.5, 19.5], tam: [11, 15], alto: 2.5, tipo: 'exterior' },
    { id: 'cine', nombre: 'Cine', nivel: 'superficie', pos: [-19.5, 8], tam: [11, 8], alto: 5, tipo: 'interior',
      puertas: [{ lado: 's', en: 0.5, ancho: 3 }, { lado: 'e', en: 0.5, ancho: 3 }] },
    { id: 'tienda-tv', nombre: 'Tienda de televisores', nivel: 'superficie', pos: [-10, 21.5], tam: [8, 11], alto: 3.5, tipo: 'interior',
      puertas: [{ lado: 'o', en: 0.4, ancho: 3 }, { lado: 'n', en: 0.5, ancho: 3 }] },
    { id: 'anytown-este', nombre: 'Anytown Este (calle)', nivel: 'superficie', pos: [-6, 10], tam: [16, 12], alto: 2.5, tipo: 'exterior' },
    { id: 'burger-town', nombre: 'Burger Town', nivel: 'superficie', pos: [-9, 0], tam: [10, 8], alto: 3.5, tipo: 'interior',
      puertas: [{ lado: 's', en: 0.5, ancho: 3 }, { lado: 'e', en: 0.5, ancho: 3 }] },
    { id: 'bar', nombre: 'Bar (planta baja)', nivel: 'superficie', pos: [6, 9], tam: [8, 10], alto: 4, tipo: 'interior',
      puertas: [{ lado: 'o', en: 0.4, ancho: 3 }, { lado: 'n', en: 0.3, ancho: 3 }] },
    { id: 'procesado-combustible', nombre: 'Procesado de combustible', nivel: 'superficie', pos: [1, -1], tam: [10, 10], alto: 2.5, tipo: 'patio',
      puertas: [{ lado: 's', en: 0.5, ancho: 3 }, { lado: 'o', en: 0.6, ancho: 3 }] },

    // --- Azoteas y torre ---
    { id: 'torre-observacion', nombre: 'Torre de observación', nivel: 'alto', pos: [3, -9], tam: [10, 10], alto: 4, tipo: 'interior',
      puertas: [{ lado: 'o', en: 0.3, ancho: 2 }] },
    { id: 'azotea-almacen-5', nombre: 'Azoteas del Almacén 5', nivel: 'alto', pos: [-12, -11.5], tam: [12, 7], alto: 1.5, tipo: 'exterior' },
    { id: 'azotea-almacen-10', nombre: 'Azoteas del Almacén 10', nivel: 'alto', pos: [-12, -26.5], tam: [10, 7], alto: 1.5, tipo: 'exterior' },
    { id: 'azotea-videoclub', nombre: 'Azotea del videoclub (llegada a Anytown)', nivel: 'alto', pos: [-28, 19.5], tam: [10, 15], alto: 2, tipo: 'patio' },
    { id: 'pasarela-azoteas', nombre: 'Pasarela hacia las azoteas de Anytown Este', nivel: 'alto', pos: [-18.5, 13.5], tam: [9, 3], alto: 2.5, tipo: 'tunel' },
    { id: 'azotea-burger', nombre: 'Azotea de Burger Town', nivel: 'alto', pos: [-9, 0], tam: [10, 8], alto: 1.5, tipo: 'exterior' },
    { id: 'bar-planta-alta', nombre: 'Bar (planta alta y balcón)', nivel: 'alto', pos: [6, 9], tam: [8, 10], alto: 3, tipo: 'interior',
      puertas: [{ lado: 'n', en: 0.5, ancho: 3 }] },

    // --- Búnker (este) ---
    { id: 'entrada-bunker', nombre: 'Entrada del búnker', nivel: 'bunker', pos: [40, 1], tam: [8, 18], alto: 3, tipo: 'interior',
      puertas: [{ lado: 'o', en: 0.2, ancho: 3 }, { lado: 'o', en: 0.72, ancho: 3 }] },
    { id: 'oficinas-sala-juntas', nombre: 'Oficinas y sala de juntas', nivel: 'bunker', pos: [31, 5], tam: [10, 10], alto: 3, tipo: 'interior',
      puertas: [{ lado: 'e', en: 0.5, ancho: 3 }] },
    { id: 'amplificador-acelerador', nombre: 'Sala del amplificador', nivel: 'bunker', pos: [22, -6], tam: [28, 12], alto: 4.5, tipo: 'interior',
      puertas: [{ lado: 'e', en: 0.63, ancho: 4 }, { lado: 'n', en: 0.5, ancho: 4 }] },
    { id: 'anillo-acelerador', nombre: 'Acelerador de partículas', nivel: 'bunker', pos: [22, -18], tam: [20, 12], alto: 4.5, tipo: 'interior',
      puertas: [{ lado: 's', en: 0.5, ancho: 4 }] }
  ],

  // Hitos de la maqueta. Las escaleras marcan dónde se sube a las azoteas.
  detalles: [
    // La Fase: grietas de éter oscuro hacia la plaza del final
    { tipo: 'grieta', nivel: 'superficie', pos: [5, -20], tam: [10, 3], rot: 30 },
    { tipo: 'grieta', nivel: 'superficie', pos: [-9, -19], tam: [8, 1.5] },
    // Estructura de la torre, que se alza entre Main Street y Anytown
    { tipo: 'torre', nivel: 'superficie', pos: [3, -10], tam: [4, 4], alto: 6 },
    // Zona de preparación: vehículos y suministros dentro del vallado
    { tipo: 'vehiculo', nivel: 'superficie', pos: [-36, 3], tam: [5, 2.4], rot: 10 },
    { tipo: 'contenedor', nivel: 'superficie', pos: [-41, -6], tam: [5, 2.4] },
    { tipo: 'contenedor', nivel: 'superficie', pos: [-33, -8], tam: [4, 2.2], rot: 90 },
    { tipo: 'arbol', nivel: 'superficie', pos: [-31, -10] },
    { tipo: 'arbol', nivel: 'superficie', pos: [-43, 4] },
    // Main Street: control de acceso, coche y pasarela derrumbada
    { tipo: 'barricada', nivel: 'superficie', pos: [-30, -15.5], tam: [4, 0.8] },
    { tipo: 'vehiculo', nivel: 'superficie', pos: [-17, -19], tam: [4.5, 2], rot: 5 },
    { tipo: 'escombros', nivel: 'superficie', pos: [-6, -21], tam: [3, 2] },
    { tipo: 'puente', nivel: 'alto', pos: [-13, -19], tam: [3, 8] },
    // Anytown: coches abandonados, escombros que cortan la calle y árboles
    { tipo: 'vehiculo', nivel: 'superficie', pos: [-20, 18], tam: [4.5, 2], rot: 30 },
    { tipo: 'vehiculo', nivel: 'superficie', pos: [-17, 24], tam: [4.5, 2], rot: -20 },
    { tipo: 'vehiculo', nivel: 'superficie', pos: [-3, 10], tam: [4.5, 2], rot: 80 },
    { tipo: 'escombros', nivel: 'superficie', pos: [-3, 14], tam: [4, 2.5] },
    { tipo: 'arbol', nivel: 'superficie', pos: [-24, 26] },
    // Procesado de combustible: depósito central y contenedor
    { tipo: 'cupula', nivel: 'superficie', pos: [-1, -3], tam: [3, 3] },
    { tipo: 'contenedor', nivel: 'superficie', pos: [4, 2], tam: [3, 2] },
    // Búnker: el acelerador, pilares y la barrera del bloqueo hacia la sala de juntas
    { tipo: 'acelerador', nivel: 'bunker', pos: [22, -18], tam: [14, 9] },
    { tipo: 'columnas', nivel: 'bunker', pos: [40, -2], tam: [1, 10] },
    { tipo: 'columnas', nivel: 'bunker', pos: [22, -6], tam: [16, 1] },
    { tipo: 'barricada', nivel: 'bunker', pos: [36.6, 5], tam: [0.8, 3] },
    // Subidas a las azoteas
    { tipo: 'escalera', nivel: 'superficie', pos: [-16.5, -13], rot: 0, hasta: 'alto' },     // escaleras en zigzag del Almacén 5
    { tipo: 'escalera', nivel: 'superficie', pos: [-9, -28], rot: 180, hasta: 'alto' },      // escaleras del Almacén 10
    { tipo: 'escalera', nivel: 'superficie', pos: [-26.5, 15], rot: 90, hasta: 'alto' },     // del videoclub a su azotea
    { tipo: 'escalera', nivel: 'superficie', pos: [3.5, 12], rot: 0, hasta: 'alto' },        // a la planta alta del bar
    { tipo: 'escalera', nivel: 'superficie', pos: [-5.5, 2], rot: -90, hasta: 'alto' }       // a la azotea de Burger Town
  ],

  pois: [
    // --- Ventajas (2500 la primera; cada una siguiente sube 500) ---
    { id: 'death-perception', nombre: 'Death Perception', categoria: 'ventaja', nivel: 'superficie', pos: [-43.4, 1.2, -2], rot: 90, color: '#c96f2e', descripcion: 'En la zona de preparación, disponible desde el principio. Ves a los enemigos a través de camiones y paredes.' },
    { id: 'juggernog', nombre: 'Juggernog', categoria: 'ventaja', nivel: 'superficie', pos: [-35.4, 1.2, -20], rot: 90, color: '#e0453a', descripcion: 'En el Control, la primera zona tras el teletransporte (punto exacto aproximado). Aumenta la vida máxima.' },
    { id: 'tombstone', nombre: 'Tombstone Soda', categoria: 'ventaja', nivel: 'superficie', pos: [-4, 1.2, -15.6], rot: 180, color: '#6b7a8f', descripcion: 'Al fondo de Main Street, cerca de la puerta de contención, entre Beach Pizza, Radio House y Surf Shack.' },
    { id: 'quick-revive', nombre: 'Quick Revive', categoria: 'ventaja', nivel: 'superficie', pos: [-9, 1.2, -8.6], rot: 180, color: '#3fb6e8', descripcion: 'En el Almacén 5 (puerta de la derecha desde el rápel de Main Street). Que esté en la planta baja es una suposición.' },
    { id: 'stamin-up', nombre: 'Stamin-Up', categoria: 'ventaja', nivel: 'superficie', pos: [-12, 1.2, -29.4], rot: 0, color: '#f2b134', descripcion: 'En el Almacén 10, entrando por la puerta de la izquierda junto a Beach Pizza.' },
    { id: 'mule-kick', nombre: 'Mule Kick', categoria: 'ventaja', nivel: 'superficie', pos: [-32.4, 1.2, 20], rot: 90, color: '#8a9a3b', descripcion: 'En el videoclub y salón recreativo de Anytown Oeste. Permite un tercer arma.' },
    { id: 'speed-cola', nombre: 'Speed Cola', categoria: 'ventaja', nivel: 'alto', pos: [-32.4, 7.2, 14], rot: 90, color: '#5cc95c', descripcion: 'Subiendo las escaleras del videoclub, en la pasarela de la azotea, junto a una mesa de fabricación.' },
    { id: 'elemental-pop', nombre: 'Elemental Pop', categoria: 'ventaja', nivel: 'superficie', pos: [-11, 1.2, -3.4], rot: 0, color: '#ff7ac8', descripcion: 'Dentro de Burger Town, al lado de un fusil de asalto de pared.' },
    { id: 'deadshot', nombre: 'Deadshot Daiquiri', categoria: 'ventaja', nivel: 'superficie', pos: [9.4, 1.2, 9], rot: -90, color: '#9b6bd6', descripcion: 'En la planta baja del bar de Anytown Este.' },
    { id: 'phd-slider', nombre: 'PhD Slider', categoria: 'ventaja', nivel: 'alto', pos: [-1.4, 7.2, -11], rot: 90, color: '#4a5bd6', descripcion: 'En la Torre de observación. Al deslizarte haces explosiones; muy útil saltando desde las azoteas.' },
    { id: 'wunderfizz', nombre: 'Der Wunderfizz', categoria: 'ventaja', nivel: 'bunker', pos: [30, -4.8, 0.6], rot: 0, color: '#36d1c4', descripcion: 'En la sala de juntas del búnker; el camino se abre al levantar el bloqueo. Ventaja aleatoria.' },

    // --- Armas de pared (la guía oficial indica el tipo, no siempre el modelo) ---
    { id: 'arma-pistolas-preparacion', nombre: 'Pistolas (zona de preparación)', categoria: 'arma', nivel: 'superficie', pos: [-37, 1.2, -10.4], rot: 0, descripcion: 'Dos pistolas de pared en el vallado de inicio.' },
    { id: 'arma-escopeta-control', nombre: 'Escopeta de bombeo', categoria: 'arma', nivel: 'superficie', pos: [-30, 1.2, -24.4], rot: 0, descripcion: 'En el Control, cerca de Juggernog. Buena arma secundaria para las primeras rondas.' },
    { id: 'arma-subfusil-main', nombre: 'Bullfrog (1250, Main Street)', categoria: 'arma', nivel: 'superficie', pos: [-10, 1.2, -15.6], rot: 180, descripcion: 'Subfusil en Main Street, junto a la mesa de fabricación y la puerta del Almacén 5.' },
    { id: 'arma-semiauto-almacen10', nombre: 'Escopeta semiautomática (Almacén 10)', categoria: 'arma', nivel: 'superficie', pos: [-7.6, 1.2, -27], rot: -90, descripcion: 'Escopeta potente dentro del Almacén 10, cerca de Stamin-Up.' },
    { id: 'arma-tactico-almacen5', nombre: 'Fusil táctico (Almacén 5)', categoria: 'arma', nivel: 'superficie', pos: [-17.4, 1.2, -11], rot: 90, descripcion: 'Dentro del Almacén 5, cerca de Quick Revive.' },
    { id: 'arma-asalto-videoclub-azotea', nombre: 'Fusil de asalto (azotea del videoclub)', categoria: 'arma', nivel: 'alto', pos: [-28, 7.2, 26.4], rot: 180, descripcion: 'En la azotea donde se llega por teletransporte desde Main Street.' },
    { id: 'arma-subfusil-videoclub', nombre: 'Subfusil (videoclub)', categoria: 'arma', nivel: 'superficie', pos: [-28, 1.2, 14.6], rot: 0, descripcion: 'Dentro del videoclub y salón recreativo.' },
    { id: 'arma-francotirador-pasarela', nombre: 'Fusil de francotirador (pasarela)', categoria: 'arma', nivel: 'alto', pos: [-18, 7.2, 12.6], rot: 0, descripcion: 'En la pasarela que lleva de la azotea del videoclub hacia las azoteas de Anytown Este.' },
    { id: 'arma-subfusil-cine', nombre: 'Milano 821 (1250, fuera del cine)', categoria: 'arma', nivel: 'superficie', pos: [-16, 1.2, 12.6], rot: 0, descripcion: 'En la calle de Anytown Oeste, justo delante de la puerta del cine.' },
    { id: 'arma-asalto-cine', nombre: 'Fusil de asalto (cine)', categoria: 'arma', nivel: 'superficie', pos: [-24.4, 1.2, 8], rot: 90, descripcion: 'Dentro del cine; la cafetería del cine lleva directa a Anytown Este.' },
    { id: 'arma-tactico-tv', nombre: 'Fusil táctico (tienda de TV)', categoria: 'arma', nivel: 'superficie', pos: [-6.6, 1.2, 22], rot: -90, descripcion: 'En la tienda de televisores, el camino más directo a Anytown Este.' },
    { id: 'arma-asalto-burger', nombre: 'Fusil de asalto (Burger Town)', categoria: 'arma', nivel: 'superficie', pos: [-8, 1.2, -3.4], rot: 0, descripcion: 'Junto a la máquina de Elemental Pop.' },
    { id: 'arma-type63-combustible', nombre: 'Type 63 (1500)', categoria: 'arma', nivel: 'superficie', pos: [-3.4, 1.2, -3], rot: 90, descripcion: 'Fusil táctico a la entrada de Procesado de combustible.' },
    { id: 'arma-rpd-bar', nombre: 'Ametralladora ligera RPD (bar)', categoria: 'arma', nivel: 'alto', pos: [9.4, 7.2, 6], rot: -90, descripcion: 'En la planta de arriba del bar, junto a un Arsenal y a una recreativa tapada.' },
    { id: 'arma-subfusil-bunker', nombre: 'Subfusil (entrada del búnker)', categoria: 'arma', nivel: 'bunker', pos: [43.4, -4.8, 0], rot: -90, descripcion: 'En el pasillo de la entrada del búnker, camino de la puerta del amplificador.' },
    { id: 'arma-asalto-amplificador', nombre: 'Fusil de asalto (amplificador)', categoria: 'arma', nivel: 'bunker', pos: [14, -4.8, -0.6], rot: 180, descripcion: 'En la sala del amplificador.' },
    { id: 'arma-francotirador-torre', nombre: 'Fusil de francotirador (torre)', categoria: 'arma', nivel: 'alto', pos: [-1.4, 7.2, -8], rot: 90, descripcion: 'En la Torre de observación, junto a PhD Slider. Dispara desde arriba, pero sal antes de que suba la radiación.' },

    // --- Caja misteriosa ---
    { id: 'caja-main-street', nombre: 'Caja misteriosa: Main Street', categoria: 'caja', nivel: 'superficie', pos: [-20, 1.2, -22.4], rot: 0, descripcion: 'Ubicación aproximada, sin confirmar en los planos. Los rectángulos del mapa mural junto a cada teletransporte marcan todos los puntos de la caja y se iluminan donde está ahora.' },
    { id: 'caja-anytown-oeste', nombre: 'Caja misteriosa: Anytown Oeste', categoria: 'caja', nivel: 'superficie', pos: [-21, 1.2, 12.6], rot: 0, descripcion: 'Punto posible de la caja en la calle de Anytown Oeste, cerca del cine.' },
    { id: 'caja-anytown-este', nombre: 'Caja misteriosa: Anytown Este', categoria: 'caja', nivel: 'superficie', pos: [1.4, 1.2, 11], rot: -90, descripcion: 'Punto posible de la caja junto a la puerta de la planta baja del bar.' },
    { id: 'caja-amplificador', nombre: 'Caja misteriosa: búnker', categoria: 'caja', nivel: 'bunker', pos: [20, -4.8, -11.4], rot: 0, descripcion: 'Ubicación aproximada dentro de la sala del amplificador. Consulta el mapa mural para ver el punto activo de la caja.' },

    // --- Pack-a-Punch, mesas y Arsenales ---
    { id: 'pack-a-punch', nombre: 'Pack-a-Punch', categoria: 'servicio', nivel: 'alto', pos: [4, 7.2, -9], modelo: 'pap', rot: -90, descripcion: 'En la sala de la consola de la Torre de observación, junto al teletransporte de vuelta a la zona de preparación. Mejoras: 5000, 15 000 y 30 000.' },
    { id: 'arsenal-mesa-preparacion', nombre: 'Arsenal y mesa de fabricación (inicio)', categoria: 'servicio', nivel: 'superficie', pos: [-30.6, 1.2, 0], modelo: 'arsenal', rot: -90, descripcion: 'En la zona de preparación. La mesa fabrica las nuevas armas de apoyo Hand Cannon y ARC-XD.' },
    { id: 'inductor-rampage', nombre: 'Inductor Rampage', categoria: 'servicio', nivel: 'superficie', pos: [-38, 1.2, 4.4], modelo: 'generador', rot: 180, descripcion: 'En la zona de preparación. Acelera la aparición y la velocidad de los zombis si quieres más reto.' },
    { id: 'arsenal-main-street', nombre: 'Arsenal (Main Street)', categoria: 'servicio', nivel: 'superficie', pos: [-6, 1.2, -22.4], modelo: 'arsenal', rot: 0, descripcion: 'En la acera norte de Main Street, hacia el fondo de la calle.' },
    { id: 'mesa-main-street', nombre: 'Mesa de fabricación (Main Street)', categoria: 'servicio', nivel: 'superficie', pos: [-13, 1.2, -15.6], rot: 180, descripcion: 'Junto a la Bullfrog, al lado de la puerta del Almacén 5.' },
    { id: 'arsenal-bar', nombre: 'Arsenal (planta alta del bar)', categoria: 'servicio', nivel: 'alto', pos: [2.6, 7.2, 11], modelo: 'arsenal', rot: 90, descripcion: 'Arriba del bar, al lado de la RPD.' },
    { id: 'arsenal-mesa-amplificador', nombre: 'Arsenal y mesa de fabricación (búnker)', categoria: 'servicio', nivel: 'bunker', pos: [35.4, -4.8, -10], modelo: 'arsenal', rot: -90, descripcion: 'En la sala del amplificador. Buen sitio para rellenar blindaje antes de la torre.' },

    // --- Trampas ---
    { id: 'trampa-helicoptero', nombre: 'Helicóptero Hind colgante', categoria: 'trampa', nivel: 'superficie', pos: [-6, 1.2, 5], descripcion: 'Por 2000 el helicóptero suspendido sobre Anytown dispara un buen rato a los enemigos cercanos. Uno de sus cuatro activadores está en el balcón superior del bar.' },

    // --- Intel y coleccionables ---
    { id: 'mapa-mural', nombre: 'Mapa mural del complejo', categoria: 'intel', nivel: 'alto', pos: [-24, 7.2, 20], descripcion: 'Al llegar por teletransporte a la azotea del videoclub. Muestra cómo se conectan las zonas y los puntos de la caja misteriosa.' },
    { id: 'dispensador-fichas', nombre: 'Dispensador de fichas de recreativa', categoria: 'intel', nivel: 'superficie', pos: [-30, 1.2, 25], descripcion: 'En el salón recreativo. Un golpe cuerpo a cuerpo da una ficha gratis; también se compran (10 000) o caen de los zombis. Solo puedes llevar una.' },

    // --- Easter Egg y teletransportes ---
    { id: 'ee-tp-preparacion', nombre: 'Teletransporte de la zona de preparación', categoria: 'ee', nivel: 'superficie', pos: [-38, 1.2, -9], modelo: 'teletransporte', descripcion: 'Actívalo nada más empezar: aquí las rondas pasan muy rápido. Tras unos segundos de defensa, cruza al Control.' },
    { id: 'ee-tp-main-street', nombre: 'Teletransporte de las azoteas de Main Street', categoria: 'ee', nivel: 'alto', pos: [-7, 7.2, -14], modelo: 'teletransporte', descripcion: 'Arriba de los almacenes (punto aproximado). Lleva a la azotea del videoclub, en Anytown Oeste.' },
    { id: 'ee-pieza-freidora', nombre: 'Jaula de freidora', categoria: 'ee', nivel: 'superficie', pos: [-6, 1.2, 2], descripcion: 'Pieza del teletransporte roto: en la cocina de Burger Town.' },
    { id: 'ee-pieza-tubo', nombre: 'Tubo de rayos catódicos', categoria: 'ee', nivel: 'superficie', pos: [-9, 1.2, 24], descripcion: 'Pieza del teletransporte: en una estantería de la tienda de televisores.' },
    { id: 'ee-pieza-lente', nombre: 'Lente de enfoque', categoria: 'ee', nivel: 'superficie', pos: [-22, 1.2, 6], descripcion: 'Pieza del teletransporte: en el cine. Su sitio varía (un banco o la mano de un maniquí).' },
    { id: 'ee-pieza-placa', nombre: 'Placa de circuitos', categoria: 'ee', nivel: 'superficie', pos: [-30, 1.2, 17], descripcion: 'Pieza del teletransporte: en el videoclub y salón recreativo.' },
    { id: 'ee-tp-combustible', nombre: 'Teletransporte de Fuel Processing', categoria: 'ee', nivel: 'superficie', pos: [2, 1.2, -4], modelo: 'teletransporte', descripcion: 'Está roto: se repara con las cuatro piezas de Anytown y lleva a la entrada del búnker.' },
    { id: 'ee-tp-entrada-bunker', nombre: 'Teletransporte de la entrada del búnker', categoria: 'ee', nivel: 'bunker', pos: [40, -4.8, 8], modelo: 'teletransporte', descripcion: 'Punto de llegada desde Fuel Processing, al fondo del pasillo de entrada.' },
    { id: 'ee-tp-amplificador', nombre: 'Teletransporte del amplificador', categoria: 'ee', nivel: 'bunker', pos: [10, -4.8, -10], modelo: 'teletransporte', descripcion: 'Al acercarte se pone rojo y sale una Abominación. Mátala (es muy resistente) para usarlo y subir a la torre.' },
    { id: 'ee-tp-torre', nombre: 'Teletransportes de la torre', categoria: 'ee', nivel: 'alto', pos: [3, 7.2, -5.5], modelo: 'teletransporte', descripcion: 'Uno trae desde el amplificador del búnker; el otro, que se abre al levantar el bloqueo, vuelve a la zona de preparación.' },
    { id: 'ee-boton-bloqueo', nombre: 'Botón rojo del bloqueo', categoria: 'ee', nivel: 'alto', pos: [0, 7.2, -11], descripcion: 'En la consola principal de la torre. Levanta el bloqueo, activa el Pack-a-Punch y abre rápeles, tirolinas y nuevos caminos.' },
    { id: 'ee-boton-persianas', nombre: 'Botón junto a las persianas', categoria: 'ee', nivel: 'alto', pos: [-1.4, 7.2, -6], descripcion: 'Entre el teletransporte del búnker y la sala de la consola. Inicia la misión principal con una cinemática.' },
    { id: 'ee-boya', nombre: 'Boya de la sala de juntas', categoria: 'ee', nivel: 'bunker', pos: [35, -4.8, 9], descripcion: 'Flota en una esquina. Una Abominación que embista esa esquina la tira y deja la unidad de alojamiento.' },
    { id: 'ee-grand-prix', nombre: 'Recreativa Grand Prix', categoria: 'ee', nivel: 'superficie', pos: [-26, 1.2, 25], descripcion: 'Se reactiva con un efecto eléctrico sobre un zombi cercano (Tesla Storm, Dead Wire…). Luego da un ARC-XD especial por 2000.' },
    { id: 'ee-tanques-combustible', nombre: 'Tanques de procesado', categoria: 'ee', nivel: 'superficie', pos: [4, 1.2, 0], descripcion: 'Activa uno de los cuatro tanques: la zona se bloquea hasta que se llenan y luego cae el depósito central.' },
    { id: 'ee-cristal-preparacion', nombre: 'Cristal de éter (inicio)', categoria: 'ee', nivel: 'superficie', pos: [-34, 1.2, 2], descripcion: 'Aparece al empezar la misión. Rompe sus orbes y luego el cristal con el Chrysalax en modo Savager.' },
    { id: 'ee-cristal-almacen5', nombre: 'Cristal de éter (azoteas del Almacén 5)', categoria: 'ee', nivel: 'alto', pos: [-12, 7.2, -11], descripcion: 'Segundo cristal gigante, en las azoteas sobre Main Street.' },
    { id: 'ee-cristal-amplificador', nombre: 'Cristal de éter (amplificador)', categoria: 'ee', nivel: 'bunker', pos: [24, -4.8, -6], descripcion: 'Tercer cristal gigante, en la sala del amplificador.' },
    { id: 'ee-mesa-neutralizador', nombre: 'Mesa del neutralizador', categoria: 'ee', nivel: 'superficie', pos: [-4, 1.2, -19], descripcion: 'Al fondo de Main Street, frente a la pasarela derrumbada y el muro de la Fase. Aquí se monta el Neutralizador de Eterio.' },
    { id: 'ee-puerta-contencion', nombre: 'Puerta de contención de la plaza', categoria: 'ee', nivel: 'superficie', pos: [-1, 1.2, -20], descripcion: 'Final del camino por la Fase, al fondo de Main Street (ubicación aproximada). Antes de abrirla aparecen Wunderfizz, Pack-a-Punch, munición, Arsenal y mesa.' },
    { id: 'ee-cristal-oficina', nombre: 'Cristal morado de la oficina', categoria: 'ee', nivel: 'bunker', pos: [28, -4.8, 3], descripcion: 'Para el Chrysalax: haz que el rayo eléctrico de una Abominación lo golpee y suelta un cristal pequeño.' },
    { id: 'ee-donuts-jim', nombre: 'Jim’s Donuts', categoria: 'ee', nivel: 'superficie', pos: [-20, 1.2, -16], descripcion: 'Tienda de Main Street (posición aproximada). Dos rondas después de iniciar la misión cae un orbe naranja tras el mostrador; acercarse desata una defensa con jefes menores.' },
    { id: 'ee-tanque-agua', nombre: 'Tanque de agua del acelerador', categoria: 'ee', nivel: 'bunker', pos: [16, -4.8, -18], descripcion: 'Deposita aquí los tres cristales y consigue bajas cuerpo a cuerpo delante: del agua sale el Chrysalax.' },
    { id: 'ee-bubby', nombre: 'Bubby (animatrónico)', categoria: 'ee', nivel: 'superficie', pos: [-9, 1.2, 6], descripcion: 'Conejo animatrónico a la puerta de Burger Town, en la calle de Anytown Este. Al meterle el peluche por detrás empieza la defensa de «Samantha’s Ballad».' },
    { id: 'ee-agujero-conejo', nombre: 'Asfalto quemado (peluche)', categoria: 'ee', nivel: 'superficie', pos: [-9, 1.2, 14.5], descripcion: 'Uno de los tres agujeros: delante de Burger Town y la tienda de TV. Los otros están fuera del videoclub y fuera del cine.' },
    { id: 'ee-puerta-beach-pizza', nombre: 'Puerta de Beach Pizza', categoria: 'ee', nivel: 'superficie', pos: [-20.5, 1.2, -23.6], descripcion: 'Puerta de madera junto al mostrador. Con Aether Shroud cargado la atraviesas y encuentras a Ronald Raygun.' }
  ],

  guias: [
    {
      id: 'pyrrhic-victory',
      nombre: 'Pyrrhic Victory (Easter Egg principal)',
      tipo: 'principal',
      descripcion:
        'Llegar a la torre, liberar a la Forsaken… y encerrarla. Hace falta el Chrysalax para varias partes. La energía ya está encendida desde el inicio.',
      pasos: [
        { id: 'teletransporte-inicio', titulo: 'Salir de la zona de inicio', texto: 'Activa el teletransporte de la zona de preparación, aguanta la defensa y cruza al Control. Si no lo activas, las rondas avanzan a toda velocidad.', poi: 'ee-tp-preparacion' },
        { id: 'main-street', titulo: 'Bajar a Main Street', texto: 'En el Control abre la tirolina de la pasarela superior (750) y baja a Main Street.' },
        { id: 'almacenes', titulo: 'Subir a las azoteas', texto: 'Abre el Almacén 5 (1000) o el 10, sube las escaleras en zigzag y abre la verja del teletransporte (1000) para ir a Anytown.' },
        { id: 'anytown', titulo: 'Abrir Anytown', texto: 'Abre las tres puertas (1250 cada una): videoclub y recreativos, cine y tienda de TV. El teletransporte de Fuel Processing está roto.', poi: 'ee-tp-combustible' },
        { id: 'pieza-freidora', titulo: 'Jaula de freidora', texto: 'Recógela en la cocina de Burger Town.', poi: 'ee-pieza-freidora' },
        { id: 'pieza-tubo', titulo: 'Tubo de rayos catódicos', texto: 'Está en una estantería de la tienda de TV.', poi: 'ee-pieza-tubo' },
        { id: 'pieza-lente', titulo: 'Lente de enfoque', texto: 'Búscala en el cine; puede estar en un banco o en la mano de un maniquí.', poi: 'ee-pieza-lente' },
        { id: 'pieza-placa', titulo: 'Placa de circuitos', texto: 'Está en el videoclub y salón recreativo.', poi: 'ee-pieza-placa' },
        { id: 'reparar-teletransporte', titulo: 'Reparar el teletransporte', texto: 'Monta las cuatro piezas en el teletransporte de Fuel Processing y viaja a la entrada del búnker.', poi: 'ee-tp-combustible' },
        { id: 'bunker', titulo: 'Cruzar el búnker', texto: 'Abre la gran puerta azul (1500). En el teletransporte del fondo sale una Abominación: espera a que deje de ser invulnerable, mátala y úsalo.', poi: 'ee-tp-amplificador' },
        { id: 'levantar-bloqueo', titulo: 'Levantar el bloqueo', texto: 'En la Torre de observación pulsa el botón rojo de la consola. Se activa el Pack-a-Punch y se abren nuevos caminos.', poi: 'ee-boton-bloqueo' },
        { id: 'iniciar-mision', titulo: 'Iniciar la misión', texto: 'Pulsa el botón junto a las persianas. En la cinemática Zykov resulta ser la Forsaken y el complejo se llena de éter oscuro.', poi: 'ee-boton-persianas' },
        { id: 'chrysalax', titulo: 'Conseguir el Chrysalax', texto: 'Sácalo de la caja o hazlo gratis con los tres cristales y el tanque de agua del acelerador (ver guía secundaria).', poi: 'ee-tanque-agua' },
        { id: 'unidad-alojamiento', titulo: 'Unidad de alojamiento', texto: 'Entra en la sala de juntas para que aparezca una Abominación y haz que embista la esquina de la boya flotante. Recoge la pieza.', poi: 'ee-boya' },
        { id: 'monitor', titulo: 'Dispositivo de monitorización', texto: 'Reactiva la Grand Prix con daño eléctrico y paga 2000. Conduce el ARC-XD a la tienda de TV, tira la rejilla de detrás del mostrador y detona en la trastienda.', poi: 'ee-grand-prix' },
        { id: 'deposito', titulo: 'Depósito de combustible', texto: 'En Fuel Processing activa un tanque y defiende la zona hasta que se llenen todos; recoge el depósito central que cae.', poi: 'ee-tanques-combustible' },
        { id: 'cristal-1', titulo: 'Primer fragmento', texto: 'Rompe los orbes del cristal de la zona de inicio y el cristal con el Savager. Lanza el fragmento a la boca de la Abominación que sale para catalizarlo.', poi: 'ee-cristal-preparacion' },
        { id: 'cristal-2', titulo: 'Segundo fragmento', texto: 'Repite con el cristal de las azoteas del Almacén 5. Los fragmentos caducan: guárdalos en el depósito.', poi: 'ee-cristal-almacen5' },
        { id: 'cristal-3', titulo: 'Tercer fragmento', texto: 'Repite con el cristal del amplificador. Los zombis morados extra no dan esencia.', poi: 'ee-cristal-amplificador' },
        { id: 'neutralizador', titulo: 'Montar el neutralizador', texto: 'Construye el Neutralizador de Eterio en la mesa de Main Street y espera su arranque. Interactuar después es el punto sin retorno.', poi: 'ee-mesa-neutralizador' },
        { id: 'cruzar-fase', titulo: 'Cruzar la Fase', texto: 'Avanza por la Fase manteniendo el combustible: recoge fragmentos catalizados por el camino (solo uno a la vez).' },
        { id: 'plaza', titulo: 'Puerta de la plaza', texto: 'Al llegar se apaga el neutralizador y aparecen Wunderfizz, Pack-a-Punch, munición, Arsenal y mesa. Prepárate y abre la puerta.', poi: 'ee-puerta-contencion' },
        { id: 'fase-1', titulo: 'Jefe: hombros', texto: 'Samantha recoge esencia de los zombis que mueren bajo ella y carga las torretas de eterio. Rompe los cristales y dispara a los hombros.' },
        { id: 'fase-2', titulo: 'Jefe: pecho', texto: 'Tras una visión del futuro vuelves a la plaza. Esquiva el láser de los ojos y destruye el cristal del pecho; aparecen Krasny Soldat.' },
        { id: 'fase-3', titulo: 'Jefe: cabeza', texto: 'Destruye el último punto débil de la cabeza y aguanta el daño constante hasta que Samantha encierra a la Forsaken.' }
      ]
    },
    {
      id: 'chrysalax-gratis',
      nombre: 'Chrysalax gratis',
      tipo: 'secundario',
      descripcion: 'El arma maravilla del mapa (hacha y arma de fuego) sin pasar por la caja. Requiere el Pack-a-Punch activo.',
      pasos: [
        { id: 'inicio', titulo: 'Pulsar el botón', texto: 'Pulsa el botón junto a las persianas de la torre y mira o salta la cinemática.', poi: 'ee-boton-persianas' },
        { id: 'cristal-morado', titulo: 'Cristal de la oficina', texto: 'Ponte junto al cristal morado de la oficina hasta que el rayo de una Abominación lo golpee. Recoge el cristal pequeño.', poi: 'ee-cristal-oficina' },
        { id: 'orbe-naranja', titulo: 'Orbe de Jim’s Donuts', texto: 'Dos rondas después del botón, el orbe cae tras el mostrador. Acércate, mata a Plaguehounds, Mimics y Tempests y coge el cristal naranja.', poi: 'ee-donuts-jim' },
        { id: 'tormentor', titulo: 'Cristal del Tormentor', texto: 'Quema a un Tormentor con el lanzallamas de la mesa de fabricación o con Ring of Fire; suelta el último cristal. Main Street es buen sitio.' },
        { id: 'tanque', titulo: 'Tanque de agua', texto: 'Mete los tres cristales en el tanque del acelerador y haz bajas cuerpo a cuerpo delante hasta que explote y salga el Chrysalax.', poi: 'ee-tanque-agua' }
      ]
    },
    {
      id: 'samanthas-ballad',
      nombre: 'Canción «Samantha’s Ballad» (Bubby)',
      tipo: 'secundario',
      descripcion: 'Requiere PhD Slider mejorado a nivel V en el menú, el Pack-a-Punch activo y haber comprado PhD Slider.',
      pasos: [
        { id: 'peluche', titulo: 'Buscar el peluche', texto: 'Deslízate desde las azoteas sobre los tres parches de asfalto quemado (Burger Town/TV, videoclub y cine). Pueden soltar potenciadores o el conejito de peluche.', poi: 'ee-agujero-conejo' },
        { id: 'bubby', titulo: 'Activar a Bubby', texto: 'Mete el peluche por la parte de atrás de Bubby, en Burger Town.', poi: 'ee-bubby' },
        { id: 'defensa', titulo: 'Defender a Bubby', texto: 'Protégelo unos 2-3 minutos de zombis, Krasny Soldat y Tormentors. Si falla, no se puede repetir en la partida.', poi: 'ee-bubby' },
        { id: 'cinta', titulo: 'Recoger la cinta', texto: 'Aparece un cofre de botín y la cinta dorada: al cogerla suena la canción y queda desbloqueada.', poi: 'ee-bubby' }
      ]
    },
    {
      id: 'ronald-raygun',
      nombre: 'Repartos de pizza de Ronald Raygun',
      tipo: 'secundario',
      descripcion: 'Minijuego con recompensas aleatorias, que pueden incluir una Ray Gun. Hay que entrar con Aether Shroud equipado.',
      pasos: [
        { id: 'shroud', titulo: 'Atravesar la puerta', texto: 'Con Aether Shroud cargado, úsalo frente a la puerta de madera de Beach Pizza. Dentro está Ronald Raygun bailando entre pizzas.', poi: 'ee-puerta-beach-pizza' },
        { id: 'abrir', titulo: 'Abrir desde dentro', texto: 'Desbloquea la puerta de madera para poder entrar y salir.', poi: 'ee-puerta-beach-pizza' },
        { id: 'repartos', titulo: 'Repartir pizzas', texto: 'Lleva una pizza cada vez, contra reloj, a la planta baja del videoclub, al cine, a la planta baja del bar y a Burger Town.' },
        { id: 'premios', titulo: 'Cobrar', texto: 'Vuelve con Ronald después de cada reparto para recibir un premio aleatorio.', poi: 'ee-puerta-beach-pizza' }
      ]
    }
  ]
}
