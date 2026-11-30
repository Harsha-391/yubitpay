"use client";
import { useState } from "react";
import { Ledger, iv } from "./Dash";
import { Icon } from "../Icon";
import { download } from "./DashFlows";
import { PAYOUTS, PAYOUT_LABEL, RAILS, filterPayouts, rupees, payoutCsv, type Status } from "@/lib/dashboard";

/*
  "Payout controls" (144:6549) + "Payout ledger" (144:6577). The filters work on the six sample rows; the date range has
  the one day the sample covers. No match shows the Virtual Accounts specimen's empty state (144:5334), worded for payouts.
*/
export function PayoutHistory() {
  const [q, setQ] = useState("");
  const [mode, setMode] = useState("");
  const [status, setStatus] = useState("");
  const needle = q.trim();
  const rows = filterPayouts(q, mode, status);
  const all = rows.length === PAYOUTS.length;
  const clear = () => { setQ(""); setMode(""); setStatus(""); };
  return (
    <>
      <form className="db-card db-filters" style={iv(5)} role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="db-field"><span className="db-label">Search payouts</span>
          <input className="p2-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Recipient, payout ID or reference" />
        </label>
        <div className="db-fl">
          <label className="db-field db-fl-date"><span className="db-label">Date range</span>
            <select className="p2-input"><option>31 Oct 2026</option></select>
          </label>
          <label className="db-field"><span className="db-label">Mode</span>
            <select className="p2-input" value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="">All modes</option>{RAILS.map((m) => <option key={m}>{m}</option>)}
            </select>
          </label>
          <label className="db-field"><span className="db-label">Status</span>
            <select className="p2-input" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All statuses</option>{(["ok", "wait", "fail"] as Status[]).map((s) => <option key={s} value={s}>{PAYOUT_LABEL[s]}</option>)}
            </select>
          </label>
        </div>
      </form>
      <Ledger
        i={6} title="Payout history" rows={rows}
        foot={all ? "6 recent of 1,245 payouts" : `${rows.length} of 6 recent payouts`}
        empty={<NoMatch q={needle} onClear={clear} />}
      />
    </>
  );
}

// "Empty filtered results" (144:5407), worded for payouts
function NoMatch({ q, onClear }: { q: string; onClear: () => void }) {
  return (
    <div className="db-empty" role="status">
      <Icon n="d-search" w={28} />
      <p className="db-h24">No matching payouts.</p>
      <p className="db-p">No payouts match{q ? ` “${q}”` : " these filters"}. Clear your search or adjust the rail and status filters.</p>
      <button type="button" className="btn btn-edge" onClick={onClear}>Clear filters<Icon n="arrow-up-right-light" w={18} /></button>
    </div>
  );
}

const WORDS = ["no", "one", "two", "three", "four", "five", "six"];
const inr = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const payouts = (n: number) => `${n} payout${n === 1 ? "" : "s"}`;

