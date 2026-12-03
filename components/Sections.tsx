import { Accordion, type QA } from "./Accordion";
import { FootCol } from "./FootCol";
import { ApiCard } from "./inner/Parts";
import { PAYOUTS } from "@/lib/products";
import Link from "next/link";
import { FOOTER, ROUTES } from "@/lib/ia";
import { Icon } from "./Icon";
import { Chars, Outro } from "./Scenes";

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

const benefits = ["Consistent request and response patterns", "Webhooks that keep your product in sync", "A sandbox to test before you go live"];
const steps = [
  { n: "01", t: "Explore the stack", d: "Find the APIs that fit your product." },
  { n: "02", t: "Build and test", d: "Connect your workflows in the sandbox." },
  { n: "03", t: "Bring it to life", d: "Work with our team to get launch-ready." },
];
// Only the first answer is in the Figma; the other three are assembled from copy already on the page — replace with real answers.
const faqs: QA[] = [
  { q: "What can I build with Yubit Pay?", a: "Use our APIs to collect payments, send payouts and connect banking workflows to your product. Start with one use case and add more as your business grows." },
  // TODO: real copy (answers 2–4 are placeholders)
  { q: "Who is Yubit Pay built for?", a: "Startups and fintechs, platforms and marketplaces, and SaaS and tech companies that want to embed collections, payouts and open banking into their product." },
  { q: "Can I test the APIs before going live?", a: "Yes. Connect your workflows in the sandbox and test them before you go live." },
  { q: "How do I get started with pricing and onboarding?", a: "Talk to our team. We’ll help you find the APIs that fit your product and get launch-ready." },
];

export function DeveloperExperience() {
  return (
    // the dark frame grows out of the lime tape above it (Flow.tsx scales .frame by scroll)
    <div className="frame-wrap" data-tone="light">
    <section className="sec dev frame" id="dev" aria-label="Developer experience" data-spot data-tone="dark">
      <div className="dev-intro">
        <div className="dev-story">
          <p className="eyebrow" data-r="up">LESS FRICTION. MORE SHIPPING.</p>
          <div className="stack18">
            <h2 className="h2 lines" data-r="lines">
              <span className="ln"><span>Built for the way</span></span>
              <span className="ln"><span>you build.</span></span>
            </h2>
            <p className="lead" data-r="right">Your team shouldn’t have to become banking experts to build a great financial product. Work with clear APIs, predictable responses and event-driven workflows.</p>
          </div>
          <ul className="benefits">
            {benefits.map((b, n) => (
              <li key={b} className="benefit" data-r="up" style={i(n)}>
                <Icon n="check" w={17} />
                {b}
              </li>
            ))}
          </ul>
          <a className="btn btn-ghost btn-docs" href="#" data-r="pop">
            Read the docs
            <Icon n="arrow-up-right-docs" w={18} />
          </a>
        </div>
        {/* the /products/payouts hero's card (designers' change list, 2026-11-30) */}
        <ApiCard request={PAYOUTS.hero.request} body={PAYOUTS.hero.body} response={PAYOUTS.hero.response} reveal />
      </div>
      <ol className="journey" id="journey">
        <li className="journey-bar" aria-hidden="true"><i id="journey-fill" /></li>
        {steps.map((s, n) => (
          <li key={s.n} className="step" data-r="up" style={i(n)}>
            <span className="mono lime step-n">{s.n}</span>
            <div className="step-d">
              <p className="step-t">{s.t}</p>
              <p className="step-p">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
    </div>
  );
}

// `eyebrow={false}`: the Payouts frame's instance, which drops the eyebrow
export function Faq({ eyebrow = true }: { eyebrow?: boolean }) {
  return (
    <section className="sec faq" aria-label="Frequently asked questions" data-tone="light">
      <div className="faq-intro">
        {eyebrow && <p className="eyebrow dark" data-r="up">A LITTLE MORE CLARITY</p>}
        <Chars className="h2 ink" lines={["Good questions.", "Clear answers."]} />
        <p className="faq-more" data-r="up" style={i(1)}>Have something else in mind?</p>
        <a className="faq-link" href="#" data-r="up" style={i(2)}>
          Let’s talk about your use case
          <Icon n="arrow-up-right-faq" w={18} />
        </a>
      </div>
      <Accordion items={faqs} />
    </section>
  );
}

// Closing CTA band (Figma component "Home / CTA Band"): the last section of most pages.
// `className` + `children`: a backdrop behind the band — the concentric triangle that runs on behind the footer (Figma
// "Frame 84", 464:1674 on Payouts, 391:1721 for the homepage) or Payouts' mid-page one.
export function CtaBand({ label = "Talk to our team", href = "#", className, children, h, sub }: { label?: string; href?: string; className?: string; children?: React.ReactNode; h?: string; sub?: string }) {
  return (
    <div className={className ? `closing ${className}` : "closing"} data-tone="dark">
      {children}
      <section className="cta-wrap sec" aria-label="Build with Yubit Pay">
        <div className="cta" data-r="up" data-spot data-tilt>
          <Icon n="conversion-glow" w={600} className="cta-glow" />
          <div className="cta-copy">
            <p className="eyebrow">BUILD WHAT’S NEXT</p>
            <h2 className="cta-h" data-r="blur">{h ?? <>Big ideas deserve<br />a better foundation.</>}</h2>
            <p className="cta-p">{sub ?? "Let’s build your next financial experience, together."}</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-lime btn-cta" href={href} data-r="pop" data-magnet>
              {label}
              <Icon n="arrow-up-right-cta" w={18} />
            </Link>
            <Link className="cta-doc" href={ROUTES.docs}>Or explore the documentation ↗</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// Site footer (Figma component "Home / Footer"), rendered once by the shared layout.
export function Footer() {
  return (
    <div className="closing" data-tone="dark">
      <footer className="sec foot">
        <div className="foot-nav">
          <div className="foot-brand" data-r="deal">
            <Link className="brand" href="/">
              <span className="brand-sym"><Icon n="waypoints" w={23} /></span>
              yubit pay
            </Link>
            <p className="foot-about">Financial infrastructure for the next generation of Indian businesses.</p>
            <p className="foot-tag">Built for India. Open to possibility.</p>
          </div>
          {FOOTER.map((g, n) => <FootCol key={g.h} g={g} n={n + 1} />)}
        </div>
        <div className="legal">
          <p>© 2026 Yubit Pay. All rights reserved.</p>
          <div className="legal-links">
            <Link href={ROUTES.privacy}>Privacy policy</Link>
            <Link href={ROUTES.terms}>Terms of service</Link>
            <Link href={ROUTES.refund}>Refund policy</Link>
          </div>
          <p>India · English</p>
        </div>
        <Outro />
      </footer>
    </div>
  );
}
