import Image from "next/image";
import type { ReactNode } from "react";
import { footerLinks, social } from "@/lib/content";
import { getSchedule } from "@/lib/schedule";
import FooterHeight from "./FooterHeight";
import Newsletter from "./Newsletter";

const icons: Record<(typeof social)[number]["icon"], ReactNode> = {
  email: (
    <path d="M3 6.5h18v11H3zM3 7l9 6.5L21 7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  ),
  facebook: (
    <path
      d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"
      fill="currentColor"
    />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </g>
  ),
};

export default async function Footer() {
  const { year } = await getSchedule();

  return (
    <footer className="bg-footer text-white/55">
      <FooterHeight />
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 lg:py-6 short:py-4">
        <Newsletter />
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-x-12 gap-y-4 border-t border-white/10 py-5 lg:grid-cols-[auto_1fr] short:py-3">
          <div className="flex items-center gap-4">
            <Image src="/images/logo-mark.webp" alt="Melani Koch" width={493} height={100} sizes="118px" className="h-6 w-auto" />
            <div className="leading-tight">
              <p className="font-accent text-[17px] italic text-white/75">Much Love &amp; Blessings, Melani</p>
              <p className="mt-1 text-[13px]">© {year} Melani Koch</p>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-end lg:gap-8">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-6 lg:justify-end">
                {footerLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="label hit whitespace-nowrap text-[12px] text-white transition-colors hover:text-sand">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.icon === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/60 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden>
                    {icons[s.icon]}
                  </svg>
                </a>
              ))}
              <a
                href="#top"
                aria-label="Back to top"
                className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/60 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden>
                  <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
