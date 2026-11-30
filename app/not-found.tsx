import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { SiteMotion } from "@/components/SiteMotion";
import { Btn, InnerHero } from "@/components/inner/Parts";
import { Reveal } from "@/lib/motion/Reveal";
import { ROUTES } from "@/lib/ia";

export const metadata: Metadata = { title: "Page not found — Yubit Pay" };

/*
  404. Figma has only an empty "Building NotFound" placeholder (293:10664), so this is the inner-page hero on its own, with
  the site's nav and footer (the (site) layout does not wrap the root not-found page, so they are rendered here).
*/
export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="inner p2">
        <InnerHero
          load="lines" tags={false} eyebrow="404 / PAGE NOT FOUND"
          lines={["This page took", "a different route."]}
          sub="The link may be old or mistyped. Start again from the homepage, or find what you need in the docs."
          actions={<><Btn href="/">Back to Home</Btn><Btn href={ROUTES.docs} kind="edge">Read the docs</Btn></>}
        />
        <Reveal />
      </main>
      <Footer />
      <SiteMotion />
    </>
  );
}
