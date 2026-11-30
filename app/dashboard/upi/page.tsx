import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { DashHead, Pill, Stamp, iv } from "@/components/inner/Dash";
import { Notice } from "@/components/inner/DashFlows";
import { Btn } from "@/components/inner/Parts";
import { StaticForm } from "@/components/inner/StaticForm";
import { CopyAction, CopyNotice, UpiList } from "@/components/inner/UpiTools";

export const metadata: Metadata = { title: "UPI — Yubit Pay dashboard" };

const PAYLOAD = `{
  "event_id": "evt_demo_208",
  "collection_id": "col_208",
  "reference": "invoice_208",
  "amount_paise": 10000000,
  "currency": "INR",
  "status": "success"
}`;

// /dashboard/upi, copy word for word from Figma "Dashboard / UPI / Desktop 1440" (144:5133)
export default function Page() {
  return (
    <>
      <DashHead title="UPI IDs and QR codes" sub="Manage merchant identities, preview QR codes and trace sample collection callbacks." action={<Btn href="#create-id">Create ID / QR</Btn>} />
      <UpiList />
      <div className="db-row">
        <StaticForm
          className="db-card upi-form" label="Create ID / QR" keep
          done={<Notice t="Details checked">Nothing was created: no real UPI ID or payment QR exists for this sample.</Notice>}
          after={<p className="db-p12">Sandbox preview only. This static form creates no real UPI ID or payment QR.</p>}
        >
          <p className="mono db-eb" id="create-id" style={iv(5)}>STATIC FORM / CREATE ID &amp; QR</p>
          <h2 className="db-h2">Create a merchant identity</h2>
          <p className="db-p">Use a unique merchant reference to reconcile collections and match callback events.</p>
          <label className="db-field"><span className="db-label">Merchant reference *</span>
            <input className="p2-input" name="ref" defaultValue="store_1045" required autoComplete="off" spellCheck={false} />
            <span className="db-p12">Unique within this sample workspace.</span>
          </label>
          <label className="db-field"><span className="db-label">Display name *</span>
            <input className="p2-input" name="name" defaultValue="Kavya Store" required autoComplete="off" />
          </label>
          <label className="db-field"><span className="db-label">QR type</span>
            <select className="p2-input" name="type"><option>Dynamic · fixed amount and reference</option></select>
          </label>
          <label className="db-field"><span className="db-label">Amount (INR) *</span>
            <input className="p2-input" name="amount" defaultValue="1,000.00" required inputMode="decimal" pattern="[\d,]+(\.\d{1,2})?" autoComplete="off" />
          </label>
        </StaticForm>
        <section className="db-card" style={iv(6)} aria-labelledby="upi-cb">
          <div className="ov-head"><h2 id="upi-cb" className="db-h2">Latest callback</h2><Pill s="ok">Received</Pill></div>
          <p className="db-p">Aster Store · store_1042 · 31 Oct 2026, 14:35 IST. Sample UPI collection matched to col_208.</p>
          <hr className="db-hr" />
          <label className="db-field"><span className="db-label">Callback destination / example only</span>
            <input className="p2-input" readOnly value="https://example.invalid/upi/callback" spellCheck={false} />
          </label>
          <div className="upi-code mono">
            <p className="lime">upi.payment_received</p>
            <pre>{PAYLOAD}</pre>
          </div>
          <p className="db-p12">Simulated delivery · 200 OK. Validate the event and check its ID for duplicates before updating an invoice. No external request was sent.</p>
          <CopyAction text={PAYLOAD} className="db-link">Copy sample payload<Icon n="d-copy-s" w={16} /></CopyAction>
        </section>
      </div>
      <CopyNotice />
      <Stamp />
    </>
  );
}
