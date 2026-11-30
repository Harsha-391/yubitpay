import type { Metadata } from "next";
import { DashHead, Metric, Stamp, iv } from "@/components/inner/Dash";
import { ExportPayouts, NewPayout } from "@/components/inner/DashFlows";
import { PayoutHistory } from "@/components/inner/PayoutHistory";

export const metadata: Metadata = { title: "Payouts — Yubit Pay dashboard" };

// /dashboard/payouts, copy word for word from Figma "Dashboard / Payouts / Desktop 1440" (144:6480)
export default function Page() {
  return (
    <>
      <DashHead title="Payouts" sub="Send vendor payments. Follow every transfer from request to outcome." action={<NewPayout />} />
      <div className="db-row">
        <Metric i={2} label="Successful payouts" value="1,213" note="Confirmed · 31 Oct sample data" />
        <Metric i={3} label="Pending payouts" value="22" note="Processing · Check before retrying" />
        <Metric i={4} label="Failed payouts" value="10" note="Not completed · Review response" />
      </div>
      <PayoutHistory />
      <div className="db-row po-foot" style={iv(7)}>
        <ExportPayouts />
        <p className="db-p">1,245 payouts in this sample ledger: 1,213 Success, 22 Pending, 10 Failed. The six recent rows are a subset, not the full ledger.</p>
      </div>
      <Stamp />
    </>
  );
}
