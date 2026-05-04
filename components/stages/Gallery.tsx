import { CardFrame } from "../ui-extras/CardFrame";
import { HeartDivider } from "../ui-extras/HeartDivider";

export function Gallery({ images }: { images: { id: number; src: string; alt: string }[] | undefined }) {
  const safeImages = images ?? [];
  return (
    <CardFrame>
      <div className="flex flex-col items-center text-center px-4 w-full pt-14 pb-14">
        <h2 className="font-display text-2xl md:text-3xl text-[#c9a961] tracking-wide leading-tight">Gallery</h2>
        <HeartDivider className="!my-3" />

        <div className="grid grid-cols-2 gap-2.5 w-full max-w-[240px] mt-3">
          {safeImages.map((img) => (
            <div
              key={img.id}
              className="relative overflow-hidden rounded-xl border border-[#c9a961]/40 aspect-[3/4] group shadow-[0_0_12px_rgba(201,169,97,0.1)]"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e2a]/40 via-transparent to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </CardFrame>
  );
}

