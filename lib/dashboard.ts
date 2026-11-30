// Sample data drawn in the Figma dashboard frames (Aster Labs sample workspace, 31 Oct 2026). Nothing here is live.
export type Status = "ok" | "wait" | "fail";

// Later frames (UPI 144:5133 onward) draw all six destinations; the phone tab bar keeps the first three (Figma 293:13037).
export const DASH_NAV = [
  { t: "Overview", tab: "Overview", href: "/dashboard", icon: "d-overview" },
  { t: "Payouts", tab: "Payouts", href: "/dashboard/payouts", icon: "d-payouts" },
  { t: "Virtual Accounts", tab: "Accounts", href: "/dashboard/virtual-accounts", icon: "d-landmark" },
  { t: "UPI", href: "/dashboard/upi", icon: "d-qr" },
  { t: "Transactions and Reports", href: "/dashboard/transactions", icon: "d-filter" },
  { t: "Settings", href: "/dashboard/settings", icon: "d-settings" },
];

export type Payout = { name: string; ref: string; id: string; amt: string; rail: string; s: Status; t: string };
// "Recent payout activity" / "Payout history" (Overview 144:7242, Payouts 144:6577)
export const PAYOUTS: Payout[] = [
  { name: "Aster Supplies", ref: "vendor_1042", id: "pay_1042", amt: "₹25,000.00", rail: "IMPS", s: "ok", t: "14:32" },
  { name: "Mira Studio", ref: "studio_1043", id: "pay_1043", amt: "₹18,500.00", rail: "UPI", s: "ok", t: "14:26" },
  { name: "North Loom", ref: "loom_1044", id: "pay_1044", amt: "₹40,000.00", rail: "NEFT", s: "wait", t: "14:18" },
  { name: "Kavya Services", ref: "services_1045", id: "pay_1045", amt: "₹2,00,000.00", rail: "RTGS", s: "ok", t: "13:54" },
  { name: "Cedar Labs", ref: "refund_1046", id: "pay_1046", amt: "₹1,500.00", rail: "UPI", s: "fail", t: "13:42" },
  { name: "Aster Supplies", ref: "vendor_1047", id: "pay_1047", amt: "₹2,000.00", rail: "IMPS", s: "ok", t: "13:30" },
];
export const PAYOUT_LABEL: Record<Status, string> = { ok: "Success", wait: "Pending", fail: "Failed" };
export const RAILS = ["IMPS", "NEFT", "RTGS", "UPI"];

// The ledgers' search (recipient, reference or ID) + rail + status filters
export function filterPayouts(q: string, rail: string, s: string) {
  const n = q.trim().toLowerCase();
  return PAYOUTS.filter((r) => (!n || [r.name, r.ref, r.id].some((v) => v.toLowerCase().includes(n))) && (!rail || r.rail === rail) && (!s || r.s === s));
}

export const rupees = (r: Payout) => Number(r.amt.replace(/[₹,]/g, ""));

export function payoutCsv(rows: Payout[]) {
  const head = ["Payment ID", "Type", "Recipient", "Business reference", "Created (IST)", "Rail", "Amount (INR)", "Status"];
  return [head, ...rows.map((r) => [r.id, "Payout", r.name, r.ref, `2026-10-31 ${r.t}`, r.rail, rupees(r).toFixed(2), PAYOUT_LABEL[r.s]])].map((l) => l.join(",")).join("\n");
}

// Virtual Accounts 144:6007 / 144:6060. Mira Studio's one ₹36,000 receipt is named in the specimen's reconciliation note
// (144:5434) but never drawn: its ID, rail and time below are sample values, not Figma's.
export type Receipt = { amt: string; meta: string };
export type VA = { name: string; cust: string; va: string; total: string; count: string; s: Status; receipts: Receipt[] };
export const ACCOUNTS: VA[] = [
  { name: "Aster Supplies", cust: "cust_1042", va: "va_1042", total: "₹1,24,500.00", count: "2 payments", s: "ok", receipts: [
    { amt: "₹1,00,000.00", meta: "col_208 · UPI · 14:20 IST" },
    { amt: "₹24,500.00", meta: "col_209 · NEFT · 12:08 IST" },
  ] },
  { name: "Mira Studio", cust: "cust_1043", va: "va_1043", total: "₹36,000.00", count: "1 payment", s: "ok", receipts: [{ amt: "₹36,000.00", meta: "col_210 · IMPS · 11:40 IST" }] },
  { name: "North Loom", cust: "cust_1044", va: "va_1044", total: "₹0.00", count: "No payments", s: "wait", receipts: [] },
];

// UPI 144:5206
export const UPI_IDS = [
  { name: "Aster Store", vpa: "aster@sample-upi", ref: "store_1042", s: "ok" as Status, label: "Verified", cb: "Latest callback · 14:35 IST" },
  { name: "Mira Studio", vpa: "mira@sample-upi", ref: "store_1043", s: "ok" as Status, label: "Verified", cb: "Latest callback · 14:21 IST" },
  { name: "North Loom", vpa: "northloom@sample-upi", ref: "store_1044", s: "wait" as Status, label: "Pending", cb: "Latest callback · Not received" },
];
