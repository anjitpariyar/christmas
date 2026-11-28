// Script-tag build. Reads its settings from its own data-* attributes:
//   <script src=".../christmas.iife.js" data-effects="snow lights tree" data-mood="festive"></script>
// Add data-manual to skip the automatic setup and call Christmas.deck() yourself.
import { ALL, DEFAULT_SET, deck, type DeckOptions, type Halls } from "./halls";

const tag = typeof document !== "undefined" ? (document.currentScript as HTMLScriptElement | null) : null;
const d = tag?.dataset ?? {};
const num = (v: string | undefined) => (v !== undefined && v.trim() !== "" && isFinite(+v) ? +v : undefined);

const halls: Halls | null =
  d.manual !== undefined || typeof document === "undefined"
    ? null
    : deck({
        effects: d.effects,
        mood: d.mood as DeckOptions["mood"],
        palette: d.palette as DeckOptions["palette"],
        dates: d.dates,
        motion: d.motion as DeckOptions["motion"],
        scale: num(d.scale),
        ink: d.ink,
        zIndex: num(d.z),
      });

export { deck, halls, ALL, DEFAULT_SET };
