import type { InvitationContent, InvitationMessage } from "../types/invitation";
import { staticInvitationData } from "../data/invitation";

const safeString = (value: unknown, fallback = ""): string => {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? value : fallback;
};

const asArray = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

const isLegacyAssetPath = (value: string): boolean =>
  value.startsWith("/test/") ||
  /^\/assets\/(?:avatar_[123]|garden_archway|couple_story|chandelier|gallery_[1-4]|floral_corner|bouquet)\.(?:png|jpe?g)$/i.test(
    value,
  );

const normalizeAvatarUrl = (value: unknown): string | undefined => {
  const avatar = safeString(value, "");
  if (!avatar) return undefined;
  return /^(https?:|data:|blob:)/i.test(avatar) ? avatar : undefined;
};

const resolveImageUrl = (value: unknown, fallback: string): string => {
  const raw = safeString(value, "");
  if (!raw) return fallback;
  if (/^(https?:|data:|blob:)/i.test(raw)) return raw;
  if (isLegacyAssetPath(raw)) return fallback;
  return raw;
};

const resolveDateString = (value: unknown, fallback: string): string => {
  if (typeof value === "string") {
    return value;
  }

  if (value && typeof value === "object") {
    const candidate = value as Record<string, unknown>;
    return safeString(candidate.full ?? candidate.targetDate ?? candidate.iso ?? candidate.value, fallback);
  }

  return fallback;
};

const splitCoupleNames = (value: string): [string, string] => {
  const parts = value
    .split(/\s*(?:&|and|\+)\s*/i)
    .map((part) => part.trim())
    .filter(Boolean);

  return [parts[0] ?? "", parts[1] ?? ""];
};

const firstInitial = (value: string) => {
  const trimmed = value.trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : "G";
};

const formatDate = (rawDate: string): InvitationContent["date"] => {
  const date = new Date(`${rawDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return staticInvitationData.date;
  }

  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "short" }).toUpperCase();
  const year = String(date.getFullYear());
  const weekDay = date.toLocaleString("en-US", { weekday: "long" }).toUpperCase();

  return {
    iso: `${rawDate}T00:00:00Z`,
    display: `${day} | ${month} | ${year}`,
    day: weekDay,
  };
};

export const normalizeMessages = (value: unknown): InvitationMessage[] => {
  return asArray(value)
    .map((item, index) => {
      const message = item as Record<string, unknown>;
      const name = safeString(message.name, "Guest");
      const text = safeString(message.text ?? message.message, "");
      const avatar = normalizeAvatarUrl(message.avatar ?? message.avatar_url);
      const createdAt = safeString(message.created_at, "");

      if (!text) return null;

      return {
        id: index + 1,
        name,
        text,
        initial: firstInitial(name),
        avatar,
        created_at: createdAt || undefined,
      };
    })
    .filter(Boolean) as InvitationMessage[];
};

export const byRecent = (a: InvitationMessage, b: InvitationMessage) => {
  const da = a.created_at ? Date.parse(a.created_at) : 0;
  const db = b.created_at ? Date.parse(b.created_at) : 0;
  return db - da;
};

export const normalizeInvitationContent = (raw: unknown): InvitationContent => {
  const base = staticInvitationData;
  const source = (raw ?? {}) as Record<string, unknown>;
  const couple = (source.couple ?? {}) as Record<string, unknown>;
  const venue = (source.venue ?? {}) as Record<string, unknown>;
  const images = (source.images ?? {}) as Record<string, unknown>;

  const coupleNames = safeString(couple.names, "");
  const [parsedFirstName, parsedSecondName] = coupleNames ? splitCoupleNames(coupleNames) : ["", ""];
  const groom = safeString(couple.first ?? couple.groom ?? parsedFirstName, base.couple.groom);
  const bride = safeString(couple.second ?? couple.bride ?? parsedSecondName, base.couple.bride);
  const venueName = safeString(venue.name, base.venue.name);
  const venueLocation = safeString(venue.address ?? venue.location, base.venue.location);
  const rawDate = resolveDateString(source.date, base.date.iso.slice(0, 10));
  const nikah = safeString(venue.nikah, base.events[0]?.time ?? "10:00 AM");
  const reception = safeString(venue.reception, base.events[1]?.time ?? "07:00 PM");
  const gallery = asArray(images.gallery)
    .map((item, index) => {
      const fallback = base.gallery[index % base.gallery.length];
      const src = resolveImageUrl(item, fallback?.src ?? "");
      if (!src) return null;

      return {
        id: index + 1,
        src,
        alt: fallback?.alt ?? `Gallery image ${index + 1}`,
      };
    })
    .filter(Boolean) as InvitationContent["gallery"];
  const messages = normalizeMessages(source.messages);

  // Events: prefer explicit events array in data, otherwise fall back to venue/base
  const sourceEvents = asArray(source.events) as Record<string, unknown>[];
  const normalizedEvents = sourceEvents.length > 0
    ? sourceEvents
        .map((ev, idx) => ({
          title: safeString(ev.title ?? ev.name, base.events[idx]?.title ?? `Event ${idx + 1}`),
          time: safeString(ev.time ?? ev.when, base.events[idx]?.time ?? ""),
          icon: safeString(ev.icon, base.events[idx]?.icon ?? (idx === 0 ? "mosque" : idx === 1 ? "wine" : "mappin")),
        }))
        .filter((e) => Boolean(e.title || e.time))
    : [
        { ...base.events[0], name: "Haldi", time: nikah },
        { ...base.events[1], name: "Reception", time: reception },
        { ...base.events[2], name: "Venue", location: `${venueName}, ${venueLocation}` },
      ];

  return {
    ...base,
    couple: {
      bride,
      groom,
      initials: safeString(couple.initials ?? couple.initial, `${firstInitial(bride)}&${firstInitial(groom)}`),
    },
    date: formatDate(rawDate),
    venue: {
      name: venueName,
      location: venueLocation,
      mapLink: safeString(venue.mapsUrl ?? venue.mapLink, base.venue.mapLink),
    },
    story: safeString(source.story, base.story),
    events: normalizedEvents,
    gallery: gallery.length > 0 ? gallery : base.gallery,
    messages: messages.length > 0 ? messages : base.messages,
    thankYouMessage: safeString(source.thankYouMessage, base.thankYouMessage),
    musicUrl: safeString(source.musicUrl, base.musicUrl),
    assets: {
      couplePortrait: resolveImageUrl(images.coupleStory ?? images.couplePortrait, base.assets.couplePortrait),
      darkMap: resolveImageUrl(images.darkMap, base.assets.darkMap),
      lanternBackdrop: resolveImageUrl(images.lanternBackdrop, base.assets.lanternBackdrop),
    },
  };
};

