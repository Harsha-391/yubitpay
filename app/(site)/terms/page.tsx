import type { Metadata } from "next";
import { LegalPage } from "@/components/inner/Legal";
import "../privacy/privacy.css";

export const metadata: Metadata = { title: "Terms of Service — Yubit Pay" };

/*
  /terms. Figma has only an empty "Building Terms" placeholder (293:7437), so this is the Privacy draft's layout with draft
  placeholder text written to match it: bracketed items must be confirmed and the whole text needs legal review.
*/
const SECTIONS: [string, string[]][] = [
  ["Agreement and scope", [
    "These draft terms describe how [CONFIRMED LEGAL ENTITY] might offer the Yubit Pay website, sandbox and platform to businesses. The final terms should name the contracting entity, the services covered and any separate commercial agreements that take precedence.",
  ]],
  ["Accounts and access", [
    "Businesses may need to register, verify their details and keep account credentials confidential. The final terms should state who may hold an account, how access is granted to team members and how compromised credentials are reported.",
  ]],
  ["Sandbox and live use", [
    "Sandbox workspaces use sample data and illustrative balances; no real money moves. Live access may require onboarding, business review and separate credentials. The conditions for live access have not been confirmed and should not be inferred from this draft.",
  ]],
  ["Payments, fees and settlement", [
    "Pricing is shown as [YOUR PRICING VALUES] across the site. The final terms should reference the confirmed fee schedule, settlement timelines, refunds and chargebacks, and the role of banking and network partners.",
  ]],
  ["Acceptable use", [
    "The platform should not be used for unlawful, fraudulent or prohibited activity. The final terms should list restricted businesses and the steps that may be taken if a workflow appears to breach them.",
  ]],
  ["Availability and changes", [
    "Services may change, and maintenance may affect availability. This draft does not promise a service level; any availability commitment should come from a confirmed agreement.",
  ]],
  ["Liability", [
    "Limits of liability, indemnities and warranties require legal drafting. Nothing in this sample creates or limits any obligation.",
  ]],
  ["Suspension and termination", [
    "The final terms should explain when an account may be suspended or closed, how a business can end the relationship and what happens to data and pending payments afterwards.",
  ]],
  ["Updates and contact", [
    "Material updates should be communicated with a confirmed effective date. The date placeholder above must be replaced before publication.",
  ]],
];

export default function Page() {
  return (
    <LegalPage
      title="Terms of Service"
      sub="The conditions that may apply when a business uses Yubit Pay. A readable draft for review, not published terms."
      sections={SECTIONS}
      outro="Contact [CONFIRMED LEGAL CONTACT EMAIL]. Business address: [CONFIRMED BUSINESS ADDRESS]. Replace these placeholders and obtain legal approval before publication."
    />
  );
}
