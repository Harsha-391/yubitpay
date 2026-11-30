import type { Metadata } from "next";
import { LegalPage } from "@/components/inner/Legal";
import "../privacy/privacy.css";

export const metadata: Metadata = { title: "Refund Policy — Yubit Pay" };

/*
  /refund. Figma has only an empty "Building Refund" placeholder (293:10676), so this is the Privacy draft's layout with
  draft placeholder text written to match it: bracketed items must be confirmed and the whole text needs legal review.
*/
const SECTIONS: [string, string[]][] = [
  ["Scope", [
    "This draft describes how refunds might work for fees paid to [CONFIRMED LEGAL ENTITY] and for refunds a business issues to its own customers through Yubit Pay. The final policy should name the entity, the services covered and any commercial agreement that takes precedence.",
  ]],
  ["Refunds of platform fees", [
    "Fees are shown as [YOUR PRICING VALUES] across the site. The final policy should state which fees can be refunded, on what grounds and how a request is made. Nothing in this draft promises a refund of any fee.",
  ]],
  ["Refunds to your customers", [
    "A business may be able to refund a collected payment to its customer, using the original payment's reference so the refund can be reconciled. Which rails support refunds, partial refunds and refund limits must be confirmed before publication.",
  ]],
  ["Timelines", [
    "Refund timing can depend on the rail, the customer's bank and the payment network. Timelines are [REFUND TIMELINES TO BE CONFIRMED] and should not be inferred from this sample.",
  ]],
  ["Failed and reversed payouts", [
    "When a payout fails or is reversed by the receiving bank, the final policy should explain how and when the amount returns to the business's balance and how the outcome is reported, for example through status events.",
  ]],
  ["Disputes and chargebacks", [
    "Disputed or charged-back payments need their own process. The final policy should describe who is notified, what evidence is needed and how amounts are held or settled while a dispute is open.",
  ]],
  ["Sandbox", [
    "Sandbox workspaces use sample data and illustrative balances. Refunds there are simulated and never move real money.",
  ]],
  ["Updates and contact", [
    "Material updates should be communicated with a confirmed effective date. The date placeholder above must be replaced before publication.",
  ]],
];

export default function Page() {
  return (
    <LegalPage
      title="Refund Policy"
      sub="How refunds may work for platform fees and for the payments you collect. A readable draft for review, not a published policy."
      sections={SECTIONS}
      outro="Contact [CONFIRMED SUPPORT EMAIL]. Business address: [CONFIRMED BUSINESS ADDRESS]. Replace these placeholders and obtain legal approval before publication."
    />
  );
}
