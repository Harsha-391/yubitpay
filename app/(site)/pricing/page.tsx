import type { Metadata } from "next";
import { Accordion } from "@/components/Accordion";
import { CtaBand } from "@/components/Sections";
import { Rings } from "@/components/inner/Payouts";
import { Btn, InnerHero, Intro, START } from "@/components/inner/Parts";
import { PageMotion } from "@/components/inner/PageMotion";
import { Reveal } from "@/lib/motion/Reveal";
import { ROUTES } from "@/lib/ia";
import { BAND_SUB, PRICING_NOTE, type Table } from "@/lib/products";
import { PricingTabs, type PricingPanel } from "./PricingTabs";
import "./pricing.css";

export const metadata: Metadata = { title: "Pricing — Yubit Pay" };

// Copy word for word from Figma "Pricing / Pricing / Desktop1440" (144:9868). Every rate is the Figma placeholder.
const V = "[YOUR PRICING VALUES]";
const SLABS: Table = { head: ["Amount / schedule", "IMPS", "UPI"], rows: [["Up to ₹1,000", V, V], ["₹1,001–₹25,000", V, V], ["₹25,001–₹2,00,000", V, V], ["Above ₹2,00,000 • eligible rails", V, V]] };
const SCHEDULES: Table = { head: ["Transfer rail", "Schedule", "Rate"], rows: [["NEFT", "In banking hours", V], ["NEFT", "Outside banking hours", V], ["RTGS", "In banking hours", V], ["RTGS", "Outside banking hours", V]] };
const COLLECTIONS: Table = { head: ["Operation", "Rate"], rows: [["Create virtual account", V], ["Collections to virtual account", V], ["Verify bank details", V]] };
const UPI: Table = { head: ["Operation", "Rate"], rows: [["Create UPI ID", V], ["Collections to UPI ID", V], ["UPI verification", V]] };
const OPS_SUB = "Operation-based pricing. Your commercial terms are confirmed before live access.";
const FAQ = [
  { q: "How is pricing confirmed?", a: "Rates are placeholders until your commercial terms are confirmed. Contact our team to discuss your stacks, expected volume and applicable GST." },
  { q: "Is GST included?" },
  { q: "Can we discuss volume-based pricing?" },
  { q: "What happens during onboarding?" },
];


// One tab list and one panel (PricingTabs): switching a tab swaps only the text below it.
const PANELS: PricingPanel[] = [
  { id: "payouts", tab: "Payouts", name: "Payouts", sub: "Illustrative slab structure. Confirm eligible amount limits and banking-hour schedules during onboarding. Pricing fields are not availability guarantees.", note: PRICING_NOTE, table: SLABS, extra: { h: "NEFT & RTGS schedules", table: SCHEDULES } },
  { id: "collections", tab: "Collections", name: "Collections", sub: OPS_SUB, note: PRICING_NOTE, table: COLLECTIONS },
  { id: "upi", tab: "UPI", name: "UPI", sub: OPS_SUB, note: PRICING_NOTE, table: UPI },
];

/*
  /pricing. Hero: the title lines arrive from opposite edges · the Payouts state covers the hero (desktop), its table rows rise
  in order while their rules draw · the band grows out of the white · Collections: letters rise, tabs drop, the table slides in
  whole from the right · UPI: heading and sub-line from opposite sides, tabs pop, rows rise in order · the conversation section's
  heading lines rise and its buttons pop · FAQ letters rise and its items arrive from the right.
*/
export default function Page() {
  return (
    <main className="inner">
      <InnerHero
        load="sides" eyebrow="CLEAR COMMERCIAL FOUNDATIONS" lines={["Pick your stack.", "Plan your next step."]}
        sub="Explore the pricing structure for payouts, collections and UPI. Talk to our team to confirm rates for your business and volume."
        actions={<><Btn href={START}>Get Started</Btn><Btn href={ROUTES.contact} kind="edge">Contact sales</Btn></>}
      />

      <section id="pricing-payouts" className="isec uc pr" data-tone="light" aria-label="The details, without the guesswork.">
        <Intro
          eyebrow="ALL THREE PRICING STATES" h="The details, without the guesswork." how="lines"
          sub="Pick a product to see its pricing structure. Amount slabs and schedules are illustrative; rates remain unconfirmed."
        />
        <div className="pr-notice" data-r="up">
          <p className="pr-notice-t">Pricing values awaiting confirmation</p>
          <p className="step-d14">Every rate is intentionally shown as [YOUR PRICING VALUES]. No published price or numeric rate is implied.</p>
        </div>
        <div className="pr-tabbed" data-r="up">
          <PricingTabs panels={PANELS} />
        </div>
      </section>

      <div className="pr-wrap">
        <CtaBand className="tri-band" h="More volume? Let’s plan together." sub={BAND_SUB} label="Get Started" href={START}><Rings k="band" /></CtaBand>
      </div>

      <section className="isec uc ifaq" data-tone="light" aria-label="Frequently asked questions">
        <Intro eyebrow="A LITTLE MORE CLARITY" h="Good questions. Clear answers." how="chars" />
        <Accordion items={FAQ} />
      </section>

      <CtaBand label="Get Started" href={START} className="tri-close"><Rings k="close" /></CtaBand>
      <Reveal />
      <PageMotion />
    </main>
  );
}
