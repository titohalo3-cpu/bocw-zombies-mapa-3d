// Mauer der Toten (Black Ops Cold War, temporada 4). Maqueta aproximada vista desde arriba,
// con el norte hacia -z tal como aparece en el mapa de superficie de la Nazi Zombies Wiki:
// Berlín Oeste al oeste (-x), el Muro y Checkpoint Charlie en el centro (x = 0) con la franja de
// la muerte al norte y al sur, y Berlín Este al este (+x). En Berlín Este: tienda de comestibles
// y ático destruido al noroeste, edificio de apartamentos (inicio) al noreste, fábrica textil y
// azotea Körber al suroeste y hotel al sureste. Bajo tierra (mapa subterráneo de la misma wiki):
// estación fantasma con las vías de norte a sur, piso franco y sala de agujas al norte, sala de
// energía y alcantarillas al oeste, laboratorio tras el muro de ladrillo y pasaje de servicio al
// sureste. Las distancias son aproximadas: los mapas de referencia no tienen escala y la planta
// subterránea se ha encajado bajo la superficie usando los puntos de rápel como referencia.
// Fuentes: Nazi Zombies Wiki (texto y mapas de superficie y subterráneo), codzombified.blogspot.com
// (planos por zonas), Call of Duty Wiki (Tin Man Heart, CRBR-S), codzombieguides.com y la guía
// oficial de callofduty.com. Textos redactados con palabras propias.
export default {
  id: 'mauer-der-toten',
  nombre: 'Mauer der Toten',
  lugar: 'Berlín (Checkpoint Charlie), 1984',
  terreno: 'urbano', // base de la maqueta: asfalto y manzanas de Berlín
  resumen:
    'Berlín dividido por el Muro y tomado por los zombis de Valentina. Se empieza en una azotea de Berlín Este, se baja a la calle y al metro abandonado y se cruza hasta Checkpoint Charlie, donde espera el Pack-a-Punch.',

  niveles: [
    { id: 'subterraneo', nombre: 'Metro y alcantarillas', y: -6 },
    { id: 'calle', nombre: 'Calle', y: 0 },
    { id: 'azoteas', nombre: 'Plantas altas (hotel, ático y fábrica)', y: 6 },
    { id: 'tejado', nombre: 'Azotea de inicio', y: 12 }
  ],

  zonas: [
    // --- Calle: el Muro y Checkpoint Charlie en el centro ---
    { id: 'checkpoint-charlie', nombre: 'Checkpoint Charlie', nivel: 'calle', pos: [0, 0], tam: [10, 12], alto: 2.5, tipo: 'patio',
      puertas: [{ lado: 'o', en: 0.5, ancho: 4 }, { lado: 'e', en: 0.8, ancho: 3 }, { lado: 'n', en: 0.5, ancho: 3 }, { lado: 's', en: 0.5, ancho: 3 }] },
    { id: 'franja-muerte-norte', nombre: 'Franja de la muerte (norte)', nivel: 'calle', pos: [0, -14], tam: [10, 16], alto: 2.5, tipo: 'exterior' },
    { id: 'franja-muerte-sur', nombre: 'Franja de la muerte (sur)', nivel: 'calle', pos: [0, 14], tam: [10, 16], alto: 2.5, tipo: 'exterior' },
    // Berlín Oeste
    { id: 'calle-berlin-oeste', nombre: 'Calle de Berlín Oeste', nivel: 'calle', pos: [-18, 1], tam: [26, 18], alto: 2.5, tipo: 'exterior' },
    { id: 'grandes-almacenes', nombre: 'Grandes almacenes', nivel: 'calle', pos: [-24, -13], tam: [14, 10], alto: 4, tipo: 'interior',
      puertas: [{ lado: 's', en: 0.6, ancho: 3 }] },
    // Berlín Este
    { id: 'calles-berlin-este', nombre: 'Calles de Berlín Este', nivel: 'calle', pos: [16, 1], tam: [22, 14], alto: 2.5, tipo: 'exterior' },
    { id: 'tienda-comestibles', nombre: 'Tienda de comestibles', nivel: 'calle', pos: [10, -11], tam: [10, 10], alto: 4, tipo: 'interior',
      puertas: [{ lado: 's', en: 0.7, ancho: 3 }] },
    { id: 'tienda-militar', nombre: 'Tienda militar y entrada al metro', nivel: 'calle', pos: [18.5, -11], tam: [7, 10], alto: 2.5, tipo: 'patio',
      puertas: [{ lado: 's', en: 0.5, ancho: 3 }] },
    { id: 'tienda-electronica', nombre: 'Tienda de electrónica', nivel: 'calle', pos: [28, -12], tam: [12, 12], alto: 4, tipo: 'interior',
      puertas: [{ lado: 's', en: 0.3, ancho: 3 }, { lado: 's', en: 0.8, ancho: 2.5 }] },
    { id: 'bar-electronica', nombre: 'Bar (Juggernog)', nivel: 'calle', pos: [32, -1.5], tam: [10, 9], alto: 4, tipo: 'interior',
      puertas: [{ lado: 'o', en: 0.5, ancho: 3 }, { lado: 'n', en: 0.46, ancho: 2.5 }] },
    { id: 'pasaje-servicio', nombre: 'Pasaje de servicio (bajada)', nivel: 'calle', pos: [32, 7], tam: [10, 8], alto: 3, tipo: 'tunel',
      puertas: [{ lado: 'o', en: 0.4, ancho: 3 }] },
    { id: 'callejon', nombre: 'Callejón y escalera de la fábrica', nivel: 'calle', pos: [16.5, 12], tam: [11, 8], alto: 3, tipo: 'exterior' },

    // --- Plantas altas ---
    { id: 'atico-destruido', nombre: 'Ático destruido (sobre la tienda de comestibles)', nivel: 'azoteas', pos: [11, -13], tam: [12, 12], alto: 3.5, tipo: 'interior',
      puertas: [{ lado: 'e', en: 0.4, ancho: 3 }] },
    { id: 'apartamentos-5', nombre: 'Apartamentos de la quinta planta', nivel: 'azoteas', pos: [33, -16], tam: [18, 16], alto: 3, tipo: 'interior',
      puertas: [{ lado: 's', en: 0.7, ancho: 3 }] },
    // Tramo de unión aproximado: los planos solo dicen que una puerta (500) une la 5.ª planta con la habitación 301.
    { id: 'pasillo-hotel', nombre: 'Pasillo hacia el hotel (aproximado)', nivel: 'azoteas', pos: [38, -1], tam: [8, 14], alto: 3, tipo: 'interior',
      puertas: [{ lado: 'n', en: 0.33, ancho: 3 }, { lado: 's', en: 0.5, ancho: 3 }] },
    { id: 'hotel', nombre: 'Hotel (pasillos, salón y habitaciones 301-306)', nivel: 'azoteas', pos: [33, 15], tam: [18, 18], alto: 4, tipo: 'interior',
      puertas: [{ lado: 'n', en: 0.78, ancho: 3 }, { lado: 'o', en: 0.25, ancho: 3 }] },
    { id: 'azotea-korber', nombre: 'Azotea Körber', nivel: 'azoteas', pos: [14.5, 10], tam: [19, 8], alto: 2, tipo: 'exterior' },
    { id: 'fabrica-korber', nombre: 'Fábrica textil', nivel: 'azoteas', pos: [13.5, 20], tam: [17, 12], alto: 4, tipo: 'interior',
      puertas: [{ lado: 'n', en: 0.5, ancho: 3 }] },
    { id: 'suite-destrozada', nombre: 'Suite destrozada (Berlín Oeste)', nivel: 'azoteas', pos: [-25, 9], tam: [12, 10], alto: 3.5, tipo: 'interior',
      puertas: [{ lado: 'e', en: 0.5, ancho: 2 }] },

    // --- Azotea de inicio (encima de la 5.ª planta) ---
    { id: 'azotea-apartamentos', nombre: 'Azotea de los apartamentos (inicio)', nivel: 'tejado', pos: [33, -17], tam: [14, 14], alto: 2, tipo: 'exterior' },

    // --- Subterráneo ---
    { id: 'piso-franco', nombre: 'Piso franco y túnel de mantenimiento', nivel: 'subterraneo', pos: [-17, -19], tam: [14, 10], alto: 3, tipo: 'interior',
      puertas: [{ lado: 'e', en: 0.5, ancho: 3 }, { lado: 's', en: 0.7, ancho: 3 }] },
    { id: 'sala-control-agujas', nombre: 'Sala de control de agujas', nivel: 'subterraneo', pos: [-5.5, -20], tam: [9, 8], alto: 3, tipo: 'interior',
      puertas: [{ lado: 'o', en: 0.625, ancho: 3 }, { lado: 'e', en: 0.5, ancho: 3 }] },
    { id: 'estacion-fantasma', nombre: 'Estación fantasma (metro)', nivel: 'subterraneo', pos: [6, -6], tam: [14, 36], alto: 3.5, tipo: 'interior',
      puertas: [{ lado: 'o', en: 0.11, ancho: 3 }, { lado: 'o', en: 0.83, ancho: 3 }, { lado: 'e', en: 0.36, ancho: 3 }, { lado: 'e', en: 0.89, ancho: 3 }] },
    { id: 'sala-energia', nombre: 'Sala de energía', nivel: 'subterraneo', pos: [-14.5, -7], tam: [9, 14], alto: 3, tipo: 'interior',
      puertas: [{ lado: 'n', en: 0.53, ancho: 3 }, { lado: 's', en: 0.5, ancho: 3 }] },
    { id: 'acceso-alcantarillas', nombre: 'Acceso a las alcantarillas', nivel: 'subterraneo', pos: [-10, 6], tam: [18, 12], alto: 3, tipo: 'interior',
      puertas: [{ lado: 'n', en: 0.25, ancho: 3 }, { lado: 'e', en: 0.5, ancho: 3 }, { lado: 'o', en: 0.5, ancho: 4 }] },
    { id: 'laboratorio-secreto', nombre: 'Laboratorio secreto (Endstation)', nivel: 'subterraneo', pos: [-26, 6], tam: [14, 12], alto: 3.5, tipo: 'interior',
      puertas: [{ lado: 'e', en: 0.5, ancho: 4 }] },
    { id: 'escaleras-metro', nombre: 'Escaleras de la entrada del metro', nivel: 'subterraneo', pos: [16.5, -11], tam: [7, 10], alto: 3, tipo: 'tunel',
      puertas: [{ lado: 'o', en: 0.5, ancho: 3 }] },
    { id: 'tunel-servicio', nombre: 'Pasaje de servicio (túnel de mantenimiento)', nivel: 'subterraneo', pos: [23, 8], tam: [20, 8], alto: 3, tipo: 'tunel',
      puertas: [{ lado: 'o', en: 0.5, ancho: 3 }] }
  ],

  // Hitos de la maqueta. Las escaleras marcan dónde se sube o se baja entre plantas
  // (algunas son rápeles o tirolinas en el juego; se indica en el comentario).
  detalles: [
    // El Muro: dos tramos a cada lado de la franja de la muerte
    { tipo: 'muro', nivel: 'calle', pos: [-4.7, -14], tam: [0.6, 16], alto: 3.6 },
    { tipo: 'muro', nivel: 'calle', pos: [4.7, -14], tam: [0.6, 16], alto: 3.6 },
    { tipo: 'muro', nivel: 'calle', pos: [-4.7, 14], tam: [0.6, 16], alto: 3.6 },
    { tipo: 'muro', nivel: 'calle', pos: [4.7, 14], tam: [0.6, 16], alto: 3.6 },
    // Torres de vigilancia con foco (trampas) y barreras del paso fronterizo
    { tipo: 'torre', nivel: 'calle', pos: [0, -15], tam: [2.5, 2.5], alto: 7 },
    { tipo: 'torre', nivel: 'calle', pos: [0, 15], tam: [2.5, 2.5], alto: 7 },
    { tipo: 'barricada', nivel: 'calle', pos: [-2, -3.5], tam: [3, 0.8] },
    { tipo: 'barricada', nivel: 'calle', pos: [2, 3.5], tam: [3, 0.8] },
    { tipo: 'escombros', nivel: 'calle', pos: [2, -19], tam: [3, 2] },
    { tipo: 'escombros', nivel: 'calle', pos: [-2, 19], tam: [3, 2] },
    // Coches abandonados en las dos calles
    { tipo: 'vehiculo', nivel: 'calle', pos: [-20, -3], tam: [4.5, 2], rot: 20 },
    { tipo: 'vehiculo', nivel: 'calle', pos: [-10, 5], tam: [4.5, 2], rot: -10 },
    { tipo: 'vehiculo', nivel: 'calle', pos: [12, 3], tam: [4.5, 2], rot: 80 },
    { tipo: 'vehiculo', nivel: 'calle', pos: [22, -2], tam: [4.5, 2], rot: 15 },
    { tipo: 'contenedor', nivel: 'calle', pos: [-28, -4], tam: [5, 2.4], rot: 90 },
    { tipo: 'contenedor', nivel: 'calle', pos: [19.5, 14], tam: [3, 2] },
    { tipo: 'escombros', nivel: 'calle', pos: [18, 5], tam: [3, 2.5] },
    { tipo: 'escombros', nivel: 'calle', pos: [-26, 6], tam: [3, 2] },
    { tipo: 'barricada', nivel: 'calle', pos: [-12, 9], tam: [4, 0.8] },
    // Plantas altas: el patio interior del hotel, la puerta tapiada de la 305 y el ático en ruinas
    { tipo: 'columnas', nivel: 'azoteas', pos: [33, 15], tam: [8, 6] },
    { tipo: 'barricada', nivel: 'azoteas', pos: [41, 18], tam: [0.8, 2.5] },
    { tipo: 'escombros', nivel: 'azoteas', pos: [13, -10], tam: [4, 3] },
    { tipo: 'torre', nivel: 'tejado', pos: [31, -13], tam: [1.5, 1.5], alto: 6 },
    // Metro: el tren de la vía este, los pilares del andén y las alcantarillas
    { tipo: 'tren', nivel: 'subterraneo', pos: [10.5, -6], tam: [3, 22] },
    { tipo: 'columnas', nivel: 'subterraneo', pos: [6, -6], tam: [1, 22] },
    { tipo: 'columnas', nivel: 'subterraneo', pos: [-10, 6], tam: [12, 1] },
    { tipo: 'escombros', nivel: 'subterraneo', pos: [-18, 3], tam: [1.5, 3] },
    // Subidas y bajadas entre plantas
    { tipo: 'escalera', nivel: 'subterraneo', pos: [17.5, -12], rot: 0, hasta: 'calle' },        // entrada del metro (tienda militar)
    { tipo: 'escalera', nivel: 'subterraneo', pos: [31, 8], rot: 90, hasta: 'calle' },          // pasaje de servicio
    { tipo: 'escalera', nivel: 'subterraneo', pos: [-15, 8], rot: 0, hasta: 'calle' },          // rápel de las alcantarillas a Berlín Oeste
    { tipo: 'escalera', nivel: 'subterraneo', pos: [-21, -16], rot: 0, hasta: 'calle' },        // rápel del piso franco (posición aproximada)
    { tipo: 'escalera', nivel: 'calle', pos: [12.5, 15], rot: 0, hasta: 'azoteas' },            // escalera de la fábrica (dos tramos)
    { tipo: 'escalera', nivel: 'calle', pos: [6.5, -14], rot: 90, hasta: 'azoteas' },           // tirolina eléctrica de la tienda de comestibles al ático
    { tipo: 'escalera', nivel: 'calle', pos: [32, -16], rot: 90, hasta: 'azoteas' },            // tirolinas de la tienda de electrónica a las azoteas
    { tipo: 'escalera', nivel: 'azoteas', pos: [28, -12], rot: 180, hasta: 'tejado' }           // tejado hundido entre la azotea de inicio y la 5.ª planta
  ],

  pois: [
    // --- Ventajas (todas a 2500 la primera; cada una siguiente sube 500) ---
    { id: 'tombstone', nombre: 'Tombstone Soda', categoria: 'ventaja', nivel: 'azoteas', pos: [38, 7.2, -23.4], rot: 0, color: '#6b7a8f', descripcion: 'En los apartamentos de la quinta planta, justo debajo de la azotea de inicio. Al caer, deja una lápida con tu equipo que puedes recuperar.' },
    { id: 'stamin-up', nombre: 'Stamin-Up', categoria: 'ventaja', nivel: 'azoteas', pos: [24.6, 7.2, 20], rot: 90, color: '#f2b134', descripcion: 'En el salón del hotel. Más velocidad al correr y esprint más largo.' },
    { id: 'quick-revive', nombre: 'Quick Revive', categoria: 'ventaja', nivel: 'azoteas', pos: [9, 7.2, -18.4], rot: 0, color: '#3fb6e8', descripcion: 'En el ático destruido, junto a la tirolina. Regeneras vida antes y reanimas más rápido.' },
    { id: 'speed-cola', nombre: 'Speed Cola', categoria: 'ventaja', nivel: 'azoteas', pos: [16, 7.2, 13.4], rot: 180, color: '#5cc95c', descripcion: 'Justo fuera de la fábrica textil, en la azotea Körber. Recargas y blindaje más rápidos.' },
    { id: 'juggernog', nombre: 'Juggernog', categoria: 'ventaja', nivel: 'calle', pos: [36.4, 1.2, -1.5], rot: -90, color: '#e0453a', descripcion: 'Al fondo del bar de Berlín Este, frente a la tienda de comestibles. Aumenta la vida máxima.' },
    { id: 'mule-kick', nombre: 'Mule Kick', categoria: 'ventaja', nivel: 'subterraneo', pos: [-0.4, -4.8, -12], rot: 90, color: '#8a9a3b', descripcion: 'En el andén oeste del metro, al otro lado de las vías según se baja de Berlín Este. Permite llevar un tercer arma.' },
    { id: 'deadshot', nombre: 'Deadshot Daiquiri', categoria: 'ventaja', nivel: 'subterraneo', pos: [16, -4.8, 11.4], rot: 180, color: '#9b6bd6', descripcion: 'Al final del pasaje de servicio, cerca de la estación. Se llega desde la bajada a la derecha del callejón. Mejora la puntería a la cabeza.' },
    { id: 'elemental-pop', nombre: 'Elemental Pop', categoria: 'ventaja', nivel: 'subterraneo', pos: [-10.6, -4.8, -3], rot: -90, color: '#ff7ac8', descripcion: 'En la sala de energía. Los disparos pueden activar al azar un efecto de munición.' },
    { id: 'wunderfizz', nombre: 'Der Wunderfizz', categoria: 'ventaja', nivel: 'calle', pos: [-26, 1.2, -17.4], rot: 0, color: '#36d1c4', descripcion: 'Dentro de los grandes almacenes de Berlín Oeste. Da una ventaja aleatoria; Death Perception solo se consigue aquí.' },

    // --- Armas de pared ---
    { id: 'arma-diamatti', nombre: 'Diamatti (750)', categoria: 'arma', nivel: 'azoteas', pos: [30, 7.2, -8.6], rot: 180, descripcion: 'Pistola ráfaga en la quinta planta, nada más bajar de la azotea de inicio (algunas guías la sitúan en la propia azotea).' },
    { id: 'arma-gailo', nombre: 'Gailo SA12 (1000)', categoria: 'arma', nivel: 'azoteas', pos: [34, 7.2, 6.6], rot: 0, descripcion: 'Escopeta semiautomática junto a la habitación 301 del hotel.' },
    { id: 'arma-hauer', nombre: 'Hauer 77 (1000)', categoria: 'arma', nivel: 'azoteas', pos: [16.4, 7.2, -12], rot: -90, descripcion: 'Escopeta de bombeo en el ático destruido.' },
    { id: 'arma-mp5', nombre: 'MP5 (1250)', categoria: 'arma', nivel: 'azoteas', pos: [5.6, 7.2, 20], rot: 90, descripcion: 'Subfusil dentro de la fábrica textil.' },
    { id: 'arma-ak74u', nombre: 'AK-74u (1250)', categoria: 'arma', nivel: 'calle', pos: [9, 1.2, 7.4], rot: 180, descripcion: 'Subfusil a la izquierda al salir del callejón a la calle de Berlín Este.' },
    { id: 'arma-ksp', nombre: 'KSP 45 (2250)', categoria: 'arma', nivel: 'calle', pos: [10, 1.2, -15.4], rot: 0, descripcion: 'Subfusil en la tienda de comestibles.' },
    { id: 'arma-type63', nombre: 'Type 63 (1500)', categoria: 'arma', nivel: 'calle', pos: [15.6, 1.2, -11], rot: 90, descripcion: 'Fusil táctico dentro de la tienda militar, junto a la bajada al metro.' },
    { id: 'arma-qbz', nombre: 'QBZ-83', categoria: 'arma', nivel: 'calle', pos: [4.4, 1.2, 9], rot: -90, descripcion: 'Fusil de asalto en la franja sur, a la derecha del Pack-a-Punch si llegas desde Berlín Oeste. La wiki indica 1275, precio poco habitual que no hemos podido confirmar.' },
    { id: 'arma-stoner', nombre: 'Stoner 63 (2250)', categoria: 'arma', nivel: 'calle', pos: [-12, 1.2, 9.4], rot: 180, descripcion: 'Ametralladora ligera en el cobertizo metálico de la calle de Berlín Oeste.' },
    { id: 'arma-pellington', nombre: 'Pellington 703 (3000)', categoria: 'arma', nivel: 'azoteas', pos: [-30.4, 7.2, 9], rot: 90, descripcion: 'Fusil de francotirador en la suite destrozada.' },
    { id: 'arma-m16', nombre: 'M16 (1500)', categoria: 'arma', nivel: 'subterraneo', pos: [6.6, -4.8, -2], rot: 90, descripcion: 'Fusil de asalto en el andén central, entre las dos vías del metro.' },
    { id: 'arma-rpd', nombre: 'RPD (2250)', categoria: 'arma', nivel: 'subterraneo', pos: [-6, -4.8, -23.4], rot: 0, descripcion: 'Ametralladora ligera en la sala de control de agujas, la sala más cercana a Mule Kick.' },
    { id: 'arma-krig', nombre: 'Krig 6 (1750)', categoria: 'arma', nivel: 'subterraneo', pos: [-18, -4.8, -23.4], rot: 0, descripcion: 'Fusil de asalto en el túnel de mantenimiento, junto al piso franco.' },
    { id: 'arma-milano', nombre: 'Milano 821 (2250)', categoria: 'arma', nivel: 'subterraneo', pos: [-18.4, -4.8, -8], rot: 90, descripcion: 'Subfusil en la sala de energía.' },
    { id: 'arma-xm4', nombre: 'XM4 (1750)', categoria: 'arma', nivel: 'subterraneo', pos: [-8, -4.8, 11.4], rot: 180, descripcion: 'Fusil de asalto en el acceso a las alcantarillas, junto a un Arsenal.' },

    // --- Caja misteriosa (950 por tirada) ---
    { id: 'caja-azotea-inicio', nombre: 'Caja misteriosa: azotea de inicio', categoria: 'caja', nivel: 'tejado', pos: [37, 13.2, -23.4], rot: 0, descripcion: 'Uno de los puntos posibles de la caja, en la azotea donde empieza la partida.' },
    { id: 'caja-hotel', nombre: 'Caja misteriosa: hotel', categoria: 'caja', nivel: 'azoteas', pos: [33, 7.2, 23.4], rot: 180, descripcion: 'En el pasillo del hotel. Puede dar el CRBR-S.' },
    { id: 'caja-atico', nombre: 'Caja misteriosa: ático destruido', categoria: 'caja', nivel: 'azoteas', pos: [11, 7.2, -7.6], rot: 180, descripcion: 'Punto posible de la caja dentro del ático destruido.' },
    { id: 'caja-fabrica', nombre: 'Caja misteriosa: azotea Körber', categoria: 'caja', nivel: 'azoteas', pos: [7, 7.2, 6.6], rot: 0, descripcion: 'Punto posible de la caja en la azotea Körber, junto a la fábrica textil.' },
    { id: 'caja-calle-este', nombre: 'Caja misteriosa: calles de Berlín Este', categoria: 'caja', nivel: 'calle', pos: [8, 1.2, -5.4], rot: 0, descripcion: 'Punto posible de la caja en la calle, cerca de la puerta de la tienda de comestibles.' },
    { id: 'caja-metro', nombre: 'Caja misteriosa: metro', categoria: 'caja', nivel: 'subterraneo', pos: [6.6, -4.8, -9], rot: 90, descripcion: 'Punto posible de la caja en el andén entre las vías de la estación fantasma.' },
    { id: 'caja-tunel', nombre: 'Caja misteriosa: túnel de mantenimiento', categoria: 'caja', nivel: 'subterraneo', pos: [-11, -4.8, -23.4], rot: 0, descripcion: 'Punto posible de la caja en el túnel que une el piso franco con la sala de agujas.' },

    // --- Pack-a-Punch, mesas y Arsenales ---
    { id: 'pack-a-punch', nombre: 'Pack-a-Punch', categoria: 'servicio', nivel: 'calle', pos: [4.4, 1.2, -1], modelo: 'pap', rot: -90, descripcion: 'En Checkpoint Charlie, en el lado que da a Berlín Este, junto a la puerta de 1750. Tras encender la energía hay que matar al Disciple que lo protege. Mejoras: 5000, 15 000 y 30 000.' },
    { id: 'interruptor-energia', nombre: 'Interruptor de energía', categoria: 'servicio', nivel: 'subterraneo', pos: [-14.5, -4.8, -7], modelo: 'generador', rot: 0, descripcion: 'En el centro de la sala de energía, junto a la caja de fusibles. Al accionarlo saltan los fusibles viejos; coloca los dos de los Tempest y vuelve a activarlo.' },
    { id: 'mesa-fabricacion', nombre: 'Mesa de fabricación', categoria: 'servicio', nivel: 'calle', pos: [5.6, 1.2, -14], rot: 90, descripcion: 'Dentro de la tienda de comestibles. Equipo, placas de blindaje y armas de apoyo a cambio de chatarra.' },
    { id: 'arsenal-hotel', nombre: 'Arsenal (hotel)', categoria: 'servicio', nivel: 'azoteas', pos: [27, 7.2, 6.6], modelo: 'arsenal', rot: 0, descripcion: 'En el pasillo del hotel. Mejora la rareza del arma y el blindaje.' },
    { id: 'arsenal-electronica', nombre: 'Arsenal (tienda de electrónica)', categoria: 'servicio', nivel: 'calle', pos: [33.4, 1.2, -14], modelo: 'arsenal', rot: -90, descripcion: 'Dentro de la tienda de electrónica de Berlín Este.' },
    { id: 'arsenal-franja', nombre: 'Arsenal (franja sur)', categoria: 'servicio', nivel: 'calle', pos: [4.4, 1.2, 16], modelo: 'arsenal', rot: -90, descripcion: 'En la franja de la muerte del sur, al lado de la QBZ-83. Ojo con el foco de la torre.' },
    { id: 'arsenal-alcantarillas', nombre: 'Arsenal (alcantarillas)', categoria: 'servicio', nivel: 'subterraneo', pos: [-8, -4.8, 0.6], modelo: 'arsenal', rot: 0, descripcion: 'En el acceso a las alcantarillas, cerca de la XM4.' },

    // --- Trampas ---
    { id: 'trampa-torre-norte', nombre: 'Torre de vigilancia (norte)', categoria: 'trampa', nivel: 'calle', pos: [0, 1.2, -13], descripcion: 'Torreta con foco de la franja de la muerte: dispara a todo lo que ilumina. Si la activas como trampa (2000), solo apunta a enemigos.' },
    { id: 'trampa-torre-sur', nombre: 'Torre de vigilancia (sur)', categoria: 'trampa', nivel: 'calle', pos: [0, 1.2, 13], descripcion: 'Segunda torre de la franja de la muerte; funciona igual que la del norte.' },

    // --- Intel y coleccionables ---
    { id: 'cinta-dorada-fabrica', nombre: 'Cinta dorada 1 (Amoeba)', categoria: 'intel', nivel: 'azoteas', pos: [12, 7.2, 17], descripcion: 'Sobre un maniquí junto a la puerta de la fábrica textil que baja a la calle.' },
    { id: 'cinta-dorada-electronica', nombre: 'Cinta dorada 2 (Amoeba)', categoria: 'intel', nivel: 'calle', pos: [30, 1.2, -9], descripcion: 'En la segunda estantería de la tienda de electrónica, cerca de la salida hacia Juggernog.' },
    { id: 'cinta-dorada-suite', nombre: 'Cinta dorada 3 (Amoeba)', categoria: 'intel', nivel: 'azoteas', pos: [-26, 7.2, 12], descripcion: 'En una mesa de la suite destrozada, apoyada en una maceta.' },

    // --- Easter Egg ---
    { id: 'ee-tempest-calle', nombre: 'Tempest de Berlín Este (fusible 1)', categoria: 'ee', nivel: 'calle', pos: [18, 1.2, 0], descripcion: 'Recorre las calles y tiendas de Berlín Este hasta que aparezca un Tempest; al morir suelta el primer fusible.' },
    { id: 'ee-tempest-alcantarillas', nombre: 'Tempest de las alcantarillas (fusible 2)', categoria: 'ee', nivel: 'subterraneo', pos: [-12, -4.8, 6], descripcion: 'El segundo Tempest aparece en la zona de alcantarillado y suelta el otro fusible.' },
    { id: 'ee-habitacion-305', nombre: 'Habitación 305 del hotel', categoria: 'ee', nivel: 'azoteas', pos: [40, 7.2, 18], descripcion: 'Puerta tapiada: la derriba un zombi con Brain Rot. Dentro están las manos de Klaus (cadáver de la cama) y la caja fuerte del CRBR-S.' },
    { id: 'ee-klaus', nombre: 'Klaus', categoria: 'ee', nivel: 'subterraneo', pos: [-19, -4.8, -18], descripcion: 'Robot sentado en el piso franco. Necesita batería y manos; luego lucha contigo y se vuelve a llamar con las radios amarillas (2000).' },
    { id: 'ee-estacion-mejora', nombre: 'Estación de mejora de Klaus', categoria: 'ee', nivel: 'azoteas', pos: [18, 7.2, 15], descripcion: 'Junto a la pared de la fábrica textil. Pantallas rojas: Klaus aún no tiene bajas suficientes; verdes: listo para mejorar.' },
    { id: 'ee-excavaciones', nombre: 'Excavaciones de la franja', categoria: 'ee', nivel: 'calle', pos: [-2, 1.2, 18], descripcion: 'Puntos de excavación en ambas franjas: dan chatarra, munición y equipo. Uno al azar esconde la antena parabólica de microondas.' },
    { id: 'ee-laboratorio', nombre: 'Laboratorio secreto', categoria: 'ee', nivel: 'subterraneo', pos: [-26, -4.8, 6], descripcion: 'Tras el muro de ladrillo del fondo de las alcantarillas. Pedestal de bidones, armario de señuelos y portal de la batalla final.' },
    { id: 'ee-recolector', nombre: 'Recolector de esencia (posible)', categoria: 'ee', nivel: 'subterraneo', pos: [-5, -4.8, 9], descripcion: 'Caja mediana con luces verdes. Salen tres por partida al azar entre: alcantarillas (junto a la XM4), cobertizo de la Stoner 63, callejón, taquilla del metro, azotea Körber, ático destruido y callejón entre el bar y la electrónica.' },
    { id: 'ee-vias-klaus', nombre: 'Vías del este (Klaus)', categoria: 'ee', nivel: 'subterraneo', pos: [10, -4.8, -10], descripcion: 'Manda a Klaus a la vía más al este, enfrente de Mule Kick: levantará las manos para parar el tren.' },
    { id: 'ee-palanca-agujas', nombre: 'Palanca de cambio de vías', categoria: 'ee', nivel: 'subterraneo', pos: [-2, -4.8, -18], descripcion: 'En los terminales de la sala de control de agujas. Desvía un tren de dos vagones hacia Klaus.' },
    { id: 'ee-terminal-requiem', nombre: 'Terminal de Requiem', categoria: 'ee', nivel: 'subterraneo', pos: [-22, -4.8, -16], descripcion: 'Ordenador con el logo rojo de Requiem en el piso franco. Con la tarjeta de Rico se desbloquea y lleva al Disruptor Dimensional.' },
    { id: 'ee-antena', nombre: 'Torre de antenas', categoria: 'ee', nivel: 'tejado', pos: [30, 13.2, -12], descripcion: 'En la azotea de inicio. Derríbala con el CRBR-S para conseguir la antena del casco de hackeo. Aquí cae también el segundo rayo del Disruptor.' },
    { id: 'ee-transistor', nombre: 'Radiocasetes (transistor)', categoria: 'ee', nivel: 'calle', pos: [26, 1.2, -15], descripcion: 'Hay tres radiocasetes en la tienda de electrónica; destrúyelos con el CRBR-S hasta que uno suelte el transistor.' },
    { id: 'ee-placas', nombre: 'Caja verde de la taquilla (placas)', categoria: 'ee', nivel: 'subterraneo', pos: [11, -4.8, -14], descripcion: 'Encima del cartel de la taquilla del andén, junto a las escaleras de Berlín Este. Al romperla con el CRBR-S caen las placas electrónicas.' },
    { id: 'ee-mesa-uranio', nombre: 'Mesa de trabajo (tienda militar)', categoria: 'ee', nivel: 'calle', pos: [20, 1.2, -9], descripcion: 'Mesa para montar el dispositivo de uranio. Hay otra en la calle de Berlín Oeste.' },
    { id: 'ee-tirolina', nombre: 'Tirolina ático–azotea Körber', categoria: 'ee', nivel: 'azoteas', pos: [12, 7.2, 7], descripcion: 'Coloca un dispositivo de uranio en cada extremo: chocan en el centro y sueltan la roca de uranio estable.' },
    { id: 'ee-taquilla-luz-negra', nombre: 'Taquilla de la luz negra', categoria: 'ee', nivel: 'subterraneo', pos: [-8.5, -4.8, -20], descripcion: 'Taquilla con un 0 negro encima, en la sala de control de agujas. Klaus la abre de un golpe y dentro está el accesorio de luz negra.' },
    { id: 'ee-numero-1', nombre: 'Número oculto 1 (caja fuerte)', categoria: 'ee', nivel: 'azoteas', pos: [8, 7.2, 24], descripcion: 'Un «1» pintado en la pared de la fábrica textil; con la luz negra se ve la primera cifra de la combinación.' },
    { id: 'ee-numero-2', nombre: 'Número oculto 2 (caja fuerte)', categoria: 'ee', nivel: 'subterraneo', pos: [29, -4.8, 6], descripcion: 'En el pasaje de servicio, hacia la subida a Berlín Este (punto exacto aproximado). La luz negra revela la segunda cifra.' },
    { id: 'ee-numero-3', nombre: 'Número oculto 3 (caja fuerte)', categoria: 'ee', nivel: 'calle', pos: [13, 1.2, -9], descripcion: 'En la tienda de comestibles. La luz negra revela la tercera cifra.' }
  ],

  guias: [
    {
      id: 'tin-man-heart',
      nombre: 'Tin Man Heart (Easter Egg principal)',
      tipo: 'principal',
      descripcion:
        'Detener a Valentina e impedir que el Forsaken cruce. Requisitos: energía, Pack-a-Punch, Klaus mejorado al menos una vez y el CRBR-S con el kit Blazer.',
      pasos: [
        { id: 'fusible-1', titulo: 'Primer fusible', texto: 'Baja a la calle de Berlín Este y recórrela hasta que aparezca un Tempest. Mátalo y recoge el fusible eléctrico.', poi: 'ee-tempest-calle' },
        { id: 'fusible-2', titulo: 'Segundo fusible', texto: 'En la zona de alcantarillado aparece otro Tempest. Elimínalo para conseguir el segundo fusible.', poi: 'ee-tempest-alcantarillas' },
        { id: 'energia', titulo: 'Encender la energía', texto: 'En la sala de energía acciona el interruptor (saltan los fusibles viejos), coloca los dos nuevos y vuelve a accionarlo.', poi: 'interruptor-energia' },
        { id: 'pack-a-punch', titulo: 'Liberar el Pack-a-Punch', texto: 'Sube por los rápeles a Berlín Oeste y ve a Checkpoint Charlie. Interactúa con la máquina y mata al Disciple apuntando a la cara.', poi: 'pack-a-punch' },
        { id: 'manos', titulo: 'Manos de Klaus', texto: 'Pon el mod de munición Brain Rot a un arma. Haz que un zombi infectado derribe la puerta de la habitación 305 y coge las manos del cadáver de la cama.', poi: 'ee-habitacion-305' },
        { id: 'bateria', titulo: 'Batería de Klaus', texto: 'A partir de la ronda 10 aparece el Krasny Soldat; al matarlo suelta la batería.' },
        { id: 'activar-klaus', titulo: 'Activar a Klaus', texto: 'Lleva las manos y la batería al piso franco e interactúa con Klaus. Luchará contigo un rato antes de irse a recargar.', poi: 'ee-klaus' },
        { id: 'mejorar-klaus', titulo: 'Mejorar a Klaus una vez', texto: 'Consigue la antena de microondas en las excavaciones de la franja, móntala en la estación de mejora y completa la mejora (ver guía de Klaus).', poi: 'ee-estacion-mejora' },
        { id: 'crbrs-blazer', titulo: 'CRBR-S con Blazer', texto: 'Saca el CRBR-S de la caja o de la caja fuerte de la 305. El kit Blazer lo sueltan los zombis al azar; recógelo para convertir el arma en rayo.' },
        { id: 'abrir-laboratorio', titulo: 'Abrir el laboratorio', texto: 'En las alcantarillas manda a Klaus contra el muro del fondo. Dispara al muro reforzado con el Blazer hasta que desaparezca y sobrevive a la oleada de Tormentors.', poi: 'ee-laboratorio' },
        { id: 'bidones', titulo: 'Colocar los bidones', texto: 'Coge los tres bidones vacíos del pedestal y colócalos en los tres recolectores de esencia de la partida (cajas con luces verdes).', poi: 'ee-recolector' },
        { id: 'cargar-bidones', titulo: 'Cargar los bidones', texto: 'Abre con el Blazer el armario del laboratorio y coge un señuelo. Lánzalo junto a un recolector, mata a los Tempest y lleva el bidón cargado al pedestal. Repite con los tres.', poi: 'ee-laboratorio' },
        { id: 'klaus-vias', titulo: 'Klaus en las vías', texto: 'Con Klaus mejorado, mándalo a la vía más al este, frente a Mule Kick, hasta que levante las manos.', poi: 'ee-vias-klaus' },
        { id: 'parar-tren', titulo: 'Detener el tren', texto: 'En la sala de control de agujas tira de la palanca. Klaus para el tren: sube rápido y coge la cabeza nuclear y la tarjeta de Rico antes de que arranque.', poi: 'ee-palanca-agujas' },
        { id: 'terminal', titulo: 'Terminal de Requiem', texto: 'Usa la tarjeta en el terminal del piso franco y navega hasta el Disruptor Dimensional. El acceso queda denegado de momento.', poi: 'ee-terminal-requiem' },
        { id: 'casco-hackeo', titulo: 'Casco de hackeo', texto: 'Con el CRBR-S consigue la antena (azotea de inicio), el transistor (radiocasetes de la electrónica) y las placas (caja verde del metro). Móntalo en Klaus mientras está sentado.', poi: 'ee-antena' },
        { id: 'disruptor', titulo: 'Disparar el Disruptor', texto: 'Activa el Disruptor en el terminal. El rayo cae en Checkpoint Charlie con un Megaton Apex, dos Mimic Apex y una horda. Mata al Megaton y a sus divisiones.', poi: 'pack-a-punch' },
        { id: 'uranio', titulo: 'Fabricar el uranio', texto: 'Tienes 5 minutos. Lleva cada trozo de uranio a una mesa de trabajo (tienda militar o Berlín Oeste) para montar el dispositivo. El uranio te hace daño mientras lo cargas.', poi: 'ee-mesa-uranio' },
        { id: 'tirolina', titulo: 'Choque en la tirolina', texto: 'Coloca un dispositivo en cada extremo de la tirolina entre el ático y la azotea Körber. Recoge la roca resultante y llévala al pedestal del laboratorio.', poi: 'ee-tirolina' },
        { id: 'segundo-uranio', titulo: 'Repetir el uranio', texto: 'En la ronda siguiente repite el Disruptor; esta vez el rayo cae en la azotea de inicio. Si se agota el tiempo, la partida termina.', poi: 'ee-antena' },
        { id: 'valentina', titulo: 'Combate contra Valentina', texto: 'Aparece en el laboratorio. Rompe su escudo y cúbrete cuando cargue la bola azul (mata de un golpe). Huye al ático, a Berlín Este, a Checkpoint Charlie y a Berlín Oeste antes de volver al laboratorio.', poi: 'ee-laboratorio' },
        { id: 'escoltar-klaus', titulo: 'Escoltar a Klaus', texto: 'Tras la cinemática, protege a Klaus mientras lleva la cabeza nuclear al portal. Si cae, la partida termina en fracaso.', poi: 'ee-laboratorio' }
      ]
    },
    {
      id: 'mejoras-klaus',
      nombre: 'Mejoras completas de Klaus',
      tipo: 'secundario',
      descripcion: 'Klaus tiene tres mejoras que le dan armas con Pack-a-Punch, munición especial y aspecto nuevo.',
      pasos: [
        { id: 'antena-microondas', titulo: 'Antena de microondas', texto: 'Excava en los puntos de las dos franjas de la muerte hasta que uno suelte la antena parabólica.', poi: 'ee-excavaciones' },
        { id: 'montar-antena', titulo: 'Montar la antena', texto: 'Colócala encima de la estación de mejora de la fábrica textil.', poi: 'ee-estacion-mejora' },
        { id: 'bajas', titulo: '40 bajas', texto: 'Llama a Klaus y deja que mate 40 zombis. Las pantallas de la estación pasan de rojo a verde.' },
        { id: 'mejora-1', titulo: 'Primera mejora', texto: 'Mete a Klaus en la estación y defiéndelo un minuto de hordas y jefes menores. Sale con un arma con Pack-a-Punch nivel 1.', poi: 'ee-estacion-mejora' },
        { id: 'luz-negra', titulo: 'Luz negra', texto: 'Lleva a Klaus a la taquilla con un 0 negro de la sala de control de agujas para que la abra y coge la luz negra.', poi: 'ee-taquilla-luz-negra' },
        { id: 'disquetes', titulo: 'Dos disquetes', texto: 'Ilumina las cajas eléctricas de las paredes: las buenas muestran la cara de Klaus. Haz que Klaus las abra y recoge los dos disquetes (aparecen al azar).' },
        { id: 'mejoras-2-3', titulo: 'Mejoras 2 y 3', texto: 'Vuelve a meter a Klaus en la estación e interactúa dos veces: primero gana Pack-a-Punch nivel 3 y después un mod de munición.', poi: 'ee-estacion-mejora' }
      ]
    },
    {
      id: 'crbrs-gratis',
      nombre: 'CRBR-S gratis (caja fuerte)',
      tipo: 'secundario',
      descripcion: 'Consigue el arma maravilla sin depender de la caja misteriosa.',
      pasos: [
        { id: 'requisitos', titulo: 'Requisitos', texto: 'Ten abierta la habitación 305 (zombi con Brain Rot) y a Klaus activado.', poi: 'ee-habitacion-305' },
        { id: 'luz-negra', titulo: 'Luz negra', texto: 'Manda a Klaus a abrir la taquilla de la sala de control de agujas y equipa la luz negra.', poi: 'ee-taquilla-luz-negra' },
        { id: 'cifra-1', titulo: 'Primera cifra', texto: 'En la fábrica textil busca el «1» pintado y alumbra la pared para leer la cifra en tinta invisible.', poi: 'ee-numero-1' },
        { id: 'cifra-2', titulo: 'Segunda cifra', texto: 'Haz lo mismo con el «2» del pasaje de servicio.', poi: 'ee-numero-2' },
        { id: 'cifra-3', titulo: 'Tercera cifra', texto: 'Y con el «3» de la tienda de comestibles.', poi: 'ee-numero-3' },
        { id: 'caja-fuerte', titulo: 'Abrir la caja fuerte', texto: 'Introduce cada cifra en su rueda de la caja fuerte de la 305 (los zombis te ignoran mientras lo haces) y coge el CRBR-S.', poi: 'ee-habitacion-305' }
      ]
    },
    {
      id: 'amoeba',
      nombre: 'Canción «Amoeba»',
      tipo: 'secundario',
      descripcion: 'Tres cintas doradas activan la canción del mapa una vez por partida y la desbloquean en el reproductor.',
      pasos: [
        { id: 'cinta-1', titulo: 'Cinta de la fábrica', texto: 'Interactúa con la cinta sobre el maniquí junto a la puerta de la fábrica textil.', poi: 'cinta-dorada-fabrica' },
        { id: 'cinta-2', titulo: 'Cinta de la electrónica', texto: 'Recoge la cinta de la segunda estantería de la tienda de electrónica.', poi: 'cinta-dorada-electronica' },
        { id: 'cinta-3', titulo: 'Cinta de la suite', texto: 'La última está en una mesa de la suite destrozada de Berlín Oeste. Al cogerla suena la canción.', poi: 'cinta-dorada-suite' }
      ]
    }
  ]
}
