import Image from "next/image";
import { stats } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="grid lg:min-h-[calc(var(--section-h)-var(--footer-h))] lg:grid-cols-[2fr_3fr]">
      <div className="relative h-[460px] md:h-[560px] lg:h-auto">
        <Image
          src="/images/about.webp"
          alt="Portrait of Melani Koch"
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover object-[50%_10%]"
        />
      </div>

      <div className="flex flex-col justify-center px-5 py-12 md:px-8 md:py-14 lg:px-12 lg:py-8 xl:px-20 short:py-5">
        <h2 className="font-display text-[38px] leading-tight font-bold tracking-[0.93px] text-balance text-wine md:text-[46px] lg:text-[40px] short:text-[32px]">
          Hi Love, I’m Melani
        </h2>
        <div className="mt-4 max-w-xl space-y-3 text-lg leading-relaxed lg:text-[17px] short:mt-3 short:space-y-2 short:text-[15px]">
          <p>
            My work is devoted to teaching Reiki and creating spaces for women to reconnect with their feminine energy,
            inner wisdom and authentic expression.
          </p>
          <p>
            I left a corporate marketing career after a big loss, depression and panic attacks. What I found in that
            darkness became my path, blending neurobiology, psychology and coaching with Tantra Yoga, Ayurveda and
            Reiki.
          </p>
        </div>

        <dl className="mt-5 grid max-w-xl short:mt-3 grid-cols-1 border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-line">
          {stats.map((s) => (
            <div key={s.value} className="border-b border-line py-4 last:border-0 sm:border-0 sm:px-5 lg:py-3 short:py-2 sm:first:pl-0">
              <dt className="font-display text-2xl font-bold lining-nums text-wine">{s.value}</dt>
              <dd className="mt-1 text-[15px] leading-snug text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-5 font-accent text-[17px] short:hidden italic text-heading/80">
          Melani Koch, Reiki Master &amp; Feminine Energy Coach. Originally from Switzerland.
        </p>
      </div>
    </section>
  );
}
