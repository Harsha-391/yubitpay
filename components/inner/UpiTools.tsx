"use client";
import { useEffect, useState } from "react";
import { Icon } from "../Icon";
import { Pill } from "./Dash";
import { UPI_IDS } from "@/lib/dashboard";
import qr from "@/assets/img/qr-sample.svg";

// Copies `text`; a UPI ID copy also raises Figma's "Sample UPI ID copied" notice (144:5327) through <CopyNotice />.
async function copy(text: string, vpa?: boolean) {
  let ok = true;
  try { await navigator.clipboard.writeText(text); } catch { ok = false; }
  if (vpa) dispatchEvent(new CustomEvent("db-copied", { detail: ok ? text : "" }));
  return ok;
}

export function CopyAction({ text, vpa, className, label, children }: { text: string; vpa?: boolean; className: string; label?: string; children: React.ReactNode }) {
  const [state, setState] = useState<"" | "ok" | "fail">("");
  return (
    <button type="button" className={className} aria-label={label} data-state={state} onClick={async () => { setState((await copy(text, vpa)) ? "ok" : "fail"); setTimeout(() => setState(""), 1600); }}>
      {children}
      <span className="sr-only" role="status">{state === "ok" ? "Copied" : state === "fail" ? "Couldn’t copy" : ""}</span>
    </button>
  );
}

// "Search UPI IDs" + "UPI identity list" (144:5206) + "Merchant QR preview" (144:5264)
export function UpiList() {
  const [q, setQ] = useState("");
  const n = q.trim().toLowerCase();
  const rows = UPI_IDS.filter((r) => !n || [r.name, r.vpa, r.ref].some((v) => v.toLowerCase().includes(n)));
  return (
    <>
      <label className="db-field" style={{ "--i": 2 } as React.CSSProperties}><span className="db-label">Search UPI IDs</span>
        <input className="p2-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search merchant, reference or sample UPI ID…" />
      </label>
      <div className="db-row">
        <section className="db-card db-ledger upi-list" style={{ "--i": 3 } as React.CSSProperties} aria-label="Merchant UPI IDs">
          <div className="db-lt"><h2>Merchant UPI IDs</h2><p>3 sample IDs</p></div>
          <p className="upi-cols"><span>Merchant / UPI ID</span><span>Verification</span><span>Copy</span></p>
          {rows.map((r) => (
            <div key={r.ref} className="upi-id">
              <div className="upi-who"><b>{r.name}</b><span className="mono upi-vpa">{r.vpa}</span><span className="mono c-ref">{r.ref}</span></div>
              <Pill s={r.s}>{r.label}</Pill>
              <CopyAction text={r.vpa} vpa className="db-icon upi-copy" label={`Copy ${r.vpa}`}><Icon n="d-copy" w={18} /></CopyAction>
              <p className="upi-cb"><span>{r.cb}</span><span>Sample</span></p>
            </div>
          ))}
          {!rows.length && <p className="upi-none db-p" role="status">No sample UPI IDs match “{q.trim()}”.</p>}
          <p className="upi-foot db-p12">Sample handles only. Verification and callback states are illustrative; these IDs cannot receive payments.</p>
        </section>
        <section className="db-card" style={{ "--i": 4 } as React.CSSProperties} aria-labelledby="upi-qr">
          <div className="ov-head"><h2 id="upi-qr" className="db-h2">Aster Store QR</h2><Pill s="ok">Verified</Pill></div>
          <div className="upi-qr">
            <p className="mono db-eb">SANDBOX / SAMPLE QR</p>
            <img src={qr.src} width={232} height={232} alt="Illustrative QR artwork for aster@sample-upi, not scannable" />
            <p className="upi-qr-id">aster@sample-upi</p>
            <p className="db-p12">Illustrative artwork · not scannable. No payment instruction is encoded.</p>
          </div>
          <div className="db-actions upi-acts">
            <CopyAction text="aster@sample-upi" vpa className="btn btn-edge">Copy sample ID<Icon n="arrow-up-right-light" w={18} /></CopyAction>
            <a className="btn btn-edge" href={qr.src} download="aster-sample-qr.svg">Download QR<Icon n="arrow-up-right-light" w={18} /></a>
          </div>
        </section>
      </div>
    </>
  );
}

// Figma draws the copy confirmation as a static notice; here it appears when a UPI ID is copied, then fades.
export function CopyNotice() {
  const [vpa, setVpa] = useState("");
  useEffect(() => {
    let t = 0;
    const on = (e: Event) => { const v = (e as CustomEvent<string>).detail; if (!v) return; setVpa(v); clearTimeout(t); t = window.setTimeout(() => setVpa(""), 4000); };
    addEventListener("db-copied", on);
    return () => { removeEventListener("db-copied", on); clearTimeout(t); };
  }, []);
  return (
    <div className="upi-copied" role="status">
      {vpa && (
        <div className="db-notice is-line">
          <Icon n="d-check" w={18} />
          <div><p className="db-notice-t">Sample UPI ID copied</p><p className="db-p12">{vpa} · Example only. Not a usable payment address.</p></div>
        </div>
      )}
    </div>
  );
}
