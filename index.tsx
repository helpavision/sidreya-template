import { useEffect, useMemo, useState, useRef } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRoute } from "wouter";

import { applyInvitationData } from "./data/invitation";
import { useInvitationRuntime } from "./hooks/use-invitation-runtime";
import { normalizeInvitationContent } from "./lib/invitation-normalize";
import { useAudio } from "./hooks/useAudio";
import bgImage from "./assets/images/bg.png";

import { Preloader } from "./components/stages/Preloader";
import { TapToOpen } from "./components/stages/TapToOpen";
import { WaveReveal } from "./components/stages/WaveReveal";
import { LanternScene } from "./components/stages/LanternScene";
import { InvitationCard } from "./components/stages/InvitationCard";
import { OurStory } from "./components/stages/OurStory";
import { EventDetails } from "./components/stages/EventDetails";
import { Gallery } from "./components/stages/Gallery";
import { RSVP } from "./components/stages/RSVP";
import { Location } from "./components/stages/Location";
import { Messages } from "./components/stages/Messages";
import { ThankYou } from "./components/stages/ThankYou";
import { MusicToggle } from "./components/ui-extras/MusicToggle";
import { PageNav } from "./components/ui-extras/PageNav";
import { FloralRain } from "./components/ui-extras/FloralRain";
import "./index.css";

gsap.registerPlugin(ScrollTrigger);

interface TemplateProps {
  content?: any;
  publicSlug?: string;
  isPreview?: boolean;
  onSubmitRsvp?: (payload: {
    name: string;
    attending: boolean;
    guests_count: number;
    message: string | null;
  }) => Promise<{ ok: boolean; error: string | null }>;
  onSubmitGuestMessage?: (payload: {
    name: string;
    message: string;
    avatar_url?: string | null;
  }) => Promise<{ ok: boolean; error: string | null }>;
}

const queryClient = new QueryClient();

function InvitationApp({ content: contentProp, publicSlug, isPreview, onSubmitRsvp, onSubmitGuestMessage }: TemplateProps) {
  const [isSlugRoute, params] = useRoute<{ publicSlug: string }>("/:publicSlug");
  const routeSlug = publicSlug ?? (isSlugRoute ? params.publicSlug : undefined);
  const { content: runtimeContent, submitRsvp, submitGuestMessage } = useInvitationRuntime(routeSlug);
  const content = useMemo(
    () => (isPreview ? normalizeInvitationContent(contentProp ?? runtimeContent) : contentProp ?? runtimeContent),
    [contentProp, isPreview, runtimeContent],
  );
  const handleSubmitRsvp = onSubmitRsvp ?? submitRsvp;
  const handleSubmitGuestMessage = onSubmitGuestMessage ?? submitGuestMessage;
  const [stage, setStage] = useState<number>(1);
  const [renderKey, setRenderKey] = useState(0);
  const { isPlaying, toggle, play } = useAudio(content?.musicUrl ?? '');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    applyInvitationData(content);
    setRenderKey((value) => value + 1);
  }, [content]);

  const handlePreloaderComplete = () => setStage(2);

  const handleTapOpen = () => {
    play();
    setStage(3);
  };

  const handleWaveComplete = () => setStage(4);

  const handleLanternsComplete = () => {
    setStage(5);
  };

  useEffect(() => {
    if (stage === 5 && scrollContainerRef.current) {
      const sections = gsap.utils.toArray(".scroll-section");

      sections.forEach((section: any) => {
        gsap.fromTo(
          section,
          {
            y: 30,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [stage]);

  return (
    <div
      className="template-cinematic relative min-h-[100dvh] w-full bg-[#0a0e2a] text-foreground overflow-x-hidden selection:bg-[#c9a961]/30 selection:text-[#c9a961]"
      style={{
        backgroundImage: `linear-gradient(rgba(10, 14, 42, 0.8), rgba(10, 14, 42, 0.8)), url(${bgImage})`,
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {stage >= 5 && <FloralRain />}
      {stage >= 5 && (
        <>
          <div
            className="fixed inset-0 pointer-events-none z-0 opacity-20"
            style={{
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
              mixBlendMode: "overlay",
            }}
          />
          <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,rgba(0,0,0,0)_100%)]" />
        </>
      )}

      <div className="mx-auto w-full relative min-h-[100dvh]" style={{ backgroundColor: "transparent" }}>
        {stage === 1 && <Preloader initials={content?.couple?.initials ?? '?'} onComplete={handlePreloaderComplete} />}
        {stage === 2 && <TapToOpen onOpen={handleTapOpen} />}
        {stage === 3 && <WaveReveal onComplete={handleWaveComplete} />}
        {stage === 4 && <LanternScene onComplete={handleLanternsComplete} />}

        <div
          key={renderKey}
          ref={scrollContainerRef}
          className={`relative z-10 w-full min-h-[100dvh] transition-opacity duration-1000 ${stage >= 5 ? "opacity-100" : "opacity-0 pointer-events-none h-screen overflow-hidden"}`}
        >
          {stage >= 5 && <MusicToggle isPlaying={isPlaying} toggle={toggle} />}
          {stage >= 5 && <PageNav />}

          <div className="flex flex-col w-full gap-16 md:gap-20 pb-40">
            <div className="scroll-section w-full"><InvitationCard couple={content?.couple} date={content?.date} /></div>
            <div className="scroll-section w-full"><OurStory image={content?.assets?.couplePortrait} text={content?.story} /></div>
            <div className="scroll-section w-full"><EventDetails events={content?.events ?? []} venue={content?.venue} /></div>
            <div className="scroll-section w-full"><Gallery images={content?.gallery ?? []} /></div>
            <div className="scroll-section w-full"><RSVP onSubmit={handleSubmitRsvp} /></div>
            <div className="scroll-section w-full"><Location mapImage={content?.assets?.darkMap} venueName={content?.venue?.name} location={content?.venue?.location} mapLink={content?.venue?.mapLink} /></div>
            <div className="scroll-section w-full"><Messages messages={content?.messages ?? []} onSubmit={handleSubmitGuestMessage} /></div>
            <div className="scroll-section w-full"><ThankYou message={content?.thankYouMessage} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Template(props: TemplateProps = {}) {
  return (
    <div className="template-cinematic">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <InvitationApp {...props} />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </div>
  );
}
