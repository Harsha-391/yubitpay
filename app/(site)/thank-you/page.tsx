import type { Metadata } from "next";
import { Btn, DOCS, InnerHero, Intro } from "@/components/inner/Parts";
import { PageMotion } from "@/components/inner/PageMotion";
import { Reveal } from "@/lib/motion/Reveal";
import "../contact/contact.css";

export const metadata: Metadata = { title: "Thank you — Yubit Pay", robots: { index: false } };

const FIRST = "/dashboard/payouts/first";
const i = (n: number) => ({ "--i": n }) as React.CSSProperties;
// "Your path to the first payout", word for word from the dashboard's first-time frame (144:3441)
const STEPS = [
  ["Add a recipient", "Create a sandbox recipient and verify the destination."],
  ["Send a test payout", "Try ₹25,000 via IMPS with a unique business reference."],
  ["Review the callback", "Confirm the outcome and reconcile the event in your app."],
];

/*
  /thank-you: where sign-up lands. Figma has only an empty "Building ThankYou" placeholder (293:10652), so this is the
  contact-success page's shape filled with Figma's own copy (the sign-up page's confirmation and the first-time
  workspace's steps). Hero load "pop" · the steps' heading arrives from both sides, the cards rise in order.
*/
export default function Page() {
  return (
    <main className="inner p2">
      <InnerHero
        load="pop" eyebrow="✓ ACCOUNT CREATED" lines={["Thank you.", "Your sandbox is ready."]}
        sub="Sandbox account activated instantly; live access subject to onboarding. Explore the APIs before you plan live access."
        actions={<><Btn href={FIRST}>Open your workspace</Btn><Btn href={DOCS} kind="edge">Read the docs</Btn></>}
      />

      <section className="isec p2-sec" data-tone="light" aria-label="Your path to the first payout">
        <Intro eyebrow="WHAT HAPPENS NEXT" h="Your path to the first payout" how="sides" />
        <ol className="cs-steps">
          {STEPS.map(([t, d], n) => (
            <li key={t} className="p2-card" data-r="up" style={i(n)}>
              <span className="mono cs-no">0{n + 1} →</span>
              <h3 className="p2-h24">{t}</h3>
              <p className="p2-p14">{d}</p>
            </li>
          ))}
        </ol>
        <div className="ihero-actions" data-r="up" style={i(3)}>
          <Btn href={FIRST}>Open your workspace</Btn>
          <Btn href="/" kind="edge">Back to Home</Btn>
        </div>
      </section>

      <Reveal />
      <PageMotion />
    </main>
  );
}
