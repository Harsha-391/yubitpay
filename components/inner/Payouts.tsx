import type { Product } from "@/lib/products";
import { Icon } from "../Icon";
import d1a from "@/assets/img/deck-1-598.avif";
import d1w from "@/assets/img/deck-1-598.webp";
import d2a from "@/assets/img/deck-2-598.avif";
import d2w from "@/assets/img/deck-2-598.webp";
import d3a from "@/assets/img/deck-3-598.avif";
import d3w from "@/assets/img/deck-3-598.webp";
import d4a from "@/assets/img/deck-4-598.avif";
import d4w from "@/assets/img/deck-4-598.webp";
import b1a from "@/assets/img/shader-bento-1-613.avif";
import b1w from "@/assets/img/shader-bento-1-613.webp";
import b2a from "@/assets/img/shader-bento-2-613.avif";
import b2w from "@/assets/img/shader-bento-2-613.webp";
import b3a from "@/assets/img/shader-bento-3-613.avif";
import b3w from "@/assets/img/shader-bento-3-613.webp";
import b4a from "@/assets/img/shader-bento-4-613.avif";
import b4w from "@/assets/img/shader-bento-4-613.webp";
import tba from "@/assets/img/shader-tri-band-2051.avif";
import tbw from "@/assets/img/shader-tri-band-2051.webp";
import tca from "@/assets/img/shader-tri-close-1591.avif";
import tcw from "@/assets/img/shader-tri-close-1591.webp";

// The redrawn Payouts frame (144:11886): its fanned process deck, its four shader cards and the shader triangles behind its
// two CTA bands. Figma's fills and patterns are baked into images by scripts/bake-shaders.mjs (no canvas / WebGL at runtime).
type Img = { src: string };
const Pic = ({ a, w, width, height, className }: { a: Img; w: Img; width: number; height: number; className: string }) => (
  <picture className={className} aria-hidden="true">
    <source type="image/avif" srcSet={a.src} />
    <img src={w.src} width={width} height={height} alt="" loading="lazy" decoding="async" />
  </picture>
);
const v = (o: Record<string, string | number>) => o as React.CSSProperties;

/* 483:5702 "Group 22": four 299-wide cards fanned to the right, 01 on top. Each card's place is its rotated box's centre in
   Figma, given here as the unrotated top-left (x, y) plus the turn. The deck is held, then dealt out to these places (inner.css
   "fan"); a card comes to the front when it is hovered, focused or tapped, since the ones behind are mostly covered. On desktop,
   scrolling on straightens the fan into a row with a progress bar (the designers' queue, 377:1652; PageMotion "queue"). */
const FAN = [
  { x: 0, y: 5, h: 262, r: 0, a: d1a, w: d1w },
  { x: 102.82, y: 15.27, h: 242, r: -4, a: d2a, w: d2w },
  { x: 209.52, y: 15.21, h: 242, r: 6, a: d3a, w: d3w },
  { x: 332.18, y: 14.96, h: 242, r: -6, a: d4a, w: d4w },
];
export function Fan({ p }: { p: Product["process"] }) {
  return (
    <section className="isec fan-sec" data-tone="light" aria-label={p.h}>
      <div className="fan-pin">
      <div className="fan-row">
        <div className="fan-intro">
          <h2 className="pp-h2 lines" data-r="lines"><span className="ln"><span>{p.h}</span></span></h2>
          {p.sub && <p className="pp-sub20" data-r="up" style={v({ "--i": 2 })}>{p.sub}</p>}
        </div>
        <ol className="fan" data-r="fan" data-fan>
          {p.steps.map((s, n) => {
            const f = FAN[n];
            return (
              // focusable so a keyboard can bring a covered card to the front, as hover and tap do
              <li key={s.t} className="fan-c" tabIndex={0} style={v({ "--x": f.x, "--y": f.y, "--h": f.h, "--r": `${f.r}deg`, "--i": n })}>
                <Pic className="fan-pat" a={f.a} w={f.w} width={299} height={f.h} />
                <span className="fan-no">0{n + 1}</span>
                <div className="fan-d">
                  <h3 className="fan-t">{s.t}</h3>
                  <p className="fan-p">{s.d}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="fan-bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}

/* 506:1715 "Less chasing. More clarity.": two columns, the right one 78 lower; each card is #152c22 under its own baked noise.
   The arrows have no destination in Figma, so the cards are not links. */
const FILL = [[b1a, b1w, 384], [b3a, b3w, 384], [b2a, b2w, 412], [b4a, b4w, 412]] as const; // by card number: 01, 02, 03, 04
export function Bento({ p }: { p: Product["panels"] }) {
  const card = (n: number) => {
    const [a, w, h] = FILL[n], x = p.items[n];
    return (
      <article key={x.t} className="b2-c" style={v({ "--i": n })}>
        <Pic className="b2-fill" a={a} w={w} width={613} height={h} />
        <div className="b2-top">
          <span className="b2-no">0{n + 1} / 04</span>
          <Icon n="arrow-up-right-bento" w={32} className="b2-arrow" />
        </div>
        <div className="b2-d">
          <h3 className="b2-t">{x.t}</h3>
          <p className="b2-p">{x.d}</p>
        </div>
      </article>
    );
  };
  return (
    <section className="isec b2-sec" data-tone="light" aria-label={p.h}>
      <div className="b2-intro">
        <h2 className="pp-h2" data-r="left">{p.h}</h2>
        <p className="pp-sub16" data-r="right" style={v({ "--i": 1 })}>{p.sub}</p>
      </div>
      <div className="b2" data-r="bento">
        <div className="b2-col">{card(0)}{card(2)}</div>
        <div className="b2-col">{card(1)}{card(3)}</div>
      </div>
    </section>
  );
}

/* The concentric triangles behind the two CTA bands (462:1652 mid-page, 464:1674 closing + footer). Each image is the shader on a
   canvas 700 px wider than the frame on both sides, cropped to the rings; inner.css places it in Figma px from the frame. The rings
   settle in when the band is reached and drift toward the cursor (PageMotion [data-rings]). */
export function Rings({ k }: { k: "band" | "close" }) {
  const [a, w, width, height] = k === "band" ? [tba, tbw, 2051, 671] : [tca, tcw, 1591, 1379];
  return (
    <div className={`rings rings-${k}`} data-r="rings" data-rings aria-hidden="true">
      <Pic className="rings-pic" a={a} w={w} width={width} height={height} />
    </div>
  );
}
