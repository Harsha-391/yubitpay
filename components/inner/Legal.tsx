import { Icon } from "../Icon";
import { Btn } from "./Parts";
import { PageMotion } from "./PageMotion";
import { Reveal } from "@/lib/motion/Reveal";
import { ROUTES } from "@/lib/ia";

const nn = (n: number) => String(n + 1).padStart(2, "0");

/*
  A legal draft in the Figma "Legal / Privacy Policy" layout (144:2967): compact header, a draft notice, the sticky contents
  list beside the article ([data-spy] marks the section being read), a closing notice. Long-form reading, so the motion is
  quiet: only the header loads (title rises from its mask, description surfaces, the draft pill pops, the date drops).
  Styles: app/(site)/privacy/privacy.css.
*/
export function LegalPage({ title, sub, sections, tocNote, outro }: { title: string; sub: string; sections: [string, string[]][]; tocNote?: React.ReactNode; outro: string }) {
  return (
    <main className="inner p2">
      <section className="ihero lg-head" data-load="legal" aria-label={title}>
        <Icon n="legal-glow" w={780} h={800} className="lg-glow" />
        <div className="flutes" aria-hidden="true" />
        <div className="ihero-in sec lg-in">
          <p className="eyebrow ihero-eb">LEGAL / DRAFT DOCUMENT</p>
          <h1 className="lg-h"><span>{title}</span></h1>
          <p className="ihero-sub lg-sub">{sub}</p>
          <div className="lg-status">
            <span className="lg-pill">Draft for legal review</span>
            <span className="mono lg-date">Updated: [DATE TO BE CONFIRMED]</span>
          </div>
        </div>
      </section>

      <section className="isec p2-sec lg-article" data-tone="light" aria-label={`${title} draft`}>
        <div className="p2-notice">
          <p className="p2-notice-t lg-nt">Draft for legal review — not approved policy</p>
          <p className="p2-p14">Sample drafting content for design review, not legal advice. Confirm the legal entity, actual business practices and applicable law before publication. This mockup makes no final legal or business commitments.</p>
        </div>
        <div className="lg-layout">
          <nav className="lg-toc" aria-label="On this page">
            <p className="p2-eb">ON THIS PAGE</p>
            <div className="lg-toc-list" data-spy>
              {sections.map(([t], n) => <a key={t} href={`#section-${nn(n)}`}>{nn(n)}  {t}</a>)}
            </div>
            {tocNote && <p className="mono lg-toc-note">{tocNote}</p>}
          </nav>
          <div className="lg-body">
            {sections.map(([t, ps], n) => (
              <section key={t} id={`section-${nn(n)}`} className="lg-sec" aria-label={t}>
                <p className="mono lg-ref">#section-{nn(n)}</p>
                <h2 className="lg-h2">{nn(n)}. {t}</h2>
                {ps.map((p) => <p key={p.slice(0, 24)} className="p2-p">{p}</p>)}
              </section>
            ))}
            <div className="p2-notice">
              <p className="p2-notice-t lg-nt">Questions about this draft?</p>
              <p className="p2-p14">{outro}</p>
            </div>
            <div className="ihero-actions">
              <Btn href={ROUTES.contact} kind="edge">Contact the team</Btn>
              <Btn href="#" kind="edge">Back to top</Btn>
            </div>
          </div>
        </div>
      </section>

      <Reveal />
      <PageMotion />
    </main>
  );
}
