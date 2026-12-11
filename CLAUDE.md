# Aether Atlas

Atlas 3D no oficial (fan-made) de los mapas por rondas de Cold War Zombies: Die Maschine, Firebase Z, Mauer der Toten y Forsaken. Cámara libre, vista por plantas, POIs por capas y guías paso a paso de los Easter Eggs con progreso guardado.

## Datos

- Stack: Vite + React 19 + Tailwind CSS 4 + Zustand 5 + React Three Fiber 9 / drei 10 (el usuario lo pidió así; no es el stack por defecto).
- Servidor local: `preview_start` → `aether-atlas` (`.claude/launch.json`, puerto 5179).
- Publicación: GitHub Pages con GitHub Actions (`.github/workflows/pages.yml`) — URL: https://titohalo3-cpu.github.io/bocw-zombies-mapa-3d/

## Estructura

- `src/App.jsx` — layout: cabecera (selector de mapas), filtros, visor 3D, guía, ficha del POI y pestañas móviles.
- `src/store/useAtlas.js` — estado global (Zustand con `persist`). **Contrato compartido**: no cambiar nombres sin actualizar UI y escena.
- `src/components/ui/` — `MapSelector`, `FilterSidebar`, `GuidePanel`, `PoiCard`, `MobileTabs`.
- `src/components/scene/` — `MapScene.jsx` (export por defecto, contiene el `<Canvas>`) y sus piezas.
- `src/data/capas.js` — capas de POIs (id, nombre, icono, color).
- `src/config/loadouts.js` — enlace, repo, autor y licencia del proyecto externo de loadouts (ventana flotante `LoadoutsVentana`). Su dominio entra solo en la CSP `frame-src` al compilar (`vite.config.js`). Pendiente: enlace.
- `src/data/maps/*.js` — un archivo por mapa.
- `src/styles/tokens.css` — tokens de diseño en `@theme` de Tailwind (ver `DESIGN.md`).

## Esquema de datos de un mapa

```js
{
  id, nombre, lugar, resumen,
  niveles: [{ id, nombre, y }],                       // y = altura del suelo de la planta (unidades 3D)
  zonas:   [{ id, nombre, nivel, pos: [x, z], tam: [ancho, fondo], alto }],  // bloques de la maqueta
  pois:    [{ id, nombre, categoria, nivel, pos: [x, y, z], descripcion }],  // categoria = id de capa
  guias:   [{ id, nombre, tipo: 'principal' | 'secundario', descripcion,
              pasos: [{ id, titulo, texto, poi? }] }]  // poi = id de un POI del mismo mapa
}
```

Campos opcionales (v2, para dar profundidad a la maqueta):

```js
zona.tipo     = 'interior' | 'exterior' | 'patio' | 'tunel'   // por defecto 'interior'
               // interior: muros a media altura con puertas; exterior: terreno sin muros;
               // patio: murete bajo; tunel: pasillo con muros y techo abierto
zona.puertas  = [{ lado: 'n' | 's' | 'e' | 'o', en: 0..1, ancho }]  // hueco en el muro; n = -z, s = +z, e = +x, o = -x
poi.modelo    = 'pap' | 'ventaja' | 'caja' | 'mesa' | 'arsenal' | 'arma-pared' | 'trampa'
              | 'teletransporte' | 'generador' | 'objeto' | 'ninguno'
               // por defecto según categoria: ventaja→ventaja, arma→arma-pared, caja→caja,
               // servicio→mesa, trampa→trampa, ee→objeto, intel→ninguno
poi.rot       = grados en Y (hacia dónde mira la máquina; 0 = mira a +z)
poi.color     = hex del acento de la máquina (p. ej. color propio de cada ventaja)
nivel.eter    = true      // planta del Éter oscuro: fuera de «Todas las plantas», en su propio grupo plegado de Filtros
mapa.terreno  = 'bosque' | 'jungla' | 'urbano' | 'yermo'   // base de la maqueta (Terreno.jsx)
mapa.detalles = [{ tipo, nivel, pos: [x, z], tam?: [ancho, fondo], alto?, rot?, hasta? }]
  tipo: 'avion' | 'acelerador' | 'ruinas' | 'estanque' | 'cupula' | 'helipuerto' | 'torre'
      | 'muro' | 'escalera' | 'arbol' | 'vehiculo' | 'contenedor' | 'puente' | 'grieta'
      | 'tren' | 'columnas' | 'barricada' | 'escombros'
  // escalera: une `nivel` con `hasta` (id de otro nivel) en pos/rot
```

Las maquetas son interpretaciones originales low-poly de la distribución: nada de modelos, texturas ni logotipos del juego.

## Interacción principal

Lo que `probador-web` debe poder hacer para dar el proyecto por bueno:
- Cambiar entre los 4 mapas y ver cambiar la maqueta 3D.
- Rotar, hacer zoom y desplazar la cámara; filtrar por planta.
- Activar y desactivar capas y ver aparecer/desaparecer los marcadores.
- Pulsar un marcador → se abre su ficha; pulsar un paso de guía con POI → la cámara lo enfoca.
- Marcar pasos como hechos, recargar y que sigan marcados.
- Todo usable a 375 px sin scroll horizontal y sin errores en consola.

## Reglas del proyecto

- Nada de logotipos, arte, modelos ni texturas del juego: maquetas low-poly originales. Aviso «no afiliado a Activision» visible.
- Rutas relativas (`base: './'` en Vite).
- Colores y espacios solo con los tokens de `tokens.css`.
- Móvil primero: sin scroll horizontal a 375 px.
- Textos en español de España.

## Estado

- Hecho: fases 1-3 (UI base, escena 3D por plantas, marcadores por capas).
- Siguiente: repaso visual con los datos v2 de los 4 mapas.
- Escena: sombras solo en sobremesa (puntero fino, ≥ 900 px, ≥ 4 núcleos); en táctil, oclusión falsa bajo cada modelo.