/*
  Transactions and Reports (144:4606 – 144:4777): filters, the ledger, the report card and the totals all follow the same
  filtered rows. "Generate sample CSV" shows Figma's "export ready" state (144:4748) and the download builds that CSV.
*/
export function Transactions() {
  const [q, setQ] = useState("");
  const [rail, setRail] = useState("");
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);
  const rows = filterPayouts(q, rail, status);
  const all = rows.length === PAYOUTS.length;
  const reset = () => { setQ(""); setRail(""); setStatus(""); };
  const total = (s?: Status) => inr.format(rows.filter((r) => !s || r.s === s).reduce((a, r) => a + rupees(r), 0));
  const count = (s: Status) => rows.filter((r) => r.s === s).length;
  const file = "transactions_2026-10-31_sample.csv";
  return (
    <>
      <form className="db-card db-filters" style={iv(5)} role="search" aria-labelledby="tx-find" onSubmit={(e) => e.preventDefault()} onChange={() => setReady(false)}>
        <div className="ov-head"><h2 id="tx-find" className="db-h2">Find a transaction</h2><button type="button" className="db-link" onClick={() => { reset(); setReady(false); }}>Reset filters<Icon n="d-reset" w={16} /></button></div>
        <label className="db-field"><span className="db-label">Search</span>
          <input className="p2-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search payment ID, recipient or reference…" />
        </label>
        <div className="db-fl tx-fl">
          <label className="db-field"><span className="db-label">Date range</span><select className="p2-input"><option>31 Oct 2026</option></select></label>
          <label className="db-field"><span className="db-label">Type / Rail</span>
            <select className="p2-input" value={rail} onChange={(e) => setRail(e.target.value)}><option value="">All types · All modes</option>{RAILS.map((m) => <option key={m} value={m}>Payouts · {m}</option>)}</select>
          </label>
          <label className="db-field"><span className="db-label">Status</span>
            <select className="p2-input" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{(["ok", "wait", "fail"] as Status[]).map((s) => <option key={s} value={s}>{PAYOUT_LABEL[s]}</option>)}</select>
          </label>
        </div>
      </form>
      <Ledger i={6} idLabel="Payment ID" title="All transactions" rows={rows} foot={all ? "1–6 of 1,248 · Sample" : `${rows.length} of 6 shown · Sample`} empty={<NoMatch q={q.trim()} onClear={reset} />} />
      <div className="db-row">
        <section id="report" className="db-card" aria-labelledby="tx-report">
          <h2 id="tx-report" className="db-h2">Prepare a reconciliation report</h2>
          <p className="db-p">Export a snapshot of the current filters. Pending records can change after the report is prepared.</p>
          <label className="db-field"><span className="db-label">Report scope</span>
            <input className="p2-input" readOnly value={`${all ? "All transactions" : "Filtered transactions"} · 31 Oct 2026`} />
          </label>
          <div className="db-fl">
            <label className="db-field"><span className="db-label">Format</span><select className="p2-input"><option>CSV</option></select></label>
            <label className="db-field"><span className="db-label">Timezone</span><select className="p2-input"><option>IST</option></select></label>
          </div>
          <p className="db-p12">Included: payment ID, type, recipient, business reference, created time, rail, INR amount and status. 1,248 sample records.</p>
          <button type="button" className="btn btn-lime" onClick={() => setReady(true)}>Generate sample CSV<Icon n="arrow-up-right-dark" w={18} /></button>
          <div role="status" className="tx-ready">
            {ready && (
              <>
                <div className="db-notice is-line"><Icon n="d-file" w={18} /><div><p className="db-notice-t">Your sample report is ready</p><p className="db-p12">{file} · {rows.length} sample record{rows.length === 1 ? "" : "s"} from the rows shown.</p></div></div>
                <button type="button" className="btn btn-edge" onClick={() => download(file, payoutCsv(rows))}>Download sample report<Icon n="arrow-up-right-light" w={18} /></button>
              </>
            )}
          </div>
        </section>
        <section className="db-card" aria-labelledby="tx-totals">
          <h2 id="tx-totals" className="db-h2">Totals for the {WORDS[rows.length]} shown payout{rows.length === 1 ? "" : "s"}</h2>
          <p className="db-p">These amounts cover only the visible rows, not all 1,248 workspace transactions.</p>
          <p className="tx-sum"><span>Requested value</span><b>₹{total()}</b></p>
          <p className="tx-sum"><span>Successful · {payouts(count("ok"))}</span><b>₹{total("ok")}</b></p>
          <p className="tx-sum"><span>Pending · {payouts(count("wait"))}</span><b>₹{total("wait")}</b></p>
          <p className="tx-sum"><span>Failed · {payouts(count("fail"))}</span><b>₹{total("fail")}</b></p>
          <hr className="db-hr" />
          <div className="db-notice is-line"><Icon n="d-scan" w={18} /><div><p className="db-notice-t">Review before retrying</p><p className="db-p12">Check the latest status of pending requests. A failed payout should be reviewed before submitting a new reference.</p></div></div>
          <p className="db-p12">Available balance: ₹24,80,000 in illustrative sandbox funds. The ₹25,000 Aster Supplies payout is the same sample used throughout the dashboard.</p>
        </section>
      </div>
    </>
  );
}
