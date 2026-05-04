import { Music, VolumeX } from "lucide-react";

export function MusicToggle({ isPlaying, toggle }: { isPlaying: boolean; toggle: () => void }) {
  return (
    <button
      onClick={toggle}
      className="fixed top-6 right-6 z-50 w-10 h-10 rounded-full flex items-center justify-center border border-[#c9a961]/60 bg-[#0a0e2a]/80 backdrop-blur-md text-[#c9a961] hover:bg-[#c9a961]/15 transition-all shadow-[0_0_15px_rgba(201,169,97,0.2)]"
      aria-label="Toggle Music"
    >
      {isPlaying ? <Music size={16} strokeWidth={1.6} /> : <VolumeX size={16} strokeWidth={1.6} />}
    </button>
  );
}

