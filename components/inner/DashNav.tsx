"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../Icon";
import { DASH_NAV } from "@/lib/dashboard";
import { ROUTES } from "@/lib/ia";

/*
  Dashboard navigation (Figma "Sidebar" 144:7119, phone "Compact app header" 293:13038 + "Mobile navigation" 293:13055).
  Desktop: the dark sidebar. Tablet: the same sidebar folded to an icon rail under a dark bar. Phone: the dark bar, then the
  three-tab bar; the ≡ button opens the full sidebar as a sheet (the only way to UPI, reports and settings on a phone).
*/
export function DashNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const side = useRef<HTMLElement>(null);
  useEffect(() => setOpen(false), [path]);
  const here = (h: string) => path === h || (h !== "/dashboard" && path.startsWith(`${h}/`)); // /dashboard/payouts/first is under Payouts

  useEffect(() => {
    if (!open) return;
    const behind = [...document.querySelectorAll<HTMLElement>(".db-top, .db-tabs, .db-main")];
    behind.forEach((e) => (e.inert = true));
    document.documentElement.classList.add("sheet-open");
    side.current?.querySelector<HTMLElement>("a")?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const wide = matchMedia("(min-width: 1100px)");
    const shut = () => setOpen(false);
    addEventListener("keydown", key);
    wide.addEventListener("change", shut);
    return () => {
      behind.forEach((e) => (e.inert = false));
      document.documentElement.classList.remove("sheet-open");
      removeEventListener("keydown", key);
      wide.removeEventListener("change", shut);
    };
  }, [open]);

  const brand = (
    <Link className="brand db-brand" href="/">
      <span className="brand-sym"><Icon n="waypoints" w={23} /></span>yubit pay
    </Link>
  );
  return (
    <>
      <div className="db-bar">
        {brand}
        <button ref={btn} type="button" className="db-icon db-burger" aria-expanded={open} aria-controls="db-side" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <Icon n="d-menu" w={18} />
        </button>
      </div>
      <aside ref={side} id="db-side" className="db-side" data-open={open || undefined} aria-label="Dashboard">
        <div className="db-side-in">
          {brand}
          <div className="db-switch">
            <p className="db-switch-t">Sample workspace</p>
            <p className="db-switch-s">Aster Labs · Demo data</p>
          </div>
          <nav className="db-navg" aria-label="Workspace">
            <p className="mono db-navh">WORKSPACE</p>
            <ul className="db-nav">
              {DASH_NAV.map((d) => (
                <li key={d.href}>
                  <Link className="db-dest" href={d.href} aria-current={here(d.href) ? "page" : undefined} title={d.t}>
                    <Icon n={d.icon} w={18} /><span>{d.t}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="db-guide">
            <Icon n="d-terminal" w={18} />
            <p className="db-guide-t">A safe place to test.</p>
            <p className="db-guide-p">Explore money movement without moving real money.</p>
            <Link className="db-doc" href={ROUTES.docs}>Documentation<Icon n="d-arrow-doc" w={16} /></Link>
            <hr className="db-rule" />
            <Link className="db-help" href={ROUTES.contact}>Need a hand? Support ↗</Link>
          </div>
        </div>
      </aside>
      <nav className="db-tabs" aria-label="Workspace shortcuts">
        {DASH_NAV.filter((d) => d.tab).map((d) => (
          <Link key={d.href} className="db-tab" href={d.href} aria-current={here(d.href) ? "page" : undefined}>
            <Icon n={d.icon} w={18} /><span>{d.tab}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
