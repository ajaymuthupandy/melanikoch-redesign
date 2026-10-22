"use client";

import { useActionState } from "react";
import { signUp, type SignupState } from "@/lib/newsletter";

const field =
  "h-11 w-full border border-white/20 bg-white/5 px-4 text-[15px] text-white placeholder:text-white/50 outline-none transition-colors focus:border-white/70";

const initialState: SignupState = { status: "idle", message: "" };

export default function Newsletter() {
  const [state, formAction, pending] = useActionState(signUp, initialState);

  return (
    <div id="contact" className="grid items-center gap-x-12 gap-y-5 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <h2 className="label text-[20px] leading-snug text-white md:text-[22px] short:text-[18px]">
          Get on my email list for love notes &amp; gifts
        </h2>
        <p className="mt-1 text-[14px] text-white/50">No spam. Unsubscribe anytime.</p>
      </div>

      {state.status === "success" ? (
        <p role="status" className="font-display text-xl text-white">
          Thank you! I am so glad to connect with you.
        </p>
      ) : (
        <form action={formAction} className="grid grid-cols-2 gap-3 xl:grid-cols-[1fr_1fr_1.4fr_auto]">
          <label className="sr-only" htmlFor="fname">First name</label>
          <input id="fname" name="fname" autoComplete="given-name" placeholder="First name" className={field} />
          <label className="sr-only" htmlFor="lname">Last name</label>
          <input id="lname" name="lname" autoComplete="family-name" placeholder="Last name" className={field} />
          <label className="sr-only" htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email address"
            aria-invalid={state.status === "error" || undefined}
            aria-describedby={state.status === "error" ? "signup-error" : undefined}
            className={`${field} col-span-2 xl:col-span-1`}
          />
          {/* Honeypot for bots, hidden from people and screen readers */}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <button type="submit" disabled={pending} className="btn btn-light col-span-2 min-h-11 disabled:opacity-70 xl:col-span-1">
            {pending ? "Signing up…" : "Sign up"}
          </button>
          {state.status === "error" && (
            <p id="signup-error" role="alert" className="col-span-2 text-[14px] text-white/80 xl:col-span-4">
              {state.message}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
