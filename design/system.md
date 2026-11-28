# Design system — game_Ingles (Pronoun Match)

Sincronizado desde `style.css`. Esta es la fuente única de tokens del proyecto: si el
stylesheet cambia, esta página se actualiza en el mismo commit. La última revisión acompaña al
rediseño de carriles (`design/pronoun-match/03-situation-lanes.html`), que solo tocó UX/UI.

## Color — tema claro

Definidos en `:root` (style.css:4-7).

| Token | Valor | Uso en el proyecto |
| --- | --- | --- |
| `--bg` | `#eceff5` | Fondo de página y de celdas de tabla (`th`) |
| `--surface` | `#ffffff` | Paneles, caras de carta, tabla |
| `--ink` | `#1b2130` | Texto principal, bordes de foco, botón primario |
| `--muted` | `#5a6376` | Texto secundario, micro-etiquetas |
| `--line` | `#d5dae5` | Bordes de 1-2 px, separadores de tabla |
| `--personal` | `#2f6fe4` | Familia *personal* (I, he, they) |
| `--possessive` | `#d9780a` | Familia *possessive* (my, his, mine, ours) |
| `--object` | `#168a5e` | Familia *object* (him, her, us) |
| `--ok` | `#168a5e` | Acierto (banner, título de fin) |
| `--bad` | `#c8362f` | Error de pareja (banner) |
| `--wild` | `#7a3fd1` | Comodines, foco de teclado, marcador del jugador 2 |
| `--back1` | `#27304a` | Dorso de carta, gradiente oscuro |
| `--back2` | `#34406a` | Dorso de carta, gradiente claro |

## Color — tema oscuro

Definidos en `@media (prefers-color-scheme: dark)` y en `[data-theme="dark"]` (style.css:12-29).

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#12151d` | Fondo de página |
| `--surface` | `#1d2230` | Paneles y caras |
| `--ink` | `#eef1f8` | Texto principal |
| `--muted` | `#a2abc0` | Texto secundario |
| `--line` | `#323a50` | Bordes y separadores |
| `--personal` | `#6b9bff` | Familia personal |
| `--possessive` | `#f0a042` | Familia possessive |
| `--object` | `#3fc790` | Familia object |
| `--ok` | `#3fc790` | Acierto |
| `--bad` | `#ff7a72` | Error |
| `--wild` | `#b690ff` | Comodines |
| `--back1` | `#2c3556` | Dorso oscuro |
| `--back2` | `#3a4670` | Dorso claro |

Contraste medido (WCAG 2.1, calculado sobre estos valores):

| Combinación | Ratio | Lectura |
| --- | --- | --- |
| `--personal` sobre `--surface` | `4.65:1` | AA texto normal ✔ |
| `--object` sobre `--surface` | `4.35:1` | AA texto normal ✘ (falla por 0.15) |
| `--possessive` sobre `--surface` | `3.16:1` | Solo ≥18.66 px bold o uso no textual |
| `--muted` sobre `--surface` | `6.03:1` | ✔ |
| `--muted` sobre `--bg` | `5.24:1` | ✔ |
| `--ink` sobre `--bg` | `13.95:1` | ✔ |
| `--personal` sobre `--surface` oscuro | `5.86:1` | ✔ |
| `--possessive` sobre `--surface` oscuro | `7.41:1` | ✔ |
| `--object` sobre `--surface` oscuro | `7.39:1` | ✔ |
| `--muted` sobre `--surface` oscuro | `6.89:1` | ✔ |
| `--wild` sobre `--surface` | `6.07:1` | ✔ |

Consecuencia para cualquier diseño: en tema claro, `--object` y sobre todo `--possessive`
no sirven como color de texto chico. Van como acento (barra, punto, subrayado, borde),
y la palabra se escribe en `--ink`. Los tres pasan sin problema en tema oscuro.

## Tipografía

| Token | Valor | Uso |
| --- | --- | --- |
| `--display` | `'Bricolage Grotesque','Trebuchet MS',system-ui,sans-serif` | `h1`-`h3`, cifras del marcador, banner |
| `--body` | `'DM Sans',system-ui,-apple-system,'Segoe UI',sans-serif` | Texto corrido, controles, tablas |

Escala observada en `style.css:33-38`:

| Rol | Valor |
| --- | --- |
| `h1` | `clamp(30px,4vw,46px)` / 800 / `-.03em` |
| `h2` | `clamp(18px,2.2vw,24px)` / 800 / `-.02em` |
| Banner de turno | `clamp(18px,2.4vw,26px)` / 800 |
| Sentencia de la nota | `clamp(18px,2vw,24px)` / 800 |
| Cifra del marcador | `26px` / display / `tabular-nums` |
| Texto de carta | `12.5px` / 500 / `1.32` (11px bajo 420px) |
| Micro-etiqueta | `9-13px` / 700 / `letter-spacing .06em-.1em` / uppercase |

