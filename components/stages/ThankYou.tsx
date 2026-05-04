import { CardFrame } from "../ui-extras/CardFrame";
import { HeartDivider } from "../ui-extras/HeartDivider";
import floralWreath from "../../assets/images/floral-wreath.png";

export function ThankYou({ message = "We can't wait to celebrate with you!" }: { message?: string }) {
  return (
    <CardFrame>
      <div className="flex flex-col items-center justify-center text-center px-6 w-full h-full">
        {/* Wreath framing the title */}
        <div className="relative w-[300px] h-[300px] flex items-center justify-center">
          <img
            src={floralWreath}
            alt=""
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
          />
          <h2 className="relative z-10 font-display italic text-2xl md:text-2xl leading-none text-[#c9a961] tracking-wide drop-shadow-[0_0_18px_rgba(10,14,42,0.9)]">
            Thank You!
          </h2>
        </div>

        <HeartDivider className="!my-3" />

        <p className="font-serif italic text-[#d4a574] text-xs leading-relaxed max-w-[220px]">
          {message}
        </p>
      </div>
    </CardFrame>
  );
}

