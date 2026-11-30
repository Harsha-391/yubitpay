import type { Metadata } from "next";
import { LegalPage } from "@/components/inner/Legal";
import "./privacy.css";

export const metadata: Metadata = { title: "Privacy Policy — Yubit Pay" };

// Copy word for word from Figma "Legal / Privacy Policy / Desktop 1440" (144:2967), in the .p2 palette. A draft, as Figma says.
const SECTIONS: [string, string[]][] = [
  ["Scope and responsibility", [
    "This draft describes how [CONFIRMED LEGAL ENTITY] might handle information when businesses visit the Yubit Pay website, request access or use the platform. The final policy should identify the legal entity, its role for each processing activity and any separate business agreements.",
    "Payment data processed on behalf of a customer may be governed by additional instructions or contractual terms. This draft does not establish a final controller or processor allocation.",
  ]],
  ["Information we may collect", [
    "Account and contact information may include a name, work email, company, phone number and the contents of a request. Business verification and onboarding may require additional information; the final notice should specify the actual categories collected.",
    "Operational information may include payment references, recipient identifiers, timestamps, status events, device details and service logs. Do not send passwords, API keys or unnecessary sensitive information in contact forms or support requests.",
  ]],
  ["How information may be used", [
    "Information may be used to respond to requests, provide account access, support payment workflows, investigate errors and meet applicable obligations. Each purpose and its legal basis must be confirmed before the final policy is published.",
    "Use only the information needed for the workflow. Product analytics, marketing communications and optional cookies should have their own clearly described purpose and preference controls where required.",
  ]],
  ["Sharing and service providers", [
    "Payment workflows can involve banking partners, payment networks and operational service providers. The final policy should describe actual recipient categories, why information is shared and the contractual or legal safeguards that apply.",
    "Information may also need to be disclosed in response to a lawful request. This draft does not authorize unrestricted sharing or imply that every data category is shared with every partner.",
  ]],
  ["Retention and security", [
    "Retention should reflect the purpose of collection, applicable requirements and documented deletion practices. Specific retention periods have not been confirmed and should not be inferred from this sample.",
    "Access controls, credential management and operational logging should be documented as part of the security program. No certification or absolute security guarantee is asserted here. Businesses should keep API credentials server-side and restrict access to authorized staff.",
  ]],
  ["Your choices and rights", [
    "Depending on applicable law and your relationship with the service, you may have rights relating to access, correction, deletion or withdrawal of optional consent. The final policy should explain how to submit requests and any verification steps.",
    "Some information may need to be retained for legal, security or transaction-record purposes. Applicable exceptions and response processes require legal review; this draft does not promise a specific deadline.",
  ]],
  ["Cookies and international handling", [
    "The final website should disclose the cookies and similar technologies actually used, distinguish essential from optional technologies and provide appropriate controls. This mockup does not assert that a particular analytics or advertising provider is installed.",
    "Any cross-border processing, hosting locations or transfer safeguards should be described only after the actual infrastructure and legal requirements are confirmed.",
  ]],
  ["Updates and contact", [
    "Material updates should be communicated through an appropriate notice and a confirmed effective date. The date placeholder above must be replaced before publication.",
    "For privacy questions use [CONFIRMED PRIVACY EMAIL] and [CONFIRMED BUSINESS ADDRESS]. These are contact placeholders, not approved addresses. Example email: privacy@yubitpay.example.",
  ]],
];
// /privacy (layout and motion: components/inner/Legal.tsx)
export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      sub="How information may be collected, used and protected across Yubit Pay. A readable draft for review, not a published privacy commitment."
      sections={SECTIONS}
      tocNote={<>Sticky TOC pattern<br />Static design · focus shown</>}
      outro="Contact [CONFIRMED LEGAL CONTACT EMAIL]. Example only: legal@yubitpay.example. Business address: [CONFIRMED BUSINESS ADDRESS]. Replace these placeholders and obtain legal approval before publication."
    />
  );
}
