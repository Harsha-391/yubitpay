"use client";

import { useState } from "react";
import { PriceTable } from "@/components/inner/Parts";
import type { Table } from "@/lib/products";

export type PricingPanel = {
  id: string;
  tab: string;
  name: string;
  sub: string;
  note: string;
  table: Table;
  /** a second titled table under the first (Payouts' NEFT & RTGS schedules) */
  extra?: { h: string; table: Table };
};

// One tab list, one panel: choosing a tab swaps only the text below it (no scrolling, no separate sections).
// The panel carries no [data-r] entrance of its own (the wrapper on the page does that), so it is always visible when it mounts.
export function PricingTabs({ panels }: { panels: PricingPanel[] }) {
  const [on, setOn] = useState(panels[0].id);
  const p = panels.find((x) => x.id === on) ?? panels[0];
  return (
    <>
      <div className="pr-tabs" role="tablist" aria-label="Pricing by product">
        {panels.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`pr-tab-${x.id}`}
            className="pr-tab"
            aria-selected={x.id === on}
            aria-current={x.id === on ? "true" : undefined}
            aria-controls="pr-panel"
            onClick={() => setOn(x.id)}
          >
            {x.tab}
          </button>
        ))}
      </div>
      <div key={p.id} className="pr-state pr-panel" id="pr-panel" role="tabpanel" aria-labelledby={`pr-tab-${p.id}`}>
        <h3 className="ih3 ih3-lg">{p.name}</h3>
        <p className="step-d14">{p.sub}</p>
        <PriceTable t={p.table} />
        {p.extra && (
          <div className="pr-sched">
            <h4 className="uc-h3">{p.extra.h}</h4>
            <PriceTable t={p.extra.table} />
          </div>
        )}
        <p className="step-d14">{p.note}</p>
      </div>
    </>
  );
}
