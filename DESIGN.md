# DESIGN — Aether Atlas

## Concepto

Un expediente de campo de un laboratorio de 1983 que alguien sigue consultando de madrugada: tablero de trazado gris pizarra, rotulación condensada de plantilla técnica y datos tecleados en monoespaciada. El Éter es lo único que brilla: un violeta frío que marca lo que importa (selección, progreso, planta activa) y nunca decora.

- Modo: herramienta (Operate). Densidad alta, jerarquía por tono y peso, no por cajas.
- Solo tema oscuro (`color-scheme: dark`): se usa con el juego abierto, de noche y a menudo en una segunda pantalla. No hay modo claro.
- Separación por **filetes de 1 px y escalones de tono**, no por tarjetas con sombra. Sombra solo en lo que flota (ficha del POI, hoja inferior).
- Prohibido: degradados morados, texto con degradado, brillos (glow) sin desplazamiento, vidrio/blur decorativo, bordes laterales de color de más de 1 px, rótulos «eyebrow» sobre los títulos, emojis o glifos Unicode como iconos.
- Iconos: SVG de trazo 1,5 px, extremos rectos (`stroke-linecap: square`), caja 16 px (20 px en móvil). Recomendado `lucide-react` o SVG propios con ese trazo.

## Paleta

Neutros fríos con un leve tinte azul-violeta (tono ~250°). Contrastes calculados (WCAG 2.x).

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `fondo` | `#0a0b10` | Fondo de la app, cabecera | — |
| `hundido` | `#07080c` | Campos de texto, pozos, raíl de progreso | — |
| `escena` | `#08090d` | Contenedor del canvas (igual que el fondo 3D, evita destello al cargar) | — |
| `superficie` | `#11131a` | Paneles (filtros, guía), hoja inferior | — |
| `superficie-alta` | `#181b24` | Hover de filas, ficha del POI | — |
| `superficie-activa` | `#20232f` | Pulsado, fila seleccionada neutra | — |
| `borde` | `#262a36` | Filetes 1 px entre zonas y filas | — |
| `borde-fuerte` | `#3a3f4f` | Marcos decorativos: ficha, marcas de registro, asa de la hoja | 1,8:1 (solo decorativo) |
| `borde-control` | `#6b7084` | Contorno de controles: casillas, campos, botón secundario | 3,8:1 en superficie · 4,1:1 en hundido · 3,5:1 en superficie-alta (AA no textual, 3:1) |
| `texto` | `#e6e4ee` | Texto principal | 14,8:1 en superficie |
| `texto-suave` | `#a3a6b5` | Texto secundario, descripciones | 7,7:1 en superficie · 7,1:1 en superficie-alta |
| `texto-tenue` | `#858a9e` | Metadatos, placeholder, aviso legal | 4,8:1 en superficie · 5,0:1 en superficie-alta · 4,6:1 en superficie-activa |
| `acento` | `#b26bff` | Éter: selección, foco, progreso, botón primario | 6,0:1 en fondo · 5,7:1 en superficie · 5,3:1 en superficie-alta |
| `acento-vivo` | `#c48cff` | Hover del acento, aristas resaltadas | 7,5:1 en superficie |
| `acento-hondo` | `#9f5df0` | Botón primario pulsado | `sobre-acento` encima: 5,0:1 |
| `acento-velo` | `#231a36` | Fondo de elemento seleccionado (paso activo, planta activa) | `acento` encima 5,1:1 · `texto` encima 13,1:1 |
| `acento-linea` | `#5b3d8c` | Filete 1 px de elementos seleccionados | — |
| `sobre-acento` | `#0a0b10` | Texto sobre relleno `acento` | 6,0:1 |
| `peligro` | `#ff6b78` | Errores, borrar progreso | 6,7:1 en superficie |
| `exito` | `#5fd3a8` | Guía completada | 10,0:1 en superficie |
| `aviso` | `#e8c35a` | Avisos (dato sin verificar) | 10,9:1 en superficie |
| `seleccion` | `#3d2a66` | Fondo de texto seleccionado | `texto` encima 9,7:1 |

Colores de capa (definidos en `src/data/capas.js`, no se tocan): todos pasan AA como texto sobre `superficie` y `superficie-alta` (el más justo, `#b26bff`, 5,3:1). Se usan en muestra (cuadrado), icono y etiqueta de capa; nunca como fondo de bloques grandes.

