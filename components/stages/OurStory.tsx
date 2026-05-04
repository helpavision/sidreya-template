import { CardFrame } from "../ui-extras/CardFrame";
import { HeartDivider } from "../ui-extras/HeartDivider";

export function OurStory({ image, text }: { image?: string; text?: string }) {
  const safeImage = image || '/assets/wedding-aisle.png';
  const safeText = text || 'Our love story unfolds here...';
  return (
    <CardFrame>
      <div className="flex flex-col items-center text-center px-4 pt-16 pb-16 w-full">
        <h2 className="font-display text-2xl md:text-3xl text-[#c9a961] tracking-wide leading-tight">
          Our Story
        </h2>
        <HeartDivider className="!my-3" />

        <div className="relative w-44 h-56 md:w-52 md:h-64 mt-3 mb-5 rounded-[1.75rem] overflow-hidden p-1.5 border border-[#c9a961]/40 shadow-[0_0_20px_rgba(201,169,97,0.15)]">
          <div className="w-full h-full rounded-[1.5rem] overflow-hidden">
            <img src={safeImage} alt="Couple" className="w-full h-full object-cover object-center" />
          </div>
        </div>

        <div className="px-2 max-w-[260px]">
          <p className="font-serif text-sm md:text-base leading-relaxed text-[#d4a574] italic">
            "{safeText}"
          </p>
        </div>
      </div>
    </CardFrame>
  );
}

