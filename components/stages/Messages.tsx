import { useState } from "react";
import { CardFrame } from "../ui-extras/CardFrame";
import { HeartDivider } from "../ui-extras/HeartDivider";
import type { InvitationMessage } from "../../types/invitation";

type MessagesProps = {
  messages: InvitationMessage[] | undefined;
  onSubmit?: (payload: {
    name: string;
    message: string;
    avatar_url?: string | null;
  }) => Promise<{ ok: boolean; error: string | null }>;
};

export function Messages({ messages, onSubmit }: MessagesProps) {
  const safeMessages = messages ?? [];
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<null | "success" | "error">(null);

  const handleSubmit = async () => {
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) return;

    setSaving(true);
    setStatus(null);

    const result = onSubmit
      ? await onSubmit({
          name: trimmedName,
          message: trimmedMessage,
          avatar_url: null,
        })
      : { ok: true, error: null };

    setSaving(false);

    if (!result.ok) {
      setStatus("error");
      return;
    }

    setStatus("success");
    setName("");
    setMessage("");
  };

  return (
    <CardFrame>
      {/* 🔥 FIX: prevent full card scroll */}
      <div className="flex flex-col items-center text-center px-4 w-full pt-14 pb-14 h-full overflow-hidden">
        
        <h2 className="font-display text-2xl md:text-3xl text-[#c9a961] tracking-wide leading-tight">
          Messages
        </h2>
        <HeartDivider className="!my-3" />

        {/* 🔥 FIX: only this section scrollable */}
        <div className="w-full max-w-[260px] mt-3 space-y-3 max-h-[220px] overflow-y-auto scrollbar-hide pr-1">
          {safeMessages.map((msg, idx) => (
            <div
              key={msg.id ?? `msg-${idx}`}
              className="flex items-start gap-2.5 text-left bg-[#0a0e2a]/40 border border-[#c9a961]/20 rounded-xl p-2.5 backdrop-blur-sm"
            >
              {msg.avatar ? (
                <div className="shrink-0 w-8 h-8 rounded-full overflow-hidden border border-[#c9a961]/60 bg-[#0a0e2a] shadow-[0_0_8px_rgba(201,169,97,0.15)]">
                  <img
                    src={msg.avatar}
                    alt={msg.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="shrink-0 w-8 h-8 rounded-full border border-[#c9a961]/60 bg-[#0a0e2a] flex items-center justify-center text-[#c9a961] font-display text-sm shadow-[0_0_8px_rgba(201,169,97,0.15)]">
                  {msg.initial}
                </div>
              )}
              <div className="flex flex-col flex-1 min-w-0">
                <span className="font-display text-sm text-[#c9a961] leading-tight">
                  {msg.name}
                </span>
                <p className="text-[11px] text-[#d4a574]/80 italic leading-snug mt-0.5 font-serif">
                  {msg.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="w-full max-w-[260px] mt-4 rounded-xl border border-[#c9a961]/20 bg-[#0a0e2a]/35 p-3 backdrop-blur-sm">
          <p className="text-[9px] uppercase tracking-[0.25em] text-[#c9a961]/70 mb-3">
            Leave a Message
          </p>

          <div className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#0a0e2a]/70 border border-[#c9a961]/45 rounded-full px-4 py-2 text-[#c9a961] placeholder:text-[#c9a961]/40 focus:outline-none focus:border-[#c9a961] transition-colors font-serif text-xs"
            />

            <textarea
              placeholder="Your blessings..."
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full resize-none bg-[#0a0e2a]/70 border border-[#c9a961]/45 rounded-2xl px-4 py-3 text-[#c9a961] placeholder:text-[#c9a961]/40 focus:outline-none focus:border-[#c9a961] transition-colors font-serif text-xs"
            />

            <button
              type="button"
              onClick={() => void handleSubmit()}
              disabled={saving || !name.trim() || !message.trim()}
              className="w-full py-2.5 rounded-full bg-gradient-to-b from-[#d4a574] to-[#b8895a] text-[#0a0e2a] font-medium tracking-[0.2em] text-[10px] uppercase hover:from-[#dcb284] hover:to-[#c4956a] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {saving ? "Posting..." : "Post Message"}
            </button>

            {status === "success" && (
              <p className="text-[10px] uppercase tracking-[0.1em] text-[#d4a574]/80">
                Message posted successfully
              </p>
            )}

            {status === "error" && (
              <p className="text-[10px] uppercase tracking-[0.1em] text-[#d4a574]/80">
                Could not post message
              </p>
            )}
          </div>
        </div>
      </div>
    </CardFrame>
  );
}
