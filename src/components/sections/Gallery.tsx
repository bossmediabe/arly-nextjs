import Image from "next/image";

const IMAGES = [
  { src: "/images/gallery/heating.jpg", alt: "Vloerverwarming installatie" },
  { src: "/images/gallery/exterior-build.jpg", alt: "Woning in opbouw" },
  { src: "/images/gallery/interior-corridor.jpg", alt: "Interieur renovatie" },
  { src: "/images/gallery/aerial-garden.jpg", alt: "Tuinaanleg van bovenaf" },
  { src: "/images/gallery/demolition.jpg", alt: "Afbraakwerken" },
];

export function Gallery() {
  return (
    <div className="overflow-hidden -mx-5 px-0 sm:mx-0">
      {/* The list is duplicated so the strip can loop seamlessly: animating the
          doubled-width row from 0 to -50% always ends exactly where it began. */}
      <div
        className="flex gap-4 w-max animate-marquee"
        style={{ "--marquee-duration": "32s" } as React.CSSProperties}
      >
        {[...IMAGES, ...IMAGES].map((img, i) => (
          <div
            key={`${img.src}-${i}`}
            className="group relative shrink-0 w-[260px] sm:w-[300px] aspect-[4/3] rounded-2xl overflow-hidden"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="300px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
