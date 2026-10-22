import Image from "next/image";
import { contactHref } from "@/lib/content";
import { getSchedule } from "@/lib/schedule";
import { BrushStroke, GoldDots, Sparkle } from "./HeroArt";

export default async function Hero() {
  const { upcoming } = await getSchedule();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream lg:h-[max(36rem,min(calc(100svh-5rem),55.16vw))]"
    >
      {/* The box matches the photo's 2500x1379 ratio (55.16vw); on very wide screens it is capped to one screen and trims the bottom */}
      <div className="relative aspect-[2500/1379] w-full lg:absolute lg:inset-0 lg:aspect-auto">
        <Image
          src="/images/hero.webp"
          alt="Melani Koch smiling on the beach"
          fill
          preload
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 hidden bg-linear-to-r from-cream/95 from-0% via-cream/70 via-38% to-transparent to-62% lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-cream to-transparent lg:hidden" />
      </div>

      {/* Gold speckles in the open bottom-left corner, kept near the content on wide screens */}
      <GoldDots className="pointer-events-none absolute bottom-[5%] left-[max(2%,calc(50%-46rem))] hidden h-[22%] w-auto lg:block" />

      <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 py-10 md:px-8 lg:py-0">
        <div className="relative w-full max-w-[34rem]">
          <Sparkle className="absolute -top-9 right-2 size-6 lg:-left-7 lg:right-auto lg:size-8" />
          <Sparkle color="#7a4a4d" className="absolute -top-4 right-10 size-3 lg:-top-12 lg:left-4 lg:right-auto lg:size-4" />

          <h1 className="font-display text-[38px] leading-[1.1] font-bold tracking-[0.93px] text-teal md:text-[52px]">
            Certified Reiki Courses
          </h1>

          <p className="label relative isolate mt-4 inline-block px-1 text-[15px] text-heading">
            <BrushStroke className="absolute -left-1 -right-3 -inset-y-1.5 -z-10 h-[calc(100%+12px)] w-[calc(100%+16px)] opacity-60" />
            {upcoming.length ? "Upcoming Reiki courses" : "New course dates coming soon"}
          </p>

          {upcoming.length > 0 && (
            <ul className="mt-6 max-w-md divide-y divide-heading/15 border-y border-heading/15">
              {upcoming.map((c) => (
                <li key={c.end} className="flex items-baseline gap-5 py-3.5">
                  <time dateTime={c.end} className="font-display w-24 shrink-0 text-xl font-bold text-wine">
                    {c.date}
                  </time>
                  <span className="text-[17px] leading-snug">{c.detail}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
            <a href={contactHref("Reiki Course Sign Up")} className="btn">
              Reserve your spot
            </a>
            <a href="#reiki" className="btn btn-outline">
              The trainings
            </a>
          </div>

          {/* Sparkles in the open beach area below the buttons */}
          <Sparkle className="absolute -bottom-16 left-[46%] hidden size-6 lg:block" />
          <Sparkle color="#7a4a4d" className="absolute -bottom-10 left-[58%] hidden size-3 lg:block" />
          <GoldDots className="absolute -top-20 left-[-4.5rem] hidden h-24 w-auto rotate-[24deg] opacity-70 xl:block" />
        </div>
      </div>
    </section>
  );
}