## Tipografía

| Familia | Paquete | Uso |
|---|---|---|
| `Archivo Variable` (ejes `wght` 100–900 y `wdth` 62–125) | `@fontsource-variable/archivo` → `import '@fontsource-variable/archivo/wdth.css'` | Toda la interfaz. Normal (`wdth 100`) para texto; condensada (`wdth 75`, `font-stretch-condensed`) en mayúsculas para rótulos |
| `IBM Plex Mono` 400 y 500 | `@fontsource/ibm-plex-mono` → `import '@fontsource/ibm-plex-mono/latin-400.css'` y `import '@fontsource/ibm-plex-mono/latin-500.css'` | Solo datos: coordenadas, contadores, número de paso, código de planta, progreso `7/12` |

Escala (clases `text-*`; el interlineado y el tracking vienen incluidos):

| Clase | Tamaño / línea | Uso |
|---|---|---|
| `text-etiqueta` | 12 / 16 px, +0,08 em | Mono en mayúsculas: códigos de planta, capa en la ficha, contadores |
| `text-dato` | 13 / 20 px | Filas densas: capas, pasos, lista de plantas |
| `text-cuerpo` | 15 / 24 px | Descripciones de POI y de paso (medida máx. 65ch) |
| `text-titulo` | 18 / 24 px | Títulos de panel y de ficha (con `rotulo`) |
| `text-mapa` | 26 / 28 px | Nombre del mapa activo en la cabecera (con `rotulo`) |

- Utilidad `rotulo` = Archivo condensada, peso 700, mayúsculas, tracking +0,02 em. Para títulos de panel, pestañas de mapa y nombre del POI.
- Números siempre con `tabular-nums` (ya en la base para `font-mono`).
- Nunca más de dos pesos por bloque: 400 texto, 600 énfasis, 700 rótulos.

## Espacio, medidas y radios

- Escala base de Tailwind (`--spacing: 0.25rem`). Ritmo: 4 px dentro de un control, 8 px entre filas de una lista, 16 px de relleno de panel, 24 px entre grupos.
- Filas de lista: 32 px de alto en escritorio, 44 px en móvil (objetivo táctil).
- Medidas de layout (clases `w-*`, `h-*`, `max-h-*`):
  - `cabecera` 56 px · `barra` 280 px (filtros) · `guia` 360 px · `ficha` 320 px · `pestanas` 56 px (más `env(safe-area-inset-bottom)`) · `hoja` 72dvh (máximo de la hoja inferior).
- Radios: `rounded-xs` 2 px (casillas, muestras de capa) · `rounded-sm` 3 px (botones, campos, chips) · `rounded-md` 4 px (ficha, menús) · `rounded-lg` 8 px (solo esquinas superiores de la hoja inferior). Nada de píldoras salvo el asa de la hoja (`rounded-full`).
- Sombras: `shadow-flotante` (ficha del POI, menús) y `shadow-hoja` (hoja inferior). Paneles fijos: sin sombra.

## Componentes

Foco en todos: `outline 2px acento`, separación 2 px (definido en la base con `:focus-visible`). Deshabilitado en todos: `opacity-40`, `cursor-not-allowed`, sin hover.

### Botón
- Alto 32 px (escritorio) / 44 px (móvil), `px-3`, `rounded-sm`, `text-dato font-semibold`, icono 16 px a 6 px del texto.
- **Primario**: `bg-acento text-sobre-acento`. Hover `bg-acento-vivo`. Pulsado `bg-acento-hondo translate-y-px`. Uno como máximo por panel.
- **Secundario**: `border border-borde-control text-texto bg-transparent`. Hover `bg-superficie-activa border-texto-suave`. Pulsado `bg-superficie-alta`.
- **Fantasma**: `text-texto-suave`. Hover `bg-superficie-alta text-texto`.
- **Icono**: cuadrado 32 / 44 px, fantasma, con `aria-label`. Cerrar ficha y hoja usan este.
- **Peligro** (borrar progreso): secundario con `text-peligro`; hover `border-peligro`.

