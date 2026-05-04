import couplePortrait from "../assets/images/couple-portrait.png";
import gallery1 from "../assets/images/gallery-1.png";
import gallery2 from "../assets/images/gallery-2.png";
import gallery3 from "../assets/images/gallery-3.png";
import gallery4 from "../assets/images/gallery-4.png";
import darkMap from "../assets/images/dark-map.png";
import lanternBackdrop from "../assets/images/lantern-backdrop.png";
import type { InvitationContent } from "../types/invitation";

export const invitationData: InvitationContent = {
  couple: {
    bride: "Aman Khan",
    groom: "Ameera Rahmat",
    initials: "A&A",
  },
  date: {
    iso: "2028-12-25T00:00:00Z",
    display: "25 | DEC | 2028",
    day: "MONDAY",
  },
  venue: {
    name: "Dream Raza Palace",
    location: "Hazaribagh, India",
    mapLink:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3645.3270658135534!2d85.35205617512278!3d23.984224978511598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f49eaa334fc9ef%3A0xf9064ea5f76e7482!2sAnsari%20Rd%2C%20Muslim%20Mohalla%2C%20Hazaribagh%2C%20Jharkhand%20825301%2C%20India!5e0!3m2!1sen!2sus!4v1777311211582!5m2!1sen!2sus",
  },
  story: "Two hearts, one love story. Our journey began with a simple hello and turned into a forever.",
  events: [
    {
      id: "nikah",
      name: "Nikah",
      time: "10:00 AM",
      icon: "mosque",
    },
    {
      id: "reception",
      name: "Reception",
      time: "07:00 PM",
      icon: "building",
    },
    {
      id: "venue",
      name: "Venue",
      location: "Dream Garden Palace, India",
      icon: "pin",
    },
  ],
  gallery: [
    { id: 1, src: gallery1, alt: "Couple portrait 1" },
    { id: 2, src: gallery2, alt: "Hands close up" },
    { id: 3, src: gallery3, alt: "Garden walk" },
    { id: 4, src: gallery4, alt: "Silhouette" },
  ],
  messages: [
    { id: 1, name: "Ayesha", text: "Wishing you both a lifetime of happiness from sidreya team!", initial: "A" },
    { id: 2, name: "Hamza", text: "Can't wait to celebrate with you from sidreya team!", initial: "H" },
    { id: 3, name: "Ali & Family", text: "Lots of love and dua's for your beautiful journey from sidreya team!", initial: "A" },
  ],
  thankYouMessage: "We can't wait to celebrate with you!",
  musicUrl: "",
  assets: {
    couplePortrait,
    darkMap,
    lanternBackdrop,
  },
};

const cloneInvitationData = (value: InvitationContent): InvitationContent =>
  JSON.parse(JSON.stringify(value)) as InvitationContent;

export const staticInvitationData: InvitationContent = cloneInvitationData(invitationData);

export const applyInvitationData = (next: InvitationContent) => {
  const cloned = cloneInvitationData(next);
  const current = invitationData as Record<string, unknown>;

  Object.keys(current).forEach((key) => {
    delete current[key];
  });

  Object.assign(invitationData, cloned);
};

export type InvitationData = InvitationContent;

