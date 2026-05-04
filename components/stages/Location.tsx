import { CardFrame } from "../ui-extras/CardFrame";
import { HeartDivider } from "../ui-extras/HeartDivider";
import { MapPin } from "lucide-react";

export function Location({
  mapImage,
  venueName,
  location,
  mapLink,
}: {
  mapImage?: string;
  venueName?: string;
  location?: string;
  mapLink?: string;
}) {
  const safeMapImage = mapImage || '/assets/wedding-aisle.png';
  const safeVenueName = venueName || 'Venue';
  const safeLocation = location || 'Location TBD';
  const safeMapLink = mapLink || '#';
  
  return (
    <CardFrame>
      <div className="flex flex-col items-center text-center px-4 w-full pt-14 pb-14">
        <h2 className="font-display text-2xl md:text-3xl text-[#c9a961] tracking-wide leading-tight">Location</h2>
        <HeartDivider className="!my-3" />

        <div className="relative w-full max-w-[220px] mt-2 mb-4 rounded-2xl overflow-hidden border border-[#c9a961]/40 shadow-[0_0_15px_rgba(201,169,97,0.15)]">
          <img src={safeMapImage} alt="Map to venue" className="w-full aspect-square object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e2a]/40 via-transparent to-[#0a0e2a]/20 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-7 h-7 rounded-full bg-[#d4a574] flex items-center justify-center shadow-[0_0_20px_rgba(212,165,116,0.7)] animate-pulse">
              <MapPin size={14} strokeWidth={2.2} className="text-[#0a0e2a]" />
            </div>
          </div>
        </div>

        <h3 className="font-display text-base text-[#c9a961] mb-0.5 leading-tight">{safeVenueName}</h3>
        <p className="text-[10px] tracking-[0.2em] uppercase text-[#d4a574]/70 mb-4">{safeLocation}</p>

        <a
          href={safeMapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-2.5 px-6 rounded-full bg-gradient-to-b from-[#d4a574] to-[#b8895a] text-[#0a0e2a] text-[10px] tracking-[0.2em] uppercase font-medium hover:from-[#dcb284] hover:to-[#c4956a] transition-all shadow-[0_0_18px_rgba(212,165,116,0.3)]"
        >
          Open in Maps
        </a>
      </div>
    </CardFrame>
  );
}

