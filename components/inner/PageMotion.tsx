"use client";
import { useEffect } from "react";
import { clamp, easeInOut, easeOut, layoutTop, mix, seg } from "@/lib/motion/math";
import { createPut } from "@/lib/motion/put";
import { scene } from "@/lib/motion/scene";
import { unit } from "@/lib/viewport";

/*
  Inner-page motion that CSS reveals can't do (product brief, "Yubit Pay Products Pages Motion Direction.pdf"):
    [data-deck]  §2 a held deck of cards; scroll deals the top card to its slot, then the next, each tilting on its way
                 out and settling flat, as the list scrolls by (not pinned: a pinned stage left a screen of empty space).
                 Scrubbed, so it gathers back into the deck when you scroll up.
    [data-rings] §4 on Payouts, where the triangle is Figma's shader: the rings drift toward the cursor, with the same heavy lag.
    [data-fan]   Payouts' fanned deck: a tap brings a covered card to the front (hover and focus do it in CSS). Not motion, so it
                 is wired up under reduced motion too.
*/
export function PageMotion() {
  useEffect(() => {
    const offs: (() => void)[] = [];
    const fans = [...document.querySelectorAll<HTMLElement>("[data-fan]")];
    const tap = (e: Event) => {
      const c = (e.target as Element).closest<HTMLElement>(".fan-c");
      if (!c) return;
      const up = !c.classList.contains("is-up");
      c.parentElement!.querySelectorAll(".is-up").forEach((x) => x.classList.remove("is-up"));
      c.classList.toggle("is-up", up);
    };
    fans.forEach((f) => f.addEventListener("click", tap));
    offs.push(() => fans.forEach((f) => f.removeEventListener("click", tap)));
    if (!document.documentElement.classList.contains("m")) return () => offs.forEach((f) => f());

    // ---- §2 the deck
    const { put } = createPut();
    const decks = [...document.querySelectorAll<HTMLElement>("[data-deck]")].map((el) => {
      const list = el.querySelector<HTMLElement>(".steps")!;
      return { el, list, cards: [...list.children] as HTMLElement[], lt: 0, lh: 0, slots: [] as number[][], anchor: [0, 0] };
    });
    let vh = 0, u = 1;
    if (decks.length) offs.push(scene({
      measure() {
        vh = window.innerHeight; u = unit();
        for (const d of decks) {
          d.lt = layoutTop(d.list); d.lh = d.list.offsetHeight;
          d.slots = d.cards.map((c) => [c.offsetLeft, c.offsetTop]);
          d.anchor = d.slots[0]; // the deck is held over the first slot
        }
      },
      frame(y) {
        for (const d of decks) {
          // not pinned: it deals while the row crosses the lower part of the screen
          const p = clamp((y + vh * 0.85 - d.lt) / (d.lh + vh * 0.25));
          const e = d.cards.map((_, k) => easeInOut(seg(p, 0.06 + k * 0.21, 0.36 + k * 0.21)));
          d.cards.forEach((c, k) => {
            let gone = 0;
            for (let j = 0; j < k; j++) gone += e[j];
            const depth = k - gone, t = e[k], arc = Math.sin(Math.PI * t); // depth: its place in what is left of the deck
            const sx = d.anchor[0] - d.slots[k][0] + depth * 12 * u, sy = d.anchor[1] - d.slots[k][1] - depth * 12 * u - 16 * u;
            const x = mix(sx, 0, t), yy = mix(sy, 0, t) - arc * 28 * u;
            const rot = mix(-1.5 + depth * 1.6, 0, t) - arc * 6, sc = mix(1 - depth * 0.035, 1, t);
            put(c, "transform", t >= 1 ? "none" : `translate3d(${x.toFixed(1)}px, ${yy.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`);
            put(c, "z-index", String(10 - k));
            put(c, "--sh", (1 - t).toFixed(3));
          });
        }
      },
    }));

    // ---- Payouts' queue (desktop), pinned like the landing page's Solutions track: the section is taller than the screen and its
    //      stage sticks. The heading and card 01 stay where they are. A little scroll opens cards 02–04 backwards into a row to
    //      the right of 01 (--q), the last one running off the screen's edge; more scroll glides the row forward until the last
    //      card is in view (--drift), the heading leaving through the left edge; the bar's mark follows (1:1 with scroll, as the landing
    //      track). Scrubbed both ways. Positions come from the section's padding and widths, never from transformed boxes.
    //      The deck is drawn at FAN_SCALE of the page unit (products.css `.fan { --u }`).
    const FAN_SCALE = 1.12, OPEN = 0.35, HOLD = 0.2; // open: screens of scroll to open the fan (a little scroll); hold: a short rest on the last card
    const queues = [...document.querySelectorAll<HTMLElement>(".fan-sec")].map((sec) => ({
      sec, fan: sec.querySelector<HTMLElement>(".fan")!, intro: sec.querySelector<HTMLElement>(".fan-intro")!,
      pin: sec.querySelector<HTMLElement>(".fan-pin")!, bar: sec.querySelector<HTMLElement>(".fan-bar"), mark: sec.querySelector<HTMLElement>(".fan-bar i"), start: 0, over: 0, out: 0, on: false,
    }));
    if (queues.length) offs.push(scene({
      measure() {
        vh = window.innerHeight; u = unit();
        const vw = document.documentElement.clientWidth, fu = u * FAN_SCALE;
        for (const s of queues) {
          s.on = window.innerWidth >= 1100; // the breakpoint where the deck is a fan (products.css)
          const cs = getComputedStyle(s.sec);
          const fanLeft = s.sec.clientWidth - parseFloat(cs.paddingRight) - s.fan.offsetWidth; // the row is space-between: card 01's place
          // the row of four starts at card 01's own place; glide until the last card sits at the page margin (the section's own
          // right padding, mirroring the heading's left one). The heading goes all the way off the screen's left edge.
          s.over = Math.max(0, fanLeft + (4 * 299 + 3 * 20) * fu - (vw - parseFloat(cs.paddingRight)));
          s.out = parseFloat(cs.paddingLeft) + s.intro.offsetWidth + 24 * u;
          // the stage is as tall as the deck; it sticks centred on the screen (--pin-top), for the open + glide + hold scroll
          s.sec.style.height = ""; put(s.pin, "--pin-top", "0px");
          const pinH = s.pin.offsetHeight, pinTop = Math.max(0, (vh - pinH) / 2);
          put(s.pin, "--pin-top", `${pinTop.toFixed(1)}px`);
          s.sec.style.height = s.on ? `${(pinH + vh * (OPEN + HOLD) + s.over).toFixed(0)}px` : "";
          s.start = layoutTop(s.sec) - pinTop; // scrollY at which the stage starts to stick
        }
      },
      frame(y) {
        for (const s of queues) {
          const q = s.on ? easeInOut(clamp((y - s.start + vh * 0.25) / (vh * (OPEN + 0.25)))) : 0;
          const d = s.on && s.over > 0 ? clamp((y - s.start - vh * OPEN) / s.over) : 0;
          put(s.fan, "--q", q.toFixed(4));
          put(s.fan, "--drift", `${(s.over * d).toFixed(1)}px`);
          // the heading leaves through the left edge with the glide, at full strength (no fade)
          put(s.intro, "translate", d ? `${(-s.out * d).toFixed(1)}px 0` : "none");
          put(s.bar, "opacity", q.toFixed(3));
          put(s.mark, "translate", `${(d * 300).toFixed(1)}% 0`);
        }
      },
    }));

    // ---- [data-stack] L6: each child sticks once its bottom reaches the screen's bottom (top = screen − own height), so the
    //      next one slides over it only after it has been seen whole. Written on measure only; CSS makes them sticky (desktop).
    //      Flow tops come from the (non-sticky) stack's top plus the heights before, because a stuck child's offsetTop moves.
    // ---- [data-grow] H8: a dark band grows out of what is around it. [data-seq] G1: --p 0→1 as a list rises; CSS staggers its children.
    const stacks = [...document.querySelectorAll<HTMLElement>("[data-stack]")];
    const grows = [...document.querySelectorAll<HTMLElement>("[data-grow]")];
    const seqs = [...document.querySelectorAll<HTMLElement>("[data-seq]")];
    const flow = new Map<Element, number>();
    const top = (el: HTMLElement) => { // inside a stack child, measure from the child (both carry the same stuck offset)
      const c = el.closest<HTMLElement>("[data-stack] > *");
      return c ? flow.get(c)! + layoutTop(el) - layoutTop(c) : layoutTop(el);
    };
    let growTop: number[] = [], seqTop: number[] = [], seqSpan: number[] = [];
    if (stacks.length + grows.length + seqs.length) offs.push(scene({
      measure() {
        vh = window.innerHeight; u = unit();
        for (const s of stacks) {
          let t = layoutTop(s);
          for (const c of s.children as HTMLCollectionOf<HTMLElement>) {
            flow.set(c, t); t += c.offsetHeight;
            put(c, "top", `${Math.min(0, vh - c.offsetHeight)}px`);
          }
        }
        growTop = grows.map(top); seqTop = seqs.map(top);
        seqSpan = seqs.map((el) => Math.max(vh * 0.35, el.offsetHeight * 0.9)); // a stacked list (phones) takes its own height to play through
      },
      frame(y) {
        // done by the time the list's top is a third of a screen above the bottom edge: the whole row is in view by then
        seqs.forEach((el, k) => put(el, "--p", clamp((y + vh * 0.92 - seqTop[k]) / seqSpan[k]).toFixed(3)));
        grows.forEach((el, k) => {
          const e = easeOut(clamp((y + vh - growTop[k]) / (vh * 0.7)));
          put(el, "transform", e >= 1 ? "none" : `scale(${(0.9 + 0.1 * e).toFixed(4)})`);
          put(el, "border-radius", e >= 1 ? "0" : `${(32 * u).toFixed(1)}px`);
        });
      },
    }));

    // ---- [data-spy] an "On this page" list: the anchor whose section is under the top third of the screen is current
    //      (aria-current), and its .spy-bar slides to it. Attributes and the bar change only when the section changes.
    const spies = [...document.querySelectorAll<HTMLElement>("[data-spy]")].map((nav) => ({
      links: [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')], bar: nav.querySelector<HTMLElement>(".spy-bar"), tops: [] as number[],
    }));
    if (spies.length) offs.push(scene({
      measure() {
        vh = window.innerHeight;
        for (const s of spies) s.tops = s.links.map((a) => { const t = document.getElementById(a.hash.slice(1)); return t ? top(t) : Infinity; });
      },
      frame(y) {
        for (const s of spies) {
          let k = 0;
          s.tops.forEach((t, n) => { if (t <= y + vh * 0.3) k = n; });
          s.links.forEach((a, n) => put(a, "aria-current", n === k ? "true" : "false", true));
          put(s.bar, "transform", `translateY(${s.links[k]?.offsetTop ?? 0}px)`);
        }
      },
    }));

    // ---- [data-fill] H7: each word's opacity from the block's progress through the lower screen, scrubbed both ways.
    //      Written per word through put (only the few words crossing the threshold change in a frame).
    const fills = [...document.querySelectorAll<HTMLElement>("[data-fill]")].map((el) => ({ el, words: [...el.querySelectorAll<HTMLElement>(".fw")], top: 0, h: 0 }));
    if (fills.length) offs.push(scene({
      measure() { vh = window.innerHeight; for (const f of fills) { f.top = top(f.el); f.h = f.el.offsetHeight; } },
      frame(y) {
        for (const f of fills) {
          const p = clamp((y + vh * 0.85 - f.top) / (f.h + vh * 0.35)), n = f.words.length;
          f.words.forEach((w, k) => put(w, "opacity", clamp(p * (n + 6) - k, 0.15, 1).toFixed(2)));
        }
      },
    }));

    // ---- §4 on Payouts: the shader rings lean toward the cursor while it is over (or near) their band, and ease home when it
    //      leaves. Only `translate` is written; the loop stops once every layer has settled.
    const rings = [...document.querySelectorAll<HTMLElement>("[data-rings]")].map((el) => ({ el, band: el.parentElement!, x: 0, y: 0, tx: 0, ty: 0 }));
    if (rings.length && matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let raf = 0, last = 0;
      const tick = (t: number) => {
        const dt = Math.min(64, last ? t - last : 16); last = t;
        const k = 1 - Math.exp(-dt / 650);
        let busy = false;
        for (const s of rings) {
          s.x += (s.tx - s.x) * k; s.y += (s.ty - s.y) * k;
          if (Math.abs(s.tx - s.x) > 0.05 || Math.abs(s.ty - s.y) > 0.05) busy = true; else { s.x = s.tx; s.y = s.ty; }
          put(s.el, "translate", `${s.x.toFixed(1)}px ${s.y.toFixed(1)}px`);
        }
        raf = busy ? requestAnimationFrame(tick) : 0;
        if (!raf) last = 0;
      };
      const move = (e: PointerEvent) => {
        const u = unit();
        let changed = false;
        for (const s of rings) {
          const b = s.band.getBoundingClientRect(), near = e.clientY > b.top - 120 && e.clientY < b.bottom + 120;
          const tx = near ? clamp(((e.clientX - b.left) / b.width) * 2 - 1, -1, 1) * 22 * u : 0;
          const ty = near ? clamp(((e.clientY - b.top) / b.height) * 2 - 1, -1, 1) * 14 * u : 0;
          if (tx !== s.tx || ty !== s.ty) { s.tx = tx; s.ty = ty; changed = true; }
        }
        if (changed && !raf) raf = requestAnimationFrame(tick);
      };
      window.addEventListener("pointermove", move, { passive: true });
      offs.push(() => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); });
    }

    return () => offs.forEach((f) => f());
  }, []);
  return null;
}
