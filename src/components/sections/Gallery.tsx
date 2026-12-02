import Image from "next/image";

const IMAGES = [
  { src: "/images/gallery/heating.jpg", alt: "Vloerverwarming installatie" },
  { src: "/images/gallery/exterior-build.jpg", alt: "Woning in opbouw" },
  { src: "/images/gallery/interior-corridor.jpg", alt: "Interieur renovatie" },
  { src: "/images/gallery/aerial-garden.png", alt: "Tuinaanleg van bovenaf" },
];

export function Gallery() {
  return (
    <div className="flex gap-4 overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0 snap-x snap-mandatory">
      {IMAGES.map((img) => (
        <div
          key={img.src}
          className="group relative shrink-0 w-[260px] sm:w-[300px] aspect-[4/3] rounded-2xl overflow-hidden snap-start"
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
  );
}
