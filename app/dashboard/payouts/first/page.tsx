import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { DashHead, Metric, Stamp, iv } from "@/components/inner/Dash";
import { NewPayout } from "@/components/inner/DashFlows";
import { ROUTES } from "@/lib/ia";

export const metadata: Metadata = { title: "Your first payout — Yubit Pay dashboard" };

const STEPS = [
  { icon: "d-user-plus", t: "Add a recipient", p: "Create a sandbox recipient and verify the destination.", s: "Ready to start" },
  { icon: "d-payouts", t: "Send a test payout", p: "Try ₹25,000 via IMPS with a unique business reference.", s: "Not started" },
  { icon: "d-webhook", t: "Review the callback", p: "Confirm the outcome and reconcile the event in your app.", s: "Not started" },
];
const GUIDES = [
  { icon: "d-book", t: "Payouts quickstart", p: "Build your first server-side request with an illustrative API example.", a: "Read the guide", href: ROUTES.docs },
  { icon: "d-webhook", t: "Connect your endpoint", p: "Validate signatures, handle duplicates and test callback outcomes.", a: "Configure webhooks", href: "/dashboard/settings#webhooks" },
  { icon: "d-chat", t: "Build with support", p: "Find integration guidance before requesting Live onboarding.", a: "Developer resources", href: "/developers/sandbox" },
];

/*
  /dashboard/payouts/first: Figma "Dashboard / Empty State / Desktop 1440" (144:3360), the first-time workspace before any
  payout. Figma's loading specimen and consistency note under it are review notes, not page content, so they are left out.
*/
export default function Page() {
  return (
    <>
      <DashHead title="Your first payout starts here." sub="A first-time sample workspace, before any requests. This is a separate scenario from the populated demo ledger." action={<NewPayout label="Get Started" />} />
      <div className="db-row">
        <Metric i={2} dark label="Available balance" value="₹24,80,000" note="INR · Illustrative sandbox funds" />
        <Metric i={3} label="Payout requests" value="0" note="Your first payout will appear here" />
        <Metric i={4} label="Recipients" value="0" note="Add a sandbox recipient to begin" />
      </div>
      <section className="db-card" style={iv(5)} aria-labelledby="fp-path">
        <div className="ov-head"><h2 id="fp-path" className="db-h2">Your path to the first payout</h2><p className="db-eb">0 of 3 complete</p></div>
        <ol className="db-row fp-steps">
          {STEPS.map((s, k) => (
            <li key={s.t} className={k ? "fp-step" : "fp-step is-now"} aria-current={k ? undefined : "step"}>
              <p className="ov-head"><span className="mono db-eb">{String(k + 1).padStart(2, "0")}</span><Icon n={s.icon} w={18} /></p>
              <p className="fp-t">{s.t}</p>
              <p className="db-p12">{s.p}</p>
              <p className="db-eb fp-s">{s.s}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="db-card db-ledger" style={iv(6)} aria-label="Recent payout activity">
        <div className="db-lt fp-lt"><h2>Recent payout activity</h2><p>0 requests</p></div>
        <div className="fp-none">
          <span className="fp-sym"><Icon n="d-wallet" w={32} /></span>
          <p className="fp-h">No payouts yet. Let’s make the first one.</p>
          <p className="db-p">Create a recipient, send a sandbox payout and follow its status here. Test the full flow without moving real money.</p>
          <NewPayout />
          <p className="mono fp-tag">SANDBOX ONLY · NO LIVE MONEY</p>
        </div>
      </section>
      <section className="fp-guides" style={iv(7)} aria-labelledby="fp-ref">
        <h2 id="fp-ref" className="db-h2">A reference by your side.</h2>
        <div className="db-row">
          {GUIDES.map((g) => (
            <div key={g.t} className="db-card">
              <Icon n={g.icon} w={18} />
              <p className="va-h3">{g.t}</p>
              <p className="db-p">{g.p}</p>
              <Link className="db-link" href={g.href}>{g.a}<Icon n="d-arrow-doc" w={16} /></Link>
            </div>
          ))}
        </div>
      </section>
      <Stamp />
    </>
  );
}
