"use client";
import { useState } from "react";
import { Icon } from "../Icon";
import { Btn, Dialog, Notice } from "./DashFlows";
import { CopyAction } from "./UpiTools";

const DUMMY = "sb_example_NOT_A_REAL_KEY";

/*
  "API key settings" (144:3933) with the drawn reveal (144:4025) and regeneration modal (144:4005) wired up. The key is a
  dummy placeholder in every state; regenerating only changes the sample key ID.
*/
export function ApiKeyCard() {
  const [shown, setShown] = useState(false);
  const [ask, setAsk] = useState(false);
  const [ack, setAck] = useState(false);
  const [gen, setGen] = useState(1);
  const close = () => { setAsk(false); setAck(false); };
  return (
    <section id="api-keys" className="db-card st-sec" aria-labelledby="st-key">
      <div className="ov-head"><h2 id="st-key" className="db-h2">{shown ? "Revealed dummy key" : "Sandbox API key"}</h2><Icon n={shown ? "d-eye" : "d-key"} w={18} /></div>
      <p className="db-p">Use a sandbox key for server-side testing. Never put a real key in client code or public logs.</p>
      <div className="db-field">
        <p className="db-label">API key / {shown ? "revealed" : "masked"}</p>
        <div className="st-key">
          <span className="mono">{shown ? DUMMY : "sb_example_••••••••••••"}</span>
          <CopyAction text={DUMMY} className="db-icon upi-copy" label="Copy the dummy key"><Icon n="d-copy" w={18} /></CopyAction>
        </div>
        <p className="db-p12">{shown ? "Placeholder only. Store real credentials securely and restrict access to authorised workspace members." : "Dummy credential · Not a secret or usable API key."}</p>
      </div>
      <div className="db-actions upi-acts">
        <Btn kind="edge" aria-pressed={shown} onClick={() => setShown(!shown)}>{shown ? "Hide key" : "Reveal key"}</Btn>
        <Btn kind="edge" onClick={() => setAsk(true)}>Regenerate key</Btn>
      </div>
      <hr className="db-hr" />
      <p className="upi-cb"><span>Created · 31 Oct 2026</span><span className="mono">key_demo_{String(gen).padStart(2, "0")}</span></p>
      <Notice line icon="d-flask-l" t="Sandbox only">Live credentials are separate and are not available in this sample workspace.</Notice>
      <Dialog open={ask} onClose={close} title="Regenerate the sandbox key?">
        <form className="db-dlg-body" onSubmit={(e) => { e.preventDefault(); setGen(gen + 1); setShown(false); close(); }}>
          <Notice line icon="d-alert" t="The current key will stop working">Update every service that uses this key. Requests using the previous key will fail after regeneration.</Notice>
          <p className="db-p">Save your replacement credential securely and update your server configuration before resuming requests. This specimen cannot rotate any real key.</p>
          <label className="p2-check st-ack"><input type="checkbox" required checked={ack} onChange={(e) => setAck(e.target.checked)} /><span>I understand that the current key will be revoked.</span></label>
          <button type="submit" className="btn btn-lime" disabled={!ack}>Confirm regeneration<Icon n="arrow-up-right-dark" w={18} /></button>
          <Btn kind="edge" onClick={close}>Keep current key</Btn>
        </form>
      </Dialog>
    </section>
  );
}

// "Webhook settings" (144:3960); Save and Test show the drawn feedback notices (144:4039, 144:4033). Nothing is sent.
export function WebhookCard() {
  const [note, setNote] = useState<"" | "saved" | "tested">("");
  const [tried, setTried] = useState(false);
  return (
    <form
      id="webhooks" className="db-card st-sec" aria-labelledby="st-wh" noValidate data-tried={tried || undefined}
      onSubmit={(e) => { e.preventDefault(); if (e.currentTarget.checkValidity()) { setTried(false); setNote("saved"); } else { setTried(true); e.currentTarget.querySelector<HTMLElement>(":invalid")?.focus(); } }}
    >
      <div className="ov-head"><h2 id="st-wh" className="db-h2">Webhook endpoint</h2><Icon n="d-webhook" w={18} /></div>
      <p className="db-p">Receive sample payout, collection and UPI events at an endpoint you control.</p>
      <label className="db-field"><span className="db-label">Sandbox webhook URL *</span>
        <input className="p2-input" type="url" name="url" defaultValue="https://example.invalid/webhooks/yubit" required pattern="https://.+" spellCheck={false} onChange={() => setNote("")} />
        <span className="db-p12 p2-err">ⓘ Enter an https:// URL.</span>
        <span className="db-p12">Reserved example domain · not a working endpoint.</span>
      </label>
      <label className="db-field"><span className="db-label">Subscribed events</span>
        <select className="p2-input" name="events"><option>Payouts · Collections · UPI</option></select>
      </label>
      <label className="db-field"><span className="db-label">Signing secret / masked dummy</span>
        <input className="p2-input" readOnly value="wh_example_••••••••" />
        <span className="db-p12">Validate event signatures in your own integration.</span>
      </label>
      <div className="db-actions upi-acts">
        <button type="submit" className="btn btn-lime">Save endpoint<Icon n="arrow-up-right-dark" w={18} /></button>
        <Btn kind="edge" onClick={() => setNote("tested")}>Test endpoint</Btn>
      </div>
      <p className="db-p12">No external requests are sent by this design. Test feedback below is a simulated static state.</p>
      <div role="status" className="tx-ready">
        {note === "saved" && <Notice line icon="d-check" t="Endpoint saved">Sandbox configuration updated. Changes do not affect Live.</Notice>}
        {note === "tested" && <Notice line icon="d-check" t="Test event accepted / simulated">Sample response: 200 OK · evt_demo_test_01. No request was sent to an external endpoint. Verify signature validation and duplicate handling in your implementation.</Notice>}
      </div>
    </form>
  );
}