### Pestaña de mapa (cabecera)
- Fila de 4 pestañas, `rotulo text-dato`, alto completo de la cabecera, `px-4`. Debajo del nombre, en `font-mono text-etiqueta text-texto-tenue`, el lugar del mapa (dato, no adorno).
- Reposo: `text-texto-suave`. Hover: `text-texto bg-superficie`.
- Activa: `text-texto`, barra inferior de 2 px `bg-acento` a todo el ancho de la pestaña, `aria-current="page"` o `aria-selected`.
- Móvil: la fila se desplaza en horizontal dentro de su contenedor (`overflow-x-auto`, sin barra visible) o pasa a `<select>` estilizado como campo; nunca desborda la página.

### Chip de capa (barra de filtros)
- Fila completa (no píldora): muestra 10 × 10 px `rounded-xs` · icono SVG en el color de la capa · nombre `text-dato` · contador `font-mono text-etiqueta` alineado a la derecha.
- Activa: muestra rellena con el color de la capa, nombre `text-texto`, `aria-pressed="true"`.
- Inactiva: muestra solo con borde 1 px del color de la capa, icono, nombre y contador en `text-texto-tenue`.
- Hover: `bg-superficie-alta`. Pulsado: `bg-superficie-activa`.
- Cabecera del grupo: `rotulo text-titulo` + acciones «Todas / Ninguna» como botones fantasma `text-etiqueta`.
- Plantas: misma fila, la muestra es el código mono de la planta (`P-1`, `P0`, `P1`); seleccionada con `bg-acento-velo`, filete 1 px `border-acento-linea` y código en `text-acento`.

### Paso de guía con casilla
- Fila: casilla 18 × 18 px · número `font-mono text-etiqueta text-texto-tenue` (`03`) · título `text-dato font-semibold` · texto `text-cuerpo text-texto-suave` debajo · a la derecha, si tiene POI, botón icono «Enfocar» (mira) fantasma.
- Casilla: `bg-hundido border border-borde-control rounded-xs`. Hover: `border-texto-suave`. Marcada: `bg-acento border-acento` con marca SVG en `sobre-acento`. Es un `<input type="checkbox">` real (o `role="checkbox"`) con la fila entera como `<label>`.
- Hecho: título `text-texto-tenue line-through decoration-texto-tenue`, texto oculto o atenuado. No se mueve de sitio.
- Paso enfocado (su POI está seleccionado): `bg-acento-velo` + filete 1 px `border-acento-linea` en todo el contorno.
- Progreso de la guía: `font-mono text-etiqueta` `7/12` y un raíl de 2 px `bg-hundido` dividido en tantos segmentos como pasos (hecho = `bg-acento`, pendiente = `bg-borde`). Guía completa: contador en `text-exito`.
- Separador entre guía principal y secundarias: filete `border-borde`, no tarjetas.

### Ficha del POI (flotante)
- `w-ficha`, `bg-superficie-alta border border-borde-fuerte rounded-md shadow-flotante`, relleno 16 px. Escritorio: anclada arriba a la derecha del visor (12 px de margen). Móvil: hoja inferior (ver abajo).
- Cabecera: muestra de capa + nombre de capa en `font-mono text-etiqueta` con el color de la capa · botón icono cerrar a la derecha.
- Título: `rotulo text-titulo text-texto`.
- Metadatos: `font-mono text-etiqueta text-texto-tenue` — planta · `X 12.4  Z -3.0`.
- Descripción: `text-cuerpo text-texto-suave`.
- Acciones: «Centrar cámara» (secundario) y, si pertenece a un paso, «Ir al paso» (fantasma).
- Entrada: animación `animate-revelar` (se despliega de arriba abajo como una tira de teletipo). Salida: `opacity` 120 ms.

### Campo (búsqueda u otros)
- Alto 36 px / 44 px móvil, `bg-hundido border border-borde-control rounded-sm px-3 text-dato text-texto`, placeholder `text-texto-tenue`.
- Hover `border-texto-suave`. Foco: `border-acento` + anillo de foco de la base. Error: `border-peligro` y mensaje `text-etiqueta text-peligro` debajo.

### Navegación móvil: pestañas inferiores y hoja
- Pestañas (`< 1024 px`): barra fija `h-pestanas bg-fondo border-t border-borde`, 3 pestañas (Mapa, Filtros, Guía), icono 20 px + `text-etiqueta` en mayúsculas mono. Activa: `text-acento` y barra superior de 2 px `bg-acento`. Reposo: `text-texto-suave`.
- Hoja inferior: `bg-superficie rounded-t-lg shadow-hoja border-t border-borde-fuerte`, `max-h-hoja`, contenido con scroll propio (`overscroll-contain`). Asa 36 × 4 px `bg-borde-fuerte rounded-full` centrada a 8 px del borde. Título del panel con `rotulo text-titulo` y botón cerrar.
- Entrada `animate-subir` (360 ms, `ease-hoja`); el visor queda visible detrás, atenuado con capa `bg-fondo/60` (sin blur).

