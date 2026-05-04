import { useState } from "react";
import { CardFrame } from "../ui-extras/CardFrame";
import { HeartDivider } from "../ui-extras/HeartDivider";

type RSVPProps = {
  onSubmit?: (payload: {
    name: string;
    attending: boolean;
    guests_count: number;
    message: string | null;
  }) => Promise<{ ok: boolean; error: string | null }>;
};

export function RSVP({ onSubmit }: RSVPProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [guestsCount, setGuestsCount] = useState(1);
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState<"yes" | "no" | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (status: "yes" | "no") => {
    if (!name.trim()) return;

    setError(null);

    if (onSubmit) {
      setSaving(true);
      const result = await onSubmit({
        name: name.trim(),
        attending: status === "yes",
        guests_count: status === "yes" ? Math.max(1, guestsCount) : 0,
        message: message.trim() ? message.trim() : null,
      });
      setSaving(false);

      if (!result.ok) {
        setError(result.error || "Unable to submit RSVP");
        return;
      }
    }

    setResponse(status);
    setSubmitted(true);
  };

  return (
    <CardFrame>
      <div className="flex flex-col items-center text-center px-4 w-full pt-14 pb-14">
        <h2 className="font-display text-2xl md:text-3xl text-[#c9a961] tracking-wide leading-tight">RSVP</h2>
        <HeartDivider className="!my-3" />

        {submitted ? (
          <div className="mt-4 px-4">
            <p className="font-display text-lg text-[#c9a961] italic mb-2">
              Thank you, {name}
            </p>
            <p className="font-serif text-xs text-[#d4a574]/80 leading-relaxed">
              {response === "yes"
                ? "We can't wait to celebrate this magical day with you."
                : "You will be missed. Thank you for letting us know."}
            </p>
          </div>
        ) : (
          <>
            <p className="font-serif text-xs text-[#d4a574] mt-2 mb-4 italic tracking-wide">
              Will you be attending?
            </p>

            <div className="w-full max-w-[250px] space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#0a0e2a]/70 border border-[#c9a961]/50 rounded-full px-4 py-2.5 text-center text-[#c9a961] placeholder:text-[#c9a961]/40 focus:outline-none focus:border-[#c9a961] transition-colors font-serif text-xs tracking-wide"
              />

              <div className="flex items-center gap-3 bg-[#0a0e2a]/70 border border-[#c9a961]/50 rounded-full px-4 py-2.5">
                <label className="text-[9px] uppercase tracking-[0.22em] text-[#c9a961]/70 shrink-0">
                  Guests
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value) || 1)}
                  className="min-w-0 flex-1 bg-transparent text-right text-[#c9a961] focus:outline-none font-serif text-xs"
                />
              </div>

              <textarea
                placeholder="Message (optional)"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-none bg-[#0a0e2a]/70 border border-[#c9a961]/50 rounded-2xl px-4 py-3 text-[#c9a961] placeholder:text-[#c9a961]/40 focus:outline-none focus:border-[#c9a961] transition-colors font-serif text-xs tracking-wide"
              />

              <button
                type="button"
                onClick={() => void handleSubmit("yes")}
                disabled={!name.trim() || saving}
                className="w-full py-2.5 rounded-full bg-gradient-to-b from-[#d4a574] to-[#b8895a] text-[#0a0e2a] font-medium tracking-[0.2em] text-[10px] uppercase hover:from-[#dcb284] hover:to-[#c4956a] transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_18px_rgba(212,165,116,0.3)]"
              >
                {saving ? "Submitting..." : "Yes, I'll be there"}
              </button>

              <button
                type="button"
                onClick={() => void handleSubmit("no")}
                disabled={!name.trim() || saving}
                className="w-full py-2.5 rounded-full border border-[#c9a961]/60 text-[#c9a961] font-medium tracking-[0.2em] text-[10px] uppercase hover:bg-[#c9a961]/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Sorry, can't make it
              </button>

              {error && (
                <p className="text-[10px] uppercase tracking-[0.1em] text-[#d4a574]/80">
                  {error}
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </CardFrame>
  );
}

