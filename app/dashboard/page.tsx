import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { DashHead, Ledger, Metric, Stamp, iv } from "@/components/inner/Dash";
import { NewAccount, NewPayout } from "@/components/inner/DashFlows";
import { PAYOUTS } from "@/lib/dashboard";

export const metadata: Metadata = { title: "Overview — Yubit Pay dashboard" };

const OUTCOMES = [
  { icon: "d-check", t: "Success", n: "1,216", p: "97.44%" },
  { icon: "d-clock", t: "Pending", n: "22", p: "1.76%" },
  { icon: "d-x", t: "Failed", n: "10", p: "0.80%" },
];

// /dashboard, copy word for word from Figma "Dashboard / Overview / Desktop 1440" (144:7117)
export default function Page() {
  return (
    <>
      <DashHead title="Overview" sub="A clear view of your sample workspace’s money movement." action={<NewPayout />} />
      <div className="db-row">
        <Metric i={2} dark label="Available balance" value="₹24,80,000" note="INR · Illustrative sandbox funds" />
        <Metric i={3} label="Total transactions" value="1,248" note="1,245 payouts + 3 collections" />
        <Metric i={4} label="Successful transactions" value="1,216" note="97.44% of all sample transactions" />
      </div>
      <div className="db-row ov-row">
        <section className="db-card ov-out" style={iv(5)} aria-labelledby="ov-out">
          <div className="ov-head"><h2 id="ov-out" className="db-h2">Transaction outcomes</h2><p className="db-p12">31 Oct 2026</p></div>
          <div className="ov-chart">
            {/* "Success rate plot": the ring is 15.3 wide on a 180 box; the arc runs clockwise from the top */}
            <div className="ov-plot">
              <svg viewBox="0 0 180 180" aria-hidden="true">
                <circle cx="90" cy="90" r="82.35" stroke="#e8efdd" strokeWidth="15.3" fill="none" />
                <circle cx="90" cy="90" r="82.35" stroke="#14281d" strokeWidth="15.3" fill="none" pathLength="100" strokeDasharray="97.44 100" transform="rotate(-90 90 90)" />
              </svg>
              <p className="ov-rate">97.44%</p>
              <p className="db-p12">Success rate</p>
            </div>
            <div className="ov-legend">
              {OUTCOMES.map((o) => (
                <p key={o.t} className="ov-o"><Icon n={o.icon} w={18} /><span className="ov-o-t">{o.t}</span><b>{o.n}</b><span className="mono ov-o-p">{o.p}</span></p>
              ))}
              <hr className="db-hr" />
              <p className="db-p">1,216 successful / 1,248 total. Pending requests are not counted as successful.</p>
            </div>
          </div>
        </section>
        <section className="db-card ov-att" style={iv(6)} aria-labelledby="ov-att">
          <div className="ov-att-h"><Icon n="d-scan" w={18} /><h2 id="ov-att" className="db-h2">Keep things moving</h2></div>
          <div className="ov-item"><p className="ov-item-t">22 transactions pending</p><p className="db-p">North Loom · ₹40,000 via NEFT is processing. Check status before retrying.</p></div>
          <hr className="db-hr" />
          <div className="ov-item"><p className="ov-item-t">10 transactions need review</p><p className="db-p">Cedar Labs · ₹1,500 via UPI failed. Recipient verification required.</p></div>
          <Link className="db-link" href="/dashboard/transactions">Review exceptions<Icon n="d-payouts" w={18} /></Link>
        </section>
      </div>
      <section className="db-card" style={iv(7)} aria-labelledby="ov-next">
        <h2 id="ov-next" className="db-h2">Your next move</h2>
        <div className="db-actions"><NewPayout /><NewAccount /></div>
        <p className="db-p">Test a vendor payment or assign a unique account to a customer. Sandbox only.</p>
      </section>
      <Ledger i={8} title="Recent payout activity" rows={PAYOUTS} foot="6 recent requests" />
      <Stamp />
    </>
  );
}
