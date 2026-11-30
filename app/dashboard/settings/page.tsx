import type { Metadata } from "next";
import { DashHead, Pill, Stamp, iv } from "@/components/inner/Dash";
import { Btn } from "@/components/inner/Parts";
import { ApiKeyCard, WebhookCard } from "@/components/inner/SettingsTools";
import { ROUTES } from "@/lib/ia";

export const metadata: Metadata = { title: "Settings — Yubit Pay dashboard" };

/*
  /dashboard/settings, copy word for word from Figma "Dashboard / Settings / Desktop 1440" (144:3858). The section chips
  jump to their cards. Figma's two specimen columns below (regeneration modal, revealed key, test and save notices) are the
  states the cards above now show, so they are not drawn a second time.
*/
export default function Page() {
  return (
    <>
      <DashHead title="Workspace settings" sub="Manage sandbox credentials, configure event delivery and keep your environments separate." />
      <nav className="st-chips" style={iv(2)} aria-label="Settings sections">
        <a href="#api-keys">API keys</a><a href="#webhooks">Webhooks</a><a href="#workspace">Workspace</a>
      </nav>
      <div className="db-row">
        <ApiKeyCard />
        <WebhookCard />
      </div>
      <section id="workspace" className="db-card st-sec" style={iv(5)} aria-labelledby="st-env">
        <h2 id="st-env" className="db-h2">Two environments. Clear separation.</h2>
        <div className="db-row st-env">
          <div className="st-col">
            <p className="db-env" aria-label="Environment: Sandbox"><span className="on">Sandbox</span><span>Live</span></p>
            <p className="db-p">Sandbox uses test activity and illustrative balances. Live access requires onboarding and separate credentials. No real-money actions are available here.</p>
          </div>
          <div className="st-col">
            <Pill s="wait">Pending</Pill>
            <p className="ov-item-t">Live access is not enabled</p>
            <p className="db-p12">Complete business review and integration checks before requesting a production workspace.</p>
            <Btn href={ROUTES.contact} kind="edge">Request live onboarding</Btn>
          </div>
        </div>
      </section>
      <Stamp />
    </>
  );
}
