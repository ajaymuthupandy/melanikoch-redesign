export const email = "melani@melanikoch.com";
export const siteUrl = "https://www.melanikoch.com";

// Optional booking page (Calendly, TidyCal, ...). When set, every sign-up / enquiry button opens it
// instead of the visitor's email app.
export const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || undefined;

export const mailto = (subject: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    `Hi Melani,\n\nI'd love to know more about ${subject}.\n\n`,
  )}`;

export const contactHref = (subject: string) => bookingUrl ?? mailto(subject);

export const nav = [
  { label: "Home", href: "#top" },
  { label: "Reiki Trainings", href: "#reiki" },
  { label: "Work with me 1:1", href: "#offerings" },
  { label: "Feminine Mysteries", href: "#journey" },
  { label: "Meet Melani", href: "#about" },
];

// `end` is the last day of the course (YYYY-MM-DD); a course disappears from the hero the day after.
export const courseDates = [
  { date: "Oct 26", end: "2026-10-26", detail: "Special 1-day Reiki course" },
  { date: "Nov 18–19", end: "2026-11-19", detail: "Ubud, Bali · only 5 spots left" },
];

export const reikiLevels = [
  // U+2060 word joiner keeps "self-healing" from breaking at the hyphen
  { name: "Level 1", detail: "First attunement · Reiki for your own self-⁠healing" },
  { name: "Level 2", detail: "Second attunement · offer healings, in person & at a distance" },
  { name: "Reiki Master", detail: "Master attunement · deepen your practice & guidance" },
];

export type Offering = {
  id: string;
  title: string;
  format: string;
  text: string;
  tone: "tint" | "teal" | "wine";
};

export const offerings: Offering[] = [
  {
    id: "reiki-healing",
    title: "Reiki Healing",
    format: "In-person or online",
    text: "Full body-mind balancing for your physical, energetic, emotional and spiritual bodies.",
    tone: "tint",
  },
  {
    id: "reiki-mentorship",
    title: "Reiki Mentorship",
    format: "Online",
    text: "Build your Reiki practice, attract aligned clients and share your gifts with confidence.",
    tone: "teal",
  },
  {
    id: "magnetic-woman",
    title: "Magnetic Woman",
    format: "1:1 Coaching & Energywork",
    text: "Reconnect to your expression, confidence, sensuality and inner power.",
    tone: "tint",
  },
  {
    id: "aligned-love",
    title: "Attracting Aligned Love",
    format: "1:1 Coaching & Energywork",
    text: "Step into a new standard in love and become available for a relationship that reflects who you are now.",
    tone: "wine",
  },
];

export const stats = [
  { value: "4,500+", label: "Clients guided" },
  { value: "Reiki Master", label: "& Feminine Energy Coach" },
  { value: "DE · EN", label: "Sessions in German & English" },
];

export const social = [
  { label: "Email", href: `mailto:${email}`, icon: "email" },
  { label: "Facebook", href: "https://www.facebook.com/melanikochhealings", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/iammelanikoch", icon: "instagram" },
] as const;

export const footerLinks = [
  { label: "Coaching", href: "#magnetic-woman" },
  { label: "Online Reiki Healing", href: "#reiki-healing" },
  { label: "Contact Me", href: `mailto:${email}` },
  { label: "Privacy Policy", href: "https://www.melanikoch.com/privacy-policy" },
];
