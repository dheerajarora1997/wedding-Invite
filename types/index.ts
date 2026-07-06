// ============================================================
// Invifest Clone — TypeScript Type Definitions
// All content is driven from data.json using these interfaces
// ============================================================

export interface SeoData {
  title: string;
  description: string;
  ogImage: string;
  ogUrl: string;
  twitterCard: string;
  keywords: string;
}

export interface ThemeColors {
  cream: string;
  cream2: string;
  cream3: string;
  sage: string;
  sageDark: string;
  sageDeep: string;
  sageLight: string;
  sagePale: string;
  sageBorder: string;
  gold: string;
  goldLight: string;
  goldPale: string;
  textDark: string;
  textMid: string;
  textLight: string;
  border: string;
}

export interface EntryGateData {
  backgroundImage: string;
  groomName: string;
  brideName: string;
  weddingDate: string;
  hintText: string;
  iconImage: string;
  particleCount: number;
}

export interface HeroData {
  godQuote: string;
  introText: string;
  groomName: string;
  brideName: string;
  groomParents: string;
  brideParents: string;
  iconImage: string;
  backgroundImage: string;
  scrollText: string;
}

export interface CountdownData {
  quote: string;
  scriptText: string;
  targetDate: string;
  displayDate: string;
  labels: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
}

export interface StoryCard {
  id: string;
  image: string;
  caption: string;
  rotation?: number;
}

export interface StoryData {
  sectionLabel: string;
  heading: string;
  description: string;
  cards: StoryCard[];
}

export interface DressCodeColor {
  color: string;
  name: string;
}

export interface EventItem {
  id: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  venueAddress: string;
  mapsUrl: string;
  backgroundImage: string;
  darkText: boolean;
  tagline: string;
  dressCode: {
    label: string;
    colors: DressCodeColor[];
    note: string;
  };
}

export interface EventsData {
  sectionLabel: string;
  heading: string;
  events: EventItem[];
}

export interface VenueData {
  sectionLabel: string;
  heading: string;
  description: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  image: string;
}

export interface RsvpData {
  sectionLabel: string;
  heading: string;
  description: string;
  fields: {
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    attendingLabel: string;
    attendingOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitText: string;
  };
  successMessage: string;
  whatsappNumber: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  sectionLabel: string;
  heading: string;
  items: FaqItem[];
}

export interface FooterData {
  message: string;
  regards: string;
  coupleNames: string;
  credit: string;
  creditLink: string;
  creditLinkText: string;
  socialLinks: SocialLink[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface MusicPlayerData {
  enabled: boolean;
  audioUrl: string;
  autoplay: boolean;
  volume: number;
}

export interface WhatsAppCtaData {
  enabled: boolean;
  phoneNumber: string;
  message: string;
  label: string;
}

export interface NavbarData {
  logo: string;
  links: NavLink[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  description: string;
  image?: string;
}

export interface TimelineData {
  sectionLabel: string;
  heading: string;
  items: TimelineItem[];
}

export interface InvifestData {
  seo: SeoData;
  theme: ThemeColors;
  entryGate: EntryGateData;
  navbar: NavbarData;
  hero: HeroData;
  countdown: CountdownData;
  story: StoryData;
  events: EventsData;
  venue: VenueData;
  rsvp: RsvpData;
  faq: FaqData;
  footer: FooterData;
  music: MusicPlayerData;
  whatsapp: WhatsAppCtaData;
  timeline: TimelineData;
}
