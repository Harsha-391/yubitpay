import type { Metadata } from "next";
import { DashNav } from "@/components/inner/DashNav";
import "./dashboard.css";

export const metadata: Metadata = { robots: { index: false } }; // a sample workspace, not a page to find

/*
  The dashboard app shell (Figma "Application" in every Dashboard frame): sidebar, "Workspace topbar", main content.
  Outside the (site) group like /login: no marketing nav or footer. Palette: .p2 plus the frames' dark greens.
*/
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="db p2">
      <DashNav />
      <header className="db-top">
        <div className="db-who">
          <p className="db-who-t">Sample workspace</p>
          <p className="db-who-s">Aster Labs · Sandbox</p>
        </div>
        <div className="db-ctrl">
          {/* "Environment toggle": only Sandbox exists in the frames (no live state is drawn) */}
          <p className="db-env" aria-label="Environment: Sandbox"><span className="on">Sandbox</span><span>Live</span></p>
          <span className="db-av" aria-label="Signed in as AL" role="img">AL</span>
        </div>
      </header>
      <main className="db-main">{children}</main>
    </div>
  );
}
