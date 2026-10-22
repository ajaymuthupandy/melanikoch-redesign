import Image from "next/image";
import { contactHref, reikiLevels } from "@/lib/content";

export default function ReikiCourses() {
  return (
    <section id="reiki" className="grid bg-tint lg:min-h-(--section-h) lg:grid-cols-2">
      <div className="relative h-[420px] md:aspect-square md:h-auto lg:aspect-auto">
        <Image
          src="/images/reiki-bali.webp"
          alt="Melani Koch giving a Reiki healing in Ubud, Bali"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[50%_35%] md:object-bottom lg:object-[50%_35%]"
        />
      </div>

      <div className="flex flex-col justify-center px-5 py-12 md:px-8 md:py-14 lg:px-12 lg:py-10 xl:px-20">
        <h2 className="font-display text-[34px] leading-[1.15] font-bold tracking-[0.93px] text-balance text-teal md:text-[42px]">
          Become a certified Reiki practitioner
        </h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-pretty">
          Each level opens with a sacred attunement that clears your chakras and meridians and prepares you to channel
          Reiki, for yourself, your clients and your home.
        </p>

        <ul className="mt-6 max-w-lg border-t border-line">
          {reikiLevels.map((level) => (
            <li key={level.name} className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="label w-36 shrink-0 text-[15px] font-semibold text-teal">{level.name}</span>
              <span className="text-[17px] leading-snug">{level.detail}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={contactHref("Reiki Course Sign Up")} className="btn">
            Find dates &amp; sign up
          </a>
          <span className="label text-[12px] text-muted">In Ubud, Bali or online</span>
        </div>
      </div>
    </section>
  );
}
