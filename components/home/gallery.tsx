import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";

const images = [
  {
    src: "/images/gallery-01.webp",
    alt: "استایل مولر",
    className:
      "col-span-2 aspect-[0.92] sm:aspect-[0.8]",
  },
  {
    src: "/images/gallery-02.webp",
    alt: "فضای مولر",
    className:
      "aspect-square",
  },
  {
    src: "/images/gallery-03.webp",
    alt: "جزئیات مولر",
    className:
      "aspect-[1.15]",
  },
  {
    src: "/images/gallery-04.webp",
    alt: "استایل مردانه",
    className:
      "aspect-square",
  },
  {
    src: "/images/gallery-05.webp",
    alt: "فضای داخلی مولر",
    className:
      "col-span-2 aspect-[1.5]",
  },
];

export function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-[#f3f0ea] py-20 sm:py-28 lg:py-36"
    >
      <div className="molr-container">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <span className="molr-eyebrow text-black/35">
                VISUAL JOURNAL — 03
              </span>

              <h2 className="molr-section-title mt-4 max-w-xl">
                ببین،
                <br />
                <span className="text-black/35">
                  قبل از اینکه بیایی.
                </span>
              </h2>
            </div>

            <span className="hidden text-[9px] tracking-[0.18em] text-black/25 sm:block">
              SELECTED WORKS
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:gap-3">
          {images.map((image, index) => (
            <Reveal
              key={image.src}
              delay={index * 70}
              className={
                index === 4
                  ? "col-span-2"
                  : undefined
              }
            >
              <figure
                className={`
                  group relative overflow-hidden rounded-[1.25rem]
                  sm:rounded-[1.5rem]
                  ${image.className}
                `}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    index === 0 || index === 4
                      ? "(max-width: 640px) 100vw, 66vw"
                      : "(max-width: 640px) 50vw, 33vw"
                  }
                  className="
                    object-cover
                    transition-transform duration-[900ms]
                    ease-[cubic-bezier(.22,1,.36,1)]
                    group-hover:scale-[1.045]
                  "
                />

                <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10" />

                <div className="absolute bottom-3 left-3 flex h-8 min-w-8 items-center justify-center rounded-full border border-white/15 bg-black/20 px-2.5 text-[8px] text-white/65 backdrop-blur-md sm:bottom-4 sm:left-4">
                  0{index + 1}
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}