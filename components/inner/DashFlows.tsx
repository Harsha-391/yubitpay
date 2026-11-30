"use client";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Icon } from "../Icon";
import { Pill } from "./Dash";
import { PAYOUTS, RAILS, payoutCsv } from "@/lib/dashboard";

/*
  The dashboard's static flows, from the specimen sheets "Dashboard / Payouts / Static specimens" (144:5440) and
  "Dashboard / Virtual Accounts / Static specimens" (144:5334). Figma draws each state as a separate card; here they are
  the steps of one dialog. Nothing is sent anywhere: the forms validate in the browser and the outcome is shown in the page.
*/
const inr = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const BEFORE = 2505000; // "Available before" in the review specimen (the ₹24,80,000 balance + this ₹25,000 payout)
// [name, account ending] in ledger order; a repeat recipient keeps its first account (Aster Supplies → 1042, as drawn)
const RECIPIENTS = [...PAYOUTS.reduce((m, p) => (m.has(p.name) ? m : m.set(p.name, p.ref.replace(/\D/g, ""))), new Map<string, string>())];

export function Btn({ kind = "lime", wide, children, ...p }: { kind?: "lime" | "edge"; wide?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={`btn btn-${kind}${wide ? " db-wide" : ""}`} {...p}>
      {children}<Icon n={kind === "lime" ? "arrow-up-right-dark" : "arrow-up-right-light"} w={18} />
    </button>
  );
}

// "Notice": the specimens' version is borderless with 14px copy; `line` is the later frames' bordered one with 12px copy
export function Notice({ t, icon = "d-info", line, children }: { t: string; icon?: string; line?: boolean; children: React.ReactNode }) {
  return <div className={line ? "db-notice is-line" : "db-notice"}><Icon n={icon} w={18} /><div><p className="db-notice-t">{t}</p><p className={line ? "db-p12" : "db-p"}>{children}</p></div></div>;
}

