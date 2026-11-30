import { Accordion } from "@/components/Accordion";
import { CtaBand, Faq } from "@/components/Sections";
import { ROUTES } from "@/lib/ia";
import { Reveal } from "@/lib/motion/Reveal";
import { BAND_SUB, FAQ, PRICING_NOTE, type Product } from "@/lib/products";
import { PageMotion } from "./PageMotion";
import { ApiCard, Band, Btn, DOCS, InnerHero, Intro, PriceTable, ProductCard, START } from "./Parts";
import { Bento, Fan, Rings } from "./Payouts";

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

/*
  Product page template (Payouts / Collections / UPI), choreographed by "Yubit Pay Products Pages Motion Direction.pdf":
  §1 hero (two-handed heading, popping buttons, rising preview) · §2 the four steps are a held deck that is dealt out ·
  §3 the feature cards assemble from two directions · §4 the CTA band knows where the cursor is · §5 the pricing arrives whole ·
  §6 the two product cards cross on parabolic arcs. FAQ, closing band and footer keep their existing motion (§7–9 are placeholders).

  The Payouts frame has been redrawn: a fanned deck of patterned cards, four shader cards, the site CTA band on a shader triangle
  mid-page and at the close, and the homepage FAQ. Collections and UPI keep the template in their own palettes (pp-<page> in
  products.css): Collections on white with lime-in-dark step cards, UPI in the developer frames' palette (.p2) with deep step cards.
*/
export function ProductPage({ p }: { p: Product }) {
  const pay = p.title === "Payouts", upi = p.title === "UPI";
  const actions = <><Btn href={START}>Get Started</Btn><Btn href={DOCS} kind={p.outline}>Read the docs</Btn></>;
  return (
    <main className={`inner pp-${p.title.toLowerCase()}${upi ? " p2" : ""}`}>
      <InnerHero eyebrow={p.hero.eyebrow} tags={!!p.hero.eyebrow} lines={p.hero.lines} sub={p.hero.sub} actions={actions}>
        <ApiCard request={p.hero.request} body={p.hero.body} response={p.hero.response} dv={upi} />
      </InnerHero>

      {pay ? <Fan p={p.process} /> : (
        // §2: a held deck; PageMotion [data-deck] deals the cards to their slots as the section scrolls (pinned on desktop)
        <section className="deck-sec" data-deck data-tone="light" aria-label={p.process.h}>
          <div className="isec deck-stage">
            <Intro eyebrow={p.process.eyebrow} h={p.process.h} sub={p.process.sub} how="lines" />
            <ol className="steps">
              {p.process.steps.map((s, n) => (
                <li key={s.t} className="step-c" style={i(n)}>
                  {/* the Collections frame draws each step as a lime card inside a dark one; elsewhere this wrapper is display: contents */}
                  <div className="step-in">
                    <span className="mono step-no">0{n + 1} <span className="step-arrow">→</span></span>
                    <h3 className="ih3">{s.t}</h3>
                    <p className="step-d14">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {pay ? <Bento p={p.panels} /> : (
        // §3: left column falls from above, right column rises from below; they land together, then their copy surfaces
        <section className="isec bento-sec" data-tone="light" aria-label={p.panels.h}>
          <Intro eyebrow={p.panels.eyebrow} h={p.panels.h} sub={p.panels.sub} how="sides" />
          <div className="panels" data-r="bento">
            {p.panels.items.map((x) => (
              <article key={x.t} className="panel">
                <h3 className="ih3">{x.t}</h3>
                <p className="ibody">{x.d}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {pay
        ? <CtaBand href={ROUTES.contact} className="tri-band"><Rings k="band" /></CtaBand>
        : <Band tri h={p.band.h} sub={BAND_SUB}><Btn href={START}>Get Started</Btn><Btn href={DOCS} kind={p.outline}>Read the docs</Btn></Band>}

      {/* §5: the pricing slides up from below the section as one piece, already complete; a shimmer crosses each table once it
          rests; rows light on hover. Figma draws no card around it, and stacks the two buttons. */}
      <section className="isec plan-sec" data-tone="light" aria-label={p.pricing.h}>
        <Intro eyebrow={p.pricing.eyebrow} h={p.pricing.h} how="lines" />
        <div className="plan-wrap" data-r="plan">
          <div className="plan">
            <h3 className="ih3 ih3-lg">{p.pricing.name}</h3>
            <p className="step-d14">{p.pricing.sub}</p>
            {p.pricing.tables.map((t) => <PriceTable key={t.head[0]} t={t} />)}
            <p className="step-d14">{PRICING_NOTE}</p>
          </div>
          <div className="plan-cta">
            <span className="plan-go"><Btn href={START}>Get Started</Btn></span>
            <Btn href={p.pricing.second.href} kind={p.outline}>{p.pricing.second.label}</Btn>
          </div>
        </div>
      </section>

      {/* §6: each card is thrown from the opposite edge; the arcs cross mid-screen, then figure → detail → label surface */}
      <section className="isec arc-sec" data-tone="light" aria-label={p.connected.h}>
        <Intro eyebrow={p.connected.eyebrow} h={p.connected.h} how="up" />
        <div className="pcards" data-r="arc">
          <ProductCard k={p.connected.cards[0]} p2={upi} />
          <ProductCard k={p.connected.cards[1]} p2={upi} />
        </div>
      </section>

      {pay ? <Faq eyebrow={false} /> : (
        <section className="isec ifaq" data-tone="light" aria-label="Frequently asked questions">
          <Intro eyebrow="A LITTLE MORE CLARITY" h="Good questions. Clear answers." how="chars" />
          <Accordion items={FAQ} />
        </section>
      )}

      {pay
        ? <CtaBand href={ROUTES.contact} className="tri-close"><Rings k="close" /></CtaBand>
        : <CtaBand label="Get Started" href={START} />}
      <Reveal />
      <PageMotion />
    </main>
  );
}
