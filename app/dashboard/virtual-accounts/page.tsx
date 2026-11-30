import type { Metadata } from "next";
import { DashHead, Metric, Stamp, iv } from "@/components/inner/Dash";
import { AccountList } from "@/components/inner/AccountList";
import { NewAccount, Notice } from "@/components/inner/DashFlows";

export const metadata: Metadata = { title: "Virtual Accounts — Yubit Pay dashboard" };

// /dashboard/virtual-accounts, copy word for word from Figma "Dashboard / Virtual Accounts / Desktop 1440" (144:5910)
export default function Page() {
  return (
    <>
      <DashHead title="Virtual Accounts" sub="Give each customer a unique account. Match every incoming payment." action={<NewAccount label="Create account" kind="lime" />} />
      <div className="db-row">
        <Metric i={2} label="Virtual accounts" value="3" note="2 Active · 1 Pending" />
        <Metric i={3} label="Received today" value="₹1,60,500" note="3 successful sample collections" />
        <Metric i={4} label="Reconciled payments" value="3 / 3" note="Matched to unique customer IDs" />
      </div>
      <div style={iv(5)}><Notice t="Sandbox accounts only">These identifiers and receipts are illustrative. Do not share them to collect real payments.</Notice></div>
      <AccountList />
      <Stamp />
    </>
  );
}
