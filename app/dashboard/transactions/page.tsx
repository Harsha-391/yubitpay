import type { Metadata } from "next";
import { DashHead, Metric, Stamp } from "@/components/inner/Dash";
import { Btn } from "@/components/inner/Parts";
import { Transactions } from "@/components/inner/PayoutHistory";

export const metadata: Metadata = { title: "Transactions and Reports — Yubit Pay dashboard" };

// /dashboard/transactions, copy word for word from Figma "Dashboard / Transactions and Reports / Desktop 1440" (144:4525)
export default function Page() {
  return (
    <>
      <DashHead title="Transactions and Reports" sub="Filter money movement, review outcomes and prepare a sample reconciliation export." action={<Btn href="#report">Export report</Btn>} />
      <div className="db-row">
        <Metric i={2} dark label="Total transactions" value="1,248" note="1,245 payouts + 3 collections" />
        <Metric i={3} label="Successful transactions" value="1,216" note="97.44% of all sample transactions" />
        <Metric i={4} label="Needs attention" value="32" note="22 pending · 10 failed" />
      </div>
      <Transactions />
      <Stamp />
    </>
  );
}