El rediseño de carriles bajó `h1` y `h2` un escalón: en la estructura anterior el título era el
único objeto de la primera pantalla; ahora comparte viewport con el mapa gramatical y los carriles.

## Espaciado y layout

| Token / valor | Valor | Uso |
| --- | --- | --- |
| Ancho de página | `1200px` | `.wrap` con `32px 16px 72px` y `gap 24px` |
| Gap entre carriles | `16px` | `.lanes` |
| Gap de cartas | `12px` (8px bajo 420px) | `.grid` |
| Carta | 3 columnas dentro del carril, `aspect-ratio: 3/4` | `.grid` + `.slot` |
| Padding de panel y carril | `16px` | `.panel`, `.lane` |
| Perspectiva del volteo | `1200px` | `.grid` |

Sin escala de espaciado formal: el proyecto usa 4/6/8/10/12/14/16/18/24/28 px de forma ad hoc.

## Radio

| Valor | Uso |
| --- | --- |
| `99px` | Píldoras (`.chip`, `.dot`) |
| `50%` | Puntos del mapa gramatical (`.grammap .fam i`) |
| `14px` | Paneles, carriles, contenedor de tabla |
| `12px` | Caras de carta, marcador, ejemplos |
| `10px` | Inputs, segmentador, botón primario |
| `2px` | Micro-radio de indicadores: barras de carril y puntos de cobertura |

## Sombra

| Token | Valor |
| --- | --- |
| `--shadow` | `0 2px 0 rgba(27,33,48,.10), 0 8px 18px rgba(27,33,48,.10)` |

Oscuro: `0 2px 0 rgba(0,0,0,.4), 0 8px 18px rgba(0,0,0,.35)`.

## Movimiento

`style.css` define `transform .5s cubic-bezier(.3,.7,.3,1)` para el volteo de carta,
transiciones de `.15s`-`.2s` en banner y marcador, y `transition:none` bajo
`prefers-reduced-motion: reduce`.

## Reglas de componente

- **Carta** (`.card`, `.face`): botón real con `aria-label` por estado; dorso con gradiente
  `--back2`→`--back1` y trama diagonal; frente blanco con borde de 3 px y barra superior de
  10 px en el color de familia (las oraciones) o borde completo (los pronombres).
- **Pareja ganada** (`.held`): la opacidad `.55` va en las **caras**, nunca en la carta que rota
  (un `opacity < 1` sobre el elemento con `transform-style: preserve-3d` aplana el contexto,
  `backface-visibility: hidden` deja de ocultar el dorso y se filtra la cara trasera). Barra
  inferior de 8 px con el color del jugador (`--ink` jugador 1, `--wild` jugador 2). No se
  oculta: queda como registro de la pareja.
- **Comodín** (`.wildf`): fondo `--wild` lleno, texto blanco, `+1` / `−1` como signo grande.
- **Banner de turno** (`.banner`): franja de una línea con borde izquierdo de 4 px en `--ink`,
  mensaje en display 800 y contador `n/10` a la derecha en pestañas numéricas. En acierto, error
  y comodín el borde y el texto pasan a `--ok`, `--bad` o `--wild`; nunca relleno sólido, para no
  competir con las cartas.
- **Píldoras de familia** (`.tag`, `.chip`): borde `currentColor` 2 px sobre `--surface`;
  el texto de la píldora es el color de familia (13 px bold: por encima de la medición de
  contraste del texto chico, aceptable como píldora grande).
- **Foco de teclado**: `outline:3px solid var(--wild)` con `offset 3px` en botones, inputs y cartas.
- **Tabla de referencia**: `min-width:720px` con scroll horizontal; encabezado en `--bg`,
  celdas `10px 12px`, separador inferior `--line`.
- **Franja institucional** (`.course`): primera banda de la página, separada por un borde inferior de
  2 px en `--ink`. Tres pares etiqueta/valor (materia, actividad, autoría) con la etiqueta en
  11 px/800 uppercase `--muted` y el valor en display `clamp(15px,1.6vw,19px)`/800 `--ink`;
  los bloques siguientes se separan con `inset 1px 0 0 var(--line)`. Bajo 560 px se apila sin
  separadores.
- **Mapa gramatical** (`.grammap`): cuatro columnas separadas por hairlines; nombre de familia
  con punto de color y **texto en `--ink`** (a 13 px el color de familia no alcanza AA), lista de
  pronombres, y una barra de cobertura de 3 px por pareja encontrada en el color de la familia.
- **Carril** (`.lane`): panel con encabezado de situación, barra de progreso de 3 px en `--ok`,
  contador `n/m`, la rejilla de cartas y la lista de anotaciones.
- **Anotación de carril** (`.found li`): borde izquierdo de 2 px en el color de la familia, el
  pronombre en negrita y la oración completada; la entrada más reciente se marca `.fresh`.
- **Nota gramatical** (`.note > #note`): oración completa en display con el pronombre subrayado
  en el color de su familia, la explicación EN y la traducción ES en `--muted`.
