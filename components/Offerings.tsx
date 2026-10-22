import Image from "next/image";
import { contactHref, offerings, type Offering } from "@/lib/content";

const tones: Record<Offering["tone"], { box: string; title: string; text: string }> = {
  tint: { box: "bg-tint", title: "text-teal", text: "text-ink" },
  teal: { box: "bg-teal", title: "text-white", text: "text-white/95" },
  wine: { box: "bg-wine-solid", title: "text-white", text: "text-white/85" },
};

function Card({ item }: { item: Offering }) {
  const t = tones[item.tone];
  return (
    <article id={item.id} className={`flex flex-col justify-between gap-6 p-8 xl:p-9 ${t.box}`}>
      <div>
        <h3 className={`label text-lg font-semibold leading-snug text-balance ${t.title}`}>{item.title}</h3>
        <p className={`mt-1 font-accent text-sm italic ${t.text}`}>{item.format}</p>
        <p className={`mt-4 text-lg leading-relaxed text-pretty lg:text-[17px] ${t.text}`}>{item.text}</p>
      </div>
      <a
        href={contactHref(item.title)}
        aria-label={`Enquire about ${item.title}`}
        className={`label hit inline-flex items-center gap-2 self-start border-b border-current pb-1 text-[12px] font-semibold ${t.title}`}
      >
        Enquire <span aria-hidden>→</span>
      </a>
    </article>
  );
}

function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative min-h-[360px] lg:min-h-0">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

export default function Offerings() {
  const [healing, mentorship, magnetic, love] = offerings;
  return (
    <section id="offerings" className="py-12 md:py-14 lg:flex lg:min-h-(--section-h) lg:flex-col lg:py-8">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8 lg:flex lg:flex-1 lg:flex-col">
        <div className="mb-6 flex flex-col gap-2 lg:mb-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[38px] leading-tight font-bold tracking-[0.93px] text-balance text-teal md:text-[46px]">
            1:1 Offerings
          </h2>
          <p className="label text-[14px] text-balance text-heading/80 lg:pb-2">Private, high-touch containers for real shifts.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:flex-1 lg:grid-cols-3 lg:grid-rows-[repeat(2,minmax(min-content,1fr))]">
          <Photo src="/images/reiki-healing.webp" alt="Melani Koch giving a hands-on Reiki healing" />
          <Card item={healing} />
          <Card item={mentorship} />
          <Card item={magnetic} />
          <Card item={love} />
          <Photo src="/images/coaching.webp" alt="Melani Koch in a 1:1 coaching session" />
        </div>
      </div>
    </section>
  );
}
