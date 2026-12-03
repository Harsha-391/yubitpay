import type { Metadata } from "next";
import Link from "next/link";
import { AuthLayout, AuthLegal } from "@/components/inner/Auth";
import { Password } from "@/components/inner/Password";
import { StaticForm } from "@/components/inner/StaticForm";
import { Reveal } from "@/lib/motion/Reveal";
import { ROUTES } from "@/lib/ia";
import "../auth.css";

export const metadata: Metadata = { title: "Get started — Yubit Pay" };

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

/*
  /signup, copy word for word from Figma "Auth / Sign Up / Desktop 1440" (144:7658). Static: a valid submit shows the
  loading and success specimens below the button and keeps the form visible; nothing is sent. (Figma's "Every state, clearly
  signposted." specimen sheet is a design-review page and is not shipped.)
*/
export default function Page() {
  return (
    <>
      <AuthLayout>
        <div className="au-head" style={i(1)}>
          <p className="p2-eb">YUBIT PAY ACCOUNT</p>
          <h1 className="au-h">Start building.</h1>
          <p className="p2-p">Create your sandbox account. Explore the APIs before you plan live access.</p>
        </div>
        <StaticForm
          className="au-f" label="Get Started" busy="Creating account…" keep go="/thank-you"
          done={<div className="p2-notice"><p className="p2-notice-t">✓ You’re signed in.</p><p className="p2-p14">Sandbox account activated instantly; live access subject to onboarding.</p></div>}
        >
          <div className="p2-field" style={i(2)}>
            <label className="p2-label" htmlFor="su-name">Full name *</label>
            <input id="su-name" className="p2-input" name="name" autoComplete="name" placeholder="Your full name" required />
          </div>
          <div className="p2-field" style={i(3)}>
            <label className="p2-label" htmlFor="su-email">Work email *</label>
            <input id="su-email" className="p2-input" name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
            <p className="p2-hint p2-err">ⓘ Enter a valid work email address.</p>
          </div>
          <div className="p2-field" style={i(4)}>
            <label className="p2-label" htmlFor="su-company">Company *</label>
            <input id="su-company" className="p2-input" name="company" autoComplete="organization" placeholder="Company name" required />
          </div>
          <div className="p2-field" style={i(5)}>
            <label className="p2-label" htmlFor="su-pw">Password *</label>
            <Password id="su-pw" placeholder="Create a strong password" autoComplete="new-password" />
            <p className="p2-hint">Use a unique password with letters, numbers and symbols.</p>
          </div>
          <label className="p2-check au-check" style={i(6)}>
            <input type="checkbox" name="consent" required />
            <span>I agree to the Terms of Use and acknowledge the Privacy Policy. I’m authorized to create an account for my company.</span>
          </label>
        </StaticForm>
        <div className="p2-notice">
          <p className="p2-notice-t">Build in the sandbox first</p>
          <p className="p2-p14">Sandbox account activated instantly; live access subject to onboarding. Sandbox activity is for testing and does not move real money.</p>
        </div>
        <Link className="au-cross" href={ROUTES.login}>Already have an account? Sign in ↗</Link>
        <AuthLegal />
      </AuthLayout>
      <Reveal />
    </>
  );
}
