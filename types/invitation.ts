export type InvitationMessage = {
  id: number;
  name: string;
  text: string;
  initial: string;
  avatar?: string;
  created_at?: string;
};

export type InvitationGalleryImage = {
  id: number;
  src: string;
  alt: string;
};

export type InvitationEvent = {
  id: string;
  name: string;
  time?: string;
  location?: string;
  icon: string;
};

export type InvitationContent = {
  couple: {
    bride: string;
    groom: string;
    initials: string;
  };
  date: {
    iso: string;
    display: string;
    day: string;
  };
  venue: {
    name: string;
    location: string;
    mapLink: string;
  };
  story: string;
  events: InvitationEvent[];
  gallery: InvitationGalleryImage[];
  messages: InvitationMessage[];
  thankYouMessage: string;
  musicUrl: string;
  assets: {
    couplePortrait: string;
    darkMap: string;
    lanternBackdrop: string;
  };
};

export type InvitationRow = {
  id: string;
  title: string;
  public_slug: string | null;
  invitation_data: unknown;
  is_published: boolean;
  template_id: string | null;
};

export type RsvpPayload = {
  invitation_id: string;
  name: string;
  attending: boolean;
  guests_count: number;
  message: string | null;
};

export type GuestMessagePayload = {
  invitation_id: string;
  name: string;
  message: string;
  avatar_url?: string | null;
};

