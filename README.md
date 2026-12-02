# christmas.js

**[Live demo and playground →](https://anjitpariyar.github.io/christmas/)**

![christmas.js preview](demo/christmas-js.png)

Deck your website for the holidays. Snow drifts down and banks up along the bottom of the window. A pine garland with chasing lights hangs across the top, with baubles swinging beneath it. A decorated tree stands with presents underneath, a snowman waves, and Santa's sleigh crosses a starry sky behind a reindeer with a glowing red nose.

- **One script tag**, or `npm install` and a single `deck()` call
- **Zero dependencies**, about 10 KB gzipped with all artwork and CSS included
- **Click-through**: decorations never block links, buttons or text selection
- **Kind to visitors**: honours reduced-motion settings, fewer snowflakes on phones, nothing new spawns in background tabs
- **Seasonal**: shows from 1 December to 6 January (Twelfth Night) unless you say otherwise

## Quick start

```html
<script src="https://cdn.jsdelivr.net/npm/christmas.js@0.1.0/dist/christmas.iife.js"
        data-effects="snow garland lights tree presents snowman"></script>
```

That's it. The script can go in `<head>` or at the end of `<body>`.

### With a bundler

```sh
npm install christmas.js
```

```js
import { deck } from "christmas.js";

const halls = deck({ effects: "snow garland lights tree", mood: "festive" });
```

Importing does nothing on its own; decorations go up when you call `deck()`.

The package ships ES module, CommonJS and TypeScript builds through its `exports` map, so it works with Vite, webpack 5, Rollup, esbuild, Parcel 2, Rspack, Turbopack (Next.js) and Bun, and with `require("christmas.js")` in older CommonJS setups. Type definitions are included.

### As an ES module, without a bundler

```html
<script type="module">
  import { deck } from "https://cdn.jsdelivr.net/npm/christmas.js@0.1.0/dist/christmas.js";

  const halls = deck({ effects: "snow garland lights tree", mood: "festive" });
</script>
```

Or use an import map so the code reads the same as with a bundler:

```html
<script type="importmap">
  { "imports": { "christmas.js": "https://cdn.jsdelivr.net/npm/christmas.js@0.1.0/dist/christmas.js" } }
</script>
<script type="module">
  import { deck } from "christmas.js";
  deck();
</script>
```

## Decorations

| Name | What you get |
|---|---|
| `snow` | Round flakes and spinning ice crystals, blown by the mood's wind |
| `drifts` | Snow banked along the bottom edge, with glints of frost |
| `garland` | Pine swags along the top edge, tied with red bows |
| `lights` | Coloured bulbs strung along the same swags; they breathe, or chase in festive moods |
| `baubles` | Glass ornaments hanging on threads, each swinging at its own pace |
| `holly` | Holly and pine sprigs in both top corners |
| `stars` | A twinkling night sky, with the occasional shooting star |
| `sleigh` | Santa and two reindeer cross the sky, trailing stardust |
| `tree` | A decorated tree with tinsel, twinkling lights and a glowing star |
| `presents` | A pile of wrapped gifts (one of them wiggles) |
| `snowman` | Blinks, waves and tips his hat |
| `sparkle` | Glitter that follows the mouse pointer |

Use `all` for everything. Without `effects`, you get `snow garland lights stars sleigh drifts`.

## Options

| Script attribute | `deck()` option | Values | Default |
|---|---|---|---|
| `data-effects` | `effects` | names separated by spaces or commas, or an array | see above |
| `data-mood` | `mood` | `calm`, `cozy`, `festive`, `blizzard` | `cozy` |
| `data-palette` | `palette` | `classic`, `warm`, `icy` | `classic` |
| `data-dates` | `dates` | `"MM-DD..MM-DD"` or `always` | `12-01..01-06` |
| `data-motion` | `motion` | `auto`, `reduce`, `full` | `auto` |
| `data-scale` | `scale` | a number, e.g. `0.8` | `1` |
| `data-ink` | `ink` | any CSS colour | page text colour |
| `data-z` | `zIndex` | a number | `9000` |
| `data-manual` | — | present: don't decorate automatically | — |

### Moods

| | calm | cozy | festive | blizzard |
|---|---|---|---|---|
| Snowflakes* | 24 | 55 | 90 | 170 |
| Wind | still air | light breeze | breeze | gale |
| Stars | 14 | 24 | 36 | 8 |
| Baubles | 3 | 4 | 6 | 3 |
| Sleigh & shooting stars | rare | sometimes | often | sometimes |
| Lights | breathe | breathe | chase | chase |

\* on a 1280px-wide window; narrower screens get proportionally fewer, down to 40%.

### Palettes

`classic` is red, green, gold and blue. `warm` is old-fashioned warm-white bulbs with gold and cream ornaments. `icy` is pale blues and silver.

### Dates

`dates` is an inclusive range of month-day pairs. A range whose end comes before its start runs across New Year:

```html
<script src=".../christmas.iife.js" data-dates="12-15..12-26"></script>  <!-- 15–26 Dec -->
<script src=".../christmas.iife.js" data-dates="always"></script>        <!-- any day -->
```

Pages left open overnight pick up the change of date on their own.

## Changing things later

`deck()` returns a handle. With the script tag, the same handle is `Christmas.halls`.

```js
halls.add("sleigh", "sparkle");
halls.remove("snow");
halls.set({ mood: "blizzard", palette: "icy" });
halls.has("tree");        // true
halls.effects;            // ["garland", "lights", "tree", "sleigh", "sparkle"]
halls.showing;            // false outside the festive window
halls.pack();             // take everything down and stop all timers and listeners
```

For full control with the script tag, add `data-manual` and call `Christmas.deck({...})` yourself.

## Styling

The visual settings can also be set from CSS, where they take priority over the options:

```css
:root {
  --xmas-scale: 0.9;      /* size of every decoration */
  --xmas-ink: #3b2a1a;    /* sleigh silhouette and bauble threads */
  --xmas-snow: #ffffff;   /* snowflakes and the front snowdrift */
  --xmas-wire: #2d2d2d;   /* the wire the lights hang on */
  --xmas-opacity: 0.9;
  --xmas-z: 500;
}
```

On light backgrounds, a slightly blue `--xmas-snow` such as `#eef5ff` makes the snow stand out more.

## Accessibility

- The decoration layer is `aria-hidden` and has `pointer-events: none`.
- With `motion: "auto"` (the default), visitors who ask their system for reduced motion get the static decorations (garland, lights, holly, baubles, drifts, tree, presents, snowman, stars) without any animation. Snow, the sleigh, shooting stars and the pointer sparkle are left out. Changing the setting applies immediately.
- `motion: "reduce"` forces that behaviour for everyone; `motion: "full"` ignores the setting.

## Frameworks

Call `deck()` once on the client, for example in a top-level `useEffect`/`onMounted`, and `pack()` on teardown. It is safe to import during server-side rendering. If a router swaps out `<body>`, decorations move to the new body on the next change.

## Development

```sh
bun install     # or npm install
npm test        # vitest + jsdom
npm run build   # dist/christmas.js (ESM), christmas.cjs, christmas.iife.js, .d.ts
npm run demo    # build, then serve the playground in demo/
```

## License

MIT. See [LICENSE](LICENSE).
