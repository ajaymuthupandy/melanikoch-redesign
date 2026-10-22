import Image from "next/image";

const tiles = [
  { src: "/images/tile-reiki.webp", alt: "Reiki courses, in person and online", href: "#reiki" },
  { src: "/images/tile-feminine.webp", alt: "Feminine energy: The Feminine Portal and coaching offerings", href: "#offerings" },
];

export default function Journey() {
  return (
    <section
      id="journey"
      className="bg-tint py-12 md:py-14 lg:flex lg:min-h-(--section-h) lg:flex-col lg:justify-center lg:py-8"
    >
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="mb-6 flex flex-col gap-2 lg:mb-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[38px] leading-tight font-bold tracking-[0.93px] text-balance text-wine md:text-[46px]">
            Choose Your Journey
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-pretty lg:pb-1">
            Learn to channel Reiki, or awaken your feminine energy, aliveness and magnetism.
          </p>
        </div>

        {/* Tiles size to the screen height so the whole section fits in one view */}
        <div className="mx-auto grid w-full grid-cols-1 sm:grid-cols-2 lg:w-[min(100%,calc((var(--section-h)-10rem)*2))]">
          {tiles.map((tile) => (
            <a key={tile.src} href={tile.href} className="group relative block aspect-square overflow-hidden">
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