// Native <dialog>: focus stays inside, Escape closes, the page behind is inert. A click on the backdrop closes it too.
// No `title`: the body carries the heading (the confirmation card), named by `labelId`.
export function Dialog({ open, onClose, title, labelId, steps, sub, children }: { open: boolean; onClose: () => void; title?: string; labelId?: string; steps?: string; sub?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (open && !d?.open) d?.showModal();
    if (!open && d?.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="db-dlg" aria-labelledby={title ? id : labelId} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="db-dlg-in">
        <div className="db-dlg-head">
          <div className="db-dlg-title">{title && <h2 id={id}>{title}</h2>}<button type="button" className="db-icon db-x" aria-label="Close" onClick={onClose}><Icon n="d-close" w={18} /></button></div>
          {steps && <p className="mono db-eb db-steps">{steps}</p>}
          {sub && <p className="db-p">{sub}</p>}
        </div>
        {children}
      </div>
    </dialog>
  );
}

// "Success toast" (144:5536)
function Toast({ t, children, meta, onClose }: { t: string; children: React.ReactNode; meta: string; onClose: () => void }) {
  return (
    <div className="db-toast" role="status">
      <div className="db-toast-h"><Icon n="d-check" w={18} /><p>{t}</p><button type="button" className="db-icon" aria-label="Dismiss" onClick={onClose}><Icon n="d-close" w={18} /></button></div>
      <p className="db-p">{children}</p>
      <p className="mono db-toast-m">{meta}</p>
    </div>
  );
}

// Marks a field invalid with its own message, so the browser's :invalid and the [data-tried] outline pick it up.
const check = (el: HTMLInputElement, msg: string) => el.setCustomValidity(msg);

type Draft = { type: "bank" | "upi"; name: string; vpa: string; rail: string; amount: string; ref: string };
const START: Draft = { type: "bank", name: "Aster Supplies", vpa: "aster-supplies@example", rail: "IMPS", amount: "25,000.00", ref: "vendor_1042" };

// "New payout" → "Review payout" → "Sandbox payout successful"
export function NewPayout({ kind = "lime", label = "New payout" }: { kind?: "lime" | "edge"; label?: string }) {
  const [step, setStep] = useState<"" | "form" | "review">("");
  const [d, setD] = useState<Draft>(START);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<{ text: string; meta: string } | null>(null);
  const n = useRef(1048); // next sample payout ID after pay_1047
  const amt = Number(d.amount.replace(/,/g, ""));
  const to = d.type === "bank" ? d.name : d.vpa;
  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setD({ ...d, [k]: e.target.value });

  const confirm = () => {
    const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
    setSent({ text: `₹${inr.format(amt)} sent to ${to}. Sample reference ${d.ref}.`, meta: `pay_${n.current++} · ${d.type === "upi" ? "UPI" : d.rail} · ${time} IST` });
    setStep(""); setD(START); setTried(false);
  };

  return (
    <>
      <Btn kind={kind} onClick={() => { setSent(null); setStep("form"); }}>{label}</Btn>
      <Dialog
        open={!!step} onClose={() => setStep("")}
        title={step === "review" ? "Review payout" : "New payout"}
        steps={step === "review" ? "01 COMPLETE  /  02 REVIEW & CONFIRM" : "01 RECIPIENT & AMOUNT  /  02 REVIEW"}
        sub="Sample workspace · Sandbox. No real money moves."
      >
        {step === "form" && (
          <form
            className="db-dlg-body" noValidate data-tried={tried || undefined}
            onSubmit={(e) => { e.preventDefault(); if (e.currentTarget.checkValidity()) setStep("review"); else { setTried(true); e.currentTarget.querySelector<HTMLElement>(":invalid")?.focus(); } }}
          >
            <div className="db-seg" role="group" aria-label="Recipient type">
              <button type="button" aria-pressed={d.type === "bank"} onClick={() => setD({ ...d, type: "bank" })}>Bank account</button>
              <button type="button" aria-pressed={d.type === "upi"} onClick={() => setD({ ...d, type: "upi" })}>UPI ID</button>
            </div>
            {d.type === "bank" ? (
              <>
                <label className="db-field"><span className="db-label">Recipient *</span>
                  <select className="p2-input" value={d.name} onChange={set("name")}>{RECIPIENTS.map(([r]) => <option key={r}>{r}</option>)}</select>
                </label>
                <Notice t={`Sample account ending ${RECIPIENTS.find(([r]) => r === d.name)?.[1]}`}>Verified test recipient · No usable bank details</Notice>
                <label className="db-field"><span className="db-label">Transfer rail *</span>
                  <select className="p2-input" value={d.rail} onChange={set("rail")}>{RAILS.map((r) => <option key={r}>{r}</option>)}</select>
                  <span className="db-p">Other supported rails: NEFT, RTGS, UPI.</span>
                </label>
              </>
            ) : (
              <>
                <label className="db-field"><span className="db-label">Recipient UPI ID *</span>
                  <input className="p2-input" value={d.vpa} onChange={set("vpa")} required pattern="[\w.\-]+@[\w.\-]+" autoComplete="off" spellCheck={false} />
                  <span className="db-p">Illustrative, non-routable UPI ID.</span>
                </label>
                <label className="db-field"><span className="db-label">Transfer rail</span>
                  <select className="p2-input" disabled><option>UPI</option></select>
                </label>
              </>
            )}
            <label className="db-field"><span className="db-label">Amount (INR) *</span>
              <input
                className="p2-input" inputMode="decimal" value={d.amount} required autoFocus
                onChange={(e) => { const v = Number(e.target.value.replace(/,/g, "")); check(e.target, v > 0 && v <= BEFORE && /^[\d,]+(\.\d{1,2})?$/.test(e.target.value) ? "" : "bad"); set("amount")(e); }}
              />
              <span className="db-p p2-err">ⓘ Enter an amount up to ₹{inr.format(BEFORE)}.</span>
            </label>
            <label className="db-field"><span className="db-label">Business reference *</span>
              <input className="p2-input" value={d.ref} onChange={set("ref")} required autoComplete="off" spellCheck={false} />
              <span className="db-p">Unique reference for this payment.</span>
            </label>
            <button type="submit" className="btn btn-lime db-wide">Review payout<Icon n="arrow-up-right-dark" w={18} /></button>
            <Btn kind="edge" wide onClick={() => setStep("")}>Cancel</Btn>
          </form>
        )}
        {step === "review" && (
          <div className="db-dlg-body">
            <div className="db-send">
              <p className="db-send-l">You’re sending</p>
              <p className="db-send-v">₹{inr.format(amt)}</p>
              <p className="db-send-to">to {to}</p>
            </div>
            <dl className="db-dl">
              <div><dt>Recipient</dt><dd>{d.type === "bank" ? `Account ending ${RECIPIENTS.find(([r]) => r === d.name)?.[1]}` : d.vpa}</dd></div>
              <div><dt>Transfer rail</dt><dd>{d.type === "upi" ? "UPI" : d.rail}</dd></div>
              <div><dt>Reference</dt><dd>{d.ref}</dd></div>
              <div><dt>Environment</dt><dd>Sandbox</dd></div>
              <div><dt>Available before</dt><dd>₹{inr.format(BEFORE)}</dd></div>
              <div><dt>After sample debit</dt><dd>₹{inr.format(BEFORE - amt)}</dd></div>
            </dl>
            <Notice t="Check before confirming">The main dashboard shows the resulting ₹{inr.format(BEFORE - amt).replace(/\.00$/, "")} balance after this payout. Fees are not simulated.</Notice>
            <Btn wide onClick={confirm}>Confirm sandbox payout</Btn>
            <Btn kind="edge" wide onClick={() => setStep("form")}>Back to edit</Btn>
          </div>
        )}
      </Dialog>
      {sent && <Toast t="Sandbox payout successful" meta={sent.meta} onClose={() => setSent(null)}>{sent.text}</Toast>}
    </>
  );
}

export type Account = { name: string; cust: string; va: string; ref: string };
export const ACCOUNTS_KEY = "db-new-va"; // accounts created this session (sessionStorage), picked up by the list

// "Create virtual account" → "A new account for …" (144:5342, 144:5378); the duplicate-ID message is 144:5398
export function NewAccount({ label = "Create virtual account", kind = "edge", taken = ["cust_1042", "cust_1043", "cust_1044"] }: { label?: string; kind?: "lime" | "edge"; taken?: string[] }) {
  const [open, setOpen] = useState(false);
  const [made, setMade] = useState<Account | null>(null);
  const [tried, setTried] = useState(false);
  const [dup, setDup] = useState("");
  const router = useRouter();
  const path = usePathname();
  const close = () => { setOpen(false); setMade(null); setTried(false); setDup(""); };

  const create = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const id = f.querySelector<HTMLInputElement>("[name=cust]")!;
    const v = (k: string) => (f.elements.namedItem(k) as HTMLInputElement).value.trim();
    let mine: Account[] = [];
    try { mine = JSON.parse(sessionStorage.getItem(ACCOUNTS_KEY) || "[]"); } catch {}
    const used = [...taken, ...mine.map((a) => a.cust)].includes(v("cust"));
    check(id, used ? "used" : "");
    setDup(used ? `va_${v("cust").replace(/^cust_/, "")}` : "");
    if (!f.checkValidity()) { setTried(true); f.querySelector<HTMLElement>(":invalid")?.focus(); return; }
    const acct = { name: v("name"), cust: v("cust"), va: `va_${v("cust").replace(/^cust_/, "")}`, ref: v("ref") };
    try { sessionStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...mine, acct])); } catch {}
    dispatchEvent(new CustomEvent(ACCOUNTS_KEY, { detail: acct }));
    setMade(acct);
  };

  return (
    <>
      <Btn kind={kind} onClick={() => setOpen(true)}>{label}</Btn>
      <Dialog open={open} onClose={close} title={made ? undefined : "Create virtual account"} labelId="db-made-h" sub={made ? undefined : "Sample workspace · Sandbox. Assign one unique reference per customer."}>
        {made ? (
          <div className="db-dlg-body db-made">
            <Icon n="d-check-l" w={32} />
            <p className="db-made-h" id="db-made-h">A new account for {made.name}.</p>
            <p className="db-p">Created in Sandbox. Future sample receipts can be matched to this customer.</p>
            <div className="db-ids mono">
              <p>Customer: {made.cust}</p>
              <p>{`Account:  ${made.va}`}</p>
              <p>Ref: {made.ref || "—"}</p>
              <Pill s="ok">Active</Pill>
            </div>
            <Notice t="Sample identifiers only">Not usable bank details.</Notice>
            <Btn wide onClick={() => { close(); if (path !== "/dashboard/virtual-accounts") router.push("/dashboard/virtual-accounts"); }}>View account</Btn>
          </div>
        ) : (
          <form className="db-dlg-body" noValidate data-tried={tried || undefined} onSubmit={create}>
            <label className="db-field"><span className="db-label">Customer ID *</span>
              <input className="p2-input" name="cust" defaultValue="cust_1045" required autoFocus autoComplete="off" spellCheck={false} onChange={(e) => check(e.target, "")} />
              {dup && tried ? <span className="db-p" role="alert">ⓧ This customer already has {dup}. Use a unique ID or open the existing account.</span> : <span className="db-p">Unique in this workspace. Cannot be reused.</span>}
            </label>
            <label className="db-field"><span className="db-label">Customer name *</span>
              <input className="p2-input" name="name" defaultValue="Kavya Services" required autoComplete="off" />
            </label>
            <label className="db-field"><span className="db-label">Business reference</span>
              <input className="p2-input" name="ref" defaultValue="onboarding_1045" autoComplete="off" spellCheck={false} />
            </label>
            <label className="db-field"><span className="db-label">Collection methods</span>
              <select className="p2-input" name="methods"><option>UPI · NEFT · IMPS · RTGS</option></select>
            </label>
            <Notice t="Test account creation">No real bank details will be issued by this static specimen.</Notice>
            <button type="submit" className="btn btn-lime db-wide">Create sandbox account<Icon n="arrow-up-right-dark" w={18} /></button>
            <Btn kind="edge" wide onClick={close}>Cancel</Btn>
          </form>
        )}
      </Dialog>
    </>
  );
}

// Saves a CSV built in the browser (nothing is fetched or sent)
export function download(name: string, text: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// "Export payouts": the six sample rows
export function ExportPayouts() {
  return <Btn kind="edge" onClick={() => download("payouts_2026-10-31_sample.csv", payoutCsv(PAYOUTS))}>Export payouts</Btn>;
}
