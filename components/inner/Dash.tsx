import Link from "next/link";
import { Icon } from "../Icon";
import { PAYOUT_LABEL, type Payout, type Status } from "@/lib/dashboard";

// Building blocks shared by the dashboard frames (Figma 144:3360 – 144:7117). Styles: app/dashboard/dashboard.css.
export const iv = (n: number) => ({ "--i": n }) as React.CSSProperties;

const PILL_ICON: Record<Status, string> = { ok: "d-check-s", wait: "d-clock-s", fail: "d-x-s" };
// Figma "Status": success / verified / received on tint, pending on paper with a dark rule, failed in ink
export function Pill({ s, children }: { s: Status; children: React.ReactNode }) {
  return <span className={`db-pill is-${s}`}><Icon n={PILL_ICON[s]} w={13} />{children}</span>;
}

// "Sandbox disclosure" + "Page introduction": the same opening on every dashboard page
export function DashHead({ title, sub, action }: { title: string; sub: string; action?: React.ReactNode }) {
  return (
    <>
      <p className="db-note" style={iv(0)}><Icon n="d-flask" w={14} />Sandbox · Sample data only. No live money.</p>
      <div className="db-intro" style={iv(1)}>
        <div className="db-title">
          <h1 className="db-h1">{title}</h1>
          {action}
        </div>
        <p className="db-sub">{sub}</p>
      </div>
    </>
  );
}

export function Metric({ label, value, note, dark, i }: { label: string; value: string; note: string; dark?: boolean; i: number }) {
  return (
    <div className={dark ? "db-metric is-dark" : "db-metric"} style={iv(i)}>
      <p className="db-m-l">{label}</p>
      <p className="db-m-v">{value}</p>
      <p className="db-m-n">{note}</p>
    </div>
  );
}

export function Stamp() {
  return <p className="mono db-stamp">SAMPLE WORKSPACE · 31 OCT 2026 · ALL TIMES IST</p>;
}

// Prev / next are drawn on every ledger, but the sample has one page: they stay visible and inert.
export function Pager({ children }: { children: React.ReactNode }) {
  return (
    <div className="db-pager">
      <p>{children}</p>
      <div className="db-pages">
        <button type="button" className="db-icon" aria-label="Previous page" aria-disabled="true"><Icon n="d-chev-l" w={18} /></button>
        <button type="button" className="db-icon" aria-label="Next page" aria-disabled="true"><Icon n="d-chev-r" w={18} /></button>
      </div>
    </div>
  );
}

/*
  "Payout ledger" (144:7242). A real table on desktop; tablet drops the ID and time columns and puts the time after the
  reference (293:13276); phones turn each row into Figma's "Payout card" (293:13151) with "View details".
*/
export function Ledger({ title, rows, foot, i = 0, empty, idLabel = "Payout ID" }: { title: string; rows: Payout[]; foot: string; i?: number; empty?: React.ReactNode; idLabel?: string }) {
  return (
    <section className="db-card db-ledger" style={iv(i)} aria-label={title}>
      <div className="db-lt"><h2>{title}</h2><p>31 Oct 2026</p></div>
      {rows.length ? (
        <table className="db-table">
          <thead>
            <tr><th>Recipient / Reference</th><th className="c-id">{idLabel}</th><th className="c-amt">Amount</th><th className="c-rail">Rail</th><th className="c-st">Status</th><th className="c-t">Time IST</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="c-who"><b>{r.name}</b><span className="mono c-ref">{r.ref}<span className="c-t2"> · {r.t}</span></span></td>
                <td className="c-id mono">{r.id}</td>
                <td className="c-amt">{r.amt}</td>
                <td className="c-rail mono">{r.rail}</td>
                <td className="c-st"><Pill s={r.s}>{PAYOUT_LABEL[r.s]}</Pill></td>
                <td className="c-t"><span className="mono">{r.t}</span><span className="c-ist"> IST</span></td>
                <td className="c-view"><Link href="#">View details<Icon n="d-payouts" w={18} /></Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : empty}
      <Pager>{foot}</Pager>
    </section>
  );
}
