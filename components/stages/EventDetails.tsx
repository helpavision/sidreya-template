import { CardFrame } from "../ui-extras/CardFrame";
import { HeartDivider } from "../ui-extras/HeartDivider";
import { MapPin } from "lucide-react";
import { getIconComponent } from "@/lib/iconMatcher";

export function EventDetails({ events, venue }: { events: any[] | undefined; venue?: any }) {
  // Generate default events from venue if events array is empty
  const safeEvents = events && events.length > 0 ? events : (
    venue ? [
      { title: "Nikah", time: venue.nikah || venue.time, icon: "mosque", name: "Nikah" },
      { title: "Reception", time: venue.reception || venue.location, icon: "wine", name: "Reception" },
      { title: "Venue", time: venue.location || venue.address, icon: "mappin", name: venue.name },
    ].filter(e => e.time) : []
  );

  return (
    <CardFrame>
      <div className="flex flex-col items-center px-4 w-full pt-14 pb-14">
        <h2 className="font-display text-2xl md:text-3xl text-[#c9a961] tracking-wide leading-tight">Event Details</h2>
        <HeartDivider className="!my-3" />

        <div className="w-full max-w-[260px] mt-4 space-y-6 relative before:absolute before:inset-y-5 before:left-[19px] before:w-px before:bg-gradient-to-b before:from-[#c9a961]/10 before:via-[#c9a961]/40 before:to-[#c9a961]/10">
          {safeEvents.map((event, idx) => {
            const Icon = getIconComponent(event.icon);
            return (
              <div key={idx} className="relative flex items-center pl-12">
                <div className="absolute left-0 w-10 h-10 rounded-full border border-[#c9a961]/60 bg-[#0a0e2a] flex items-center justify-center shadow-[0_0_12px_rgba(201,169,97,0.15)] z-10">
                  <Icon className="text-[#c9a961]" size={16} strokeWidth={1.5} />
                </div>
                <div className="flex flex-col text-left">
                  <h3 className="font-display text-base text-[#c9a961] mb-0.5 leading-tight">{event.title || event.name}</h3>
                  <p className="text-xs text-[#d4a574]/80 font-serif tracking-wide">{event.time || event.location}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </CardFrame>
  );
}

