import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Btn, InnerHero } from "@/components/inner/Parts";
import { Reveal } from "@/lib/motion/Reveal";
import { ROUTES } from "@/lib/ia";
import "./maintenance.css";

export const metadata: Metadata = { title: "Down for maintenance — Yubit Pay", robots: { index: false } };

/*
  /maintenance: the screen to serve while the site is down. Figma has only an empty "Building Maintenance" placeholder
  (293:10640), so this is the inner-page hero filling the screen, with the brand instead of the nav (whose links would lead
  nowhere during maintenance). The window is a placeholder to confirm. Hero load "tilt".
*/
export default function Page() {
  return (
    <main className="inner p2 mt">
      <header className="sec mt-bar">
        <Link className="brand" href="/"><span className="brand-sym"><Icon n="waypoints" w={23} /></span>yubit pay</Link>
      </header>
      <InnerHero
        load="tilt" tags={false} eyebrow="SCHEDULED MAINTENANCE"
        lines={["Back in a moment.", "We’re tuning the rails."]}
        sub="Yubit Pay is down for planned maintenance until [MAINTENANCE WINDOW TO BE CONFIRMED]. Sandbox and API requests may fail until it ends."
        actions={<><Btn href="/">Try again</Btn><Btn href={ROUTES.contact} kind="edge">Contact the team</Btn></>}
      />
      <Reveal />
    </main>
  );
}
