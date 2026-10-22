import Image from "next/image";
import Link from "next/link";
import { Sparkle } from "@/components/HeroArt";

export default function NotFound() {
  return (
    <>
      <header className="bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center px-5 md:px-8">
          <Link href="/" aria-label="Melani Koch, home" className="shrink-0">
            <Image src="/images/logo-mark.webp" alt="Melani Koch" width={493} height={100} sizes="158px" className="h-8 w-auto" />
          </Link>
        </div>
      </header>
      <main id="main" className="flex min-h-[calc(100svh-5rem)] items-center bg-cream">
        <div className="relative mx-auto w-full max-w-7xl px-5 py-20 md:px-8">
          <Sparkle className="absolute top-12 left-1 size-6 md:left-3" />
          <p className="label text-[13px] text-muted">404</p>
          <h1 className="mt-3 font-display text-[38px] leading-[1.1] font-bold tracking-[0.93px] text-balance text-teal md:text-[52px]">
            This page could not be found
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-pretty">
            The link may be old or mistyped. Everything about the Reiki trainings and 1:1 work is on the home page.
          </p>
          <Link href="/" className="btn mt-8">
            Back to home
          </Link>
        </div>
      </main>
    </>
  );
}
