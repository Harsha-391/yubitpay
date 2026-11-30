"use client";
import { useEffect, useState } from "react";
import { Icon } from "../Icon";
import { Pill, iv } from "./Dash";
import { ACCOUNTS_KEY, Notice, type Account } from "./DashFlows";
import { ACCOUNTS, type VA } from "@/lib/dashboard";

const asVA = (a: Account): VA => ({ name: a.name, cust: a.cust, va: a.va, total: "₹0.00", count: "No payments", s: "ok", receipts: [] });

/*
  Virtual Accounts list + detail (144:5985 – 144:6092). A row selects its customer and the detail card follows ("Aster
  Supplies selected"). Accounts made with "Create account" this session are added to the list and selected.
*/
export function AccountList() {
  const [list, setList] = useState(ACCOUNTS);
  const [sel, setSel] = useState(ACCOUNTS[0].cust);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  useEffect(() => {
    try { setList([...ACCOUNTS, ...(JSON.parse(sessionStorage.getItem(ACCOUNTS_KEY) || "[]") as Account[]).map(asVA)]); } catch {}
    const on = (e: Event) => { const a = (e as CustomEvent<Account>).detail; setList((l) => [...l, asVA(a)]); setSel(a.cust); setQ(""); setStatus(""); };
    addEventListener(ACCOUNTS_KEY, on);
    return () => removeEventListener(ACCOUNTS_KEY, on);
  }, []);
  const n = q.trim().toLowerCase();
  const rows = list.filter((a) => (!n || [a.name, a.cust, a.va].some((v) => v.toLowerCase().includes(n))) && (!status || a.s === status));
  const cur = list.find((a) => a.cust === sel) ?? list[0];
  const clear = () => { setQ(""); setStatus(""); };
  return (
    <>
      <form className="db-filters va-filters" style={iv(6)} role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="db-field"><span className="db-label">Search customers or virtual accounts</span>
          <input className="p2-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Customer name, ID or account reference" />
        </label>
        <div className="db-fl">
          <label className="db-field db-fl-date"><span className="db-label">Date range</span><select className="p2-input"><option>31 Oct 2026</option></select></label>
          <label className="db-field"><span className="db-label">Status</span>
            <select className="p2-input" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option><option value="ok">Active</option><option value="wait">Pending</option></select>
          </label>
        </div>
      </form>
      <div className="db-row va-row" style={iv(7)}>
        <div className="va-region">
          {rows.length ? (
            <section className="db-card db-ledger" aria-label="Customer accounts">
              <div className="db-lt"><h2>Customer accounts</h2><p>{list.length} sample VAs</p></div>
              <p className="va-cols"><span>Customer / VA</span><span>Received</span><span>Status</span></p>
              <ul className="va-list">
                {rows.map((a) => (
                  <li key={a.cust}>
                    <button type="button" className="va-acct" aria-pressed={a.cust === cur.cust} onClick={() => setSel(a.cust)}>
                      <span className="va-who"><b>{a.name}</b><span className="mono">{a.cust} · {a.va}</span></span>
                      <span className="va-got"><b>{a.total}</b><span>{a.count}</span></span>
                      <span className="va-st"><Pill s={a.s}>{a.s === "ok" ? "Active" : "Pending"}</Pill></span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="va-count">Showing {rows.length} of {list.length} · Sample workspace</p>
            </section>
          ) : (
            <div className="db-card db-empty va-empty" role="status">
              <Icon n="d-search" w={28} />
              <p className="db-h24">No matching accounts.</p>
              <p className="db-p">No customers match{n ? ` “${q.trim()}”` : " these filters"}. Clear your search or adjust the date and status filters.</p>
              <button type="button" className="btn btn-edge" onClick={clear}>Clear filters<Icon n="arrow-up-right-light" w={18} /></button>
            </div>
          )}
          <Notice t={`${cur.name} selected`}>Received-payment details are shown alongside the list, or below it on smaller screens.</Notice>
        </div>
        <section className="db-card va-detail" aria-live="polite" aria-labelledby="va-name">
          <div className="ov-head"><h2 id="va-name" className="db-h2">{cur.name}</h2><Pill s={cur.s}>{cur.s === "ok" ? "Active" : "Pending"}</Pill></div>
          <p className="mono db-eb">{cur.cust} · {cur.va}</p>
          <div className="db-send">
            <p className="db-send-l">Total received · 31 Oct</p>
            <p className="db-send-v va-total">{cur.total}</p>
            <p className="db-send-l va-matched">{cur.receipts.length ? `${cur.receipts.length} matched sample payment${cur.receipts.length > 1 ? "s" : ""}` : "No payments"}</p>
          </div>
          <div className="va-receipts">
            <h3 className="va-h3">Received payments</h3>
            {cur.receipts.length ? cur.receipts.map((r) => (
              <div key={r.meta} className="va-rc">
                <p className="ov-head"><b>{r.amt}</b><Pill s="ok">Success</Pill></p>
                <p className="mono db-eb">{r.meta}</p>
                <p className="db-p12">Matched to {cur.cust} · 31 Oct 2026</p>
              </div>
            )) : <p className="db-p">No payments</p>}
          </div>
          <p className="db-p">Sample account identifiers only, not usable bank details. Each receipt maps to this customer’s unique virtual account.</p>
        </section>
      </div>
    </>
  );
}