### Visor 3D (marco)
- Marcas de registro: cuatro esquinas en L de 12 px, trazo 1 px `border-borde-fuerte`, a 8 px de cada borde del visor. Es el único ornamento del sistema.
- Lectura en la esquina inferior izquierda, `font-mono text-etiqueta text-texto-tenue`: planta activa y número de POIs visibles.
- Aviso «Proyecto no oficial, sin afiliación con Activision» al pie de la barra de filtros (móvil: al pie de la hoja de filtros), `text-etiqueta text-texto-tenue`, sin mayúsculas forzadas.

## Movimiento

| Qué | Duración | Curva |
|---|---|---|
| Hover y color | 120 ms | `ease-salida` |
| Casilla, chip, pestaña | 180 ms | `ease-salida` |
| Ficha del POI (`animate-revelar`) | 280 ms | `ease-salida` |
| Hoja inferior (`animate-subir`) | 360 ms | `ease-hoja` |
| Vuelo de cámara a un POI | 900 ms | `ease-camara` (`cubic-bezier(0.65, 0, 0.35, 1)`) |
| Cambio de planta (opacidad de bloques) | 400 ms | `ease-salida` |

- Momento propio: al enfocar un POI la cámara vuela y la zona que lo contiene se resalta una sola vez (aristas de `#c48cff` que se encienden y bajan a su estado resaltado en 600 ms). Nada más se anima por su cuenta; nada en bucle salvo el marcador seleccionado (latido suave de escala 1 → 1,15, 1,6 s), que se para con movimiento reducido.
- Solo `transform`, `opacity` y `clip-path` en la UI.
- `prefers-reduced-motion: reduce`: la base reduce todas las transiciones y animaciones CSS a 0,01 ms. En la escena, la cámara salta al destino sin interpolar, el resaltado aparece sin fundido y el marcador no late. Leerlo con `window.matchMedia('(prefers-reduced-motion: reduce)')`.

## Escena 3D

| Elemento | Hex | Notas |
|---|---|---|
| Fondo del canvas (`<color attach="background">`) | `#08090d` | Algo más oscuro que `fondo` para dar profundidad |
| Niebla (`<fog>`) | `#08090d` | Mismo color que el fondo; cerca ≈ 1,5 × tamaño del mapa, lejos ≈ 4 × |
| Suelo | `#0f1117` | `meshStandardMaterial`, `roughness 1`, `metalness 0` |
| Rejilla del suelo | líneas `#1b1f2a`, cada 5 `#2a2f3d` | Tablero de trazado; celda de 1 unidad |
| Bloques — subterráneo | `#2a2346` | Pizarra violácea: el Éter está abajo |
| Bloques — planta baja | `#2b3140` | Pizarra fría |
| Bloques — azoteas / superior | `#3b4356` | Pizarra clara |
| Bloques de planta no activa | mismo color, opacidad 0,14 | `transparent`, `depthWrite false` |
| Aristas (`<Edges>`) | `#5a6178` | Planta activa: `#8d93a8` |
| Zona resaltada — relleno | `#3d2a66` | `emissive #b26bff`, `emissiveIntensity 0.35` |
| Zona resaltada — aristas | `#c48cff` | Más gruesas si el material lo permite |
| Luz ambiente | `#9aa3c7` | intensidad 0,95 |
| Luz direccional (principal) | `#e9e4ff` | intensidad 2,1, posición `[12, 20, 8]` relativa al tamaño del mapa |
| Luz de contra (opcional) | `#b26bff` | direccional, intensidad 0,35, desde `[-10, -4, -12]`: perfila el subterráneo |
| Marcadores | color de la capa (`capas.js`) | Contorno o base `#08090d`; seleccionado: escala 1,25 y anillo `#e6e4ee` |
| Etiqueta HTML sobre marcador | `bg-superficie-alta text-texto text-etiqueta` | Mismo estilo que la ficha, sin sombra |
