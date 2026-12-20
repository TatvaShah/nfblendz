import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "NFBLENDZ Barbershop",
  shortName: "NFBLENDZ",
  tagline: "Fades, tapers, beard fades and lineups at a Pickering barbershop, with house calls available.",
  category: "Barbershop",
  schemaType: "BarberShop",
  area: "Pickering, ON",
  siteUrl: "https://nfblendz-ca.vercel.app",

  theme: {
    preset: "barber-bold",
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Barbershop in Pickering",
    headline: "Clean fades, sharp tapers",
    subhead: "NFBLENDZ Barbershop in Pickering cuts low tapers, mid tapers, mid fades, beard fades and mullets. Book online or send a DM, and DM or contact us for urgent cuts and house calls.",
    primaryCta: { label: "Book now", href: "https://nfblendz.setmore.com" },
    images: [
      { src: "/images/post-2.jpg", alt: "Low taper with an Italian beard fade", width: 720, height: 1280 },
      { src: "/images/post-7.jpg", alt: "Mid fade with a beard", width: 640, height: 1136 },
      { src: "/images/post-4.jpg", alt: "Mid low taper fade on curly hair", width: 1179, height: 2096 },
    ],
    secondaryCta: { label: "See the cuts", href: "#gallery" },
  },

  highlights: [
    "Fades and tapers",
    "Beard fades",
    "Pickering, Ontario",
    "House calls",
    "Cash and e transfer accepted",
  ],

  about: {
    title: "Fresh cuts in Pickering",
    body: [
      "NFBLENDZ Barbershop is a barbershop in Pickering, Ontario, cutting clean low tapers, mid tapers, mid fades, beard fades and low taper mullets.",
      "Book your appointment online or send a DM. For urgent cuts and house calls, DM or contact us. Cash and e transfer are accepted.",
    ],
    image: { src: "/images/post-5.jpg", alt: "Low taper fade", width: 720, height: 1280 },
  },

  menu: {
    label: "Services",
    title: "Cuts and services",
    variant: "list",
    showPrices: false,
    priceNote: "Book online or send a DM to ask about services and prices.",
    groups: [
      {
        title: "Cuts",
        items: [
          { name: "Haircuts", description: "Clean fades and tapers." },
          { name: "Low taper and mid taper fades", description: "Sharp, blended taper fades." },
          { name: "Mid fades", description: "Crisp mid fades." },
          { name: "Low taper mullet", description: "A modern low taper mullet." },
          { name: "Beard fades", description: "Including the Italian beard fade." },
        ],
      },
      {
        title: "More",
        items: [
          { name: "House calls", description: "DM or contact us for urgent cuts and house calls." },
        ],
      },
    ],
    footnote: "Cash and e transfer accepted.",
  },

  gallery: {
    title: "Recent cuts",
    items: [
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "Low taper mullet", caption: "Low taper mullet", href: "https://www.instagram.com/p/DgbaUl4xOb9/" },
      { src: "/images/post-2.jpg", width: 720, height: 1280, alt: "Low taper with Italian beard fade", caption: "Low taper with beard fade", href: "https://www.instagram.com/p/DgOcnFKxu0p/" },
      { src: "/images/post-3.jpg", width: 720, height: 1280, alt: "Mid taper fade", caption: "Mid taper fade", href: "https://www.instagram.com/p/DgBzHXYR-mC/" },
      { src: "/images/post-4.jpg", width: 1179, height: 2096, alt: "Mid low taper fade", caption: "Mid low taper fade", href: "https://www.instagram.com/p/Df-ekn9hZKN/" },
      { src: "/images/post-5.jpg", width: 720, height: 1280, alt: "Low taper fade", caption: "Low taper fade", href: "https://www.instagram.com/p/DfqW1zBxMlG/" },
      { src: "/images/post-6.jpg", width: 640, height: 1136, alt: "Mid fade", caption: "Mid fade", href: "https://www.instagram.com/p/Deu1wqqxNdq/" },
      { src: "/images/post-7.jpg", width: 640, height: 1136, alt: "Mid fade with a beard", caption: "Mid fade", href: "https://www.instagram.com/p/DeaavpgRsNU/" },
      { src: "/images/post-8.jpg", width: 1170, height: 2080, alt: "Faded cut", caption: "Fade", href: "https://www.instagram.com/p/DdCthsCRGtZ/" },
      { src: "/images/post-9.jpg", width: 720, height: 1280, alt: "Low drop fade", caption: "Low drop fade", href: "https://www.instagram.com/p/DbCX17sxsu4/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "nfblendz",
    embeds: ["https://www.instagram.com/p/DgbaUl4xOb9/", "https://www.instagram.com/p/DgOcnFKxu0p/", "https://www.instagram.com/p/Df-ekn9hZKN/"],
  },

  order: {
    label: "How to book",
    title: "Book your cut",
    intro: "Book your appointment online or send a DM. For urgent cuts and house calls, DM or contact us.",
    headerCtaLabel: "Book",
    dmMessage: "Hi NFBLENDZ! I would like to book an appointment.\nPreferred date and time:\nCut:",
    links: [
      { label: "Book now", href: "https://nfblendz.setmore.com" },
      { label: "DM to book", href: "https://ig.me/m/nfblendz" },
    ],
    note: "Pickering, Ontario. Cash and e transfer accepted.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Book online or send a DM to book your appointment." },
    { q: "Do you do house calls?", a: "Yes. DM or contact us for urgent cuts and house calls." },
    { q: "How can I pay?", a: "Cash and e transfer are accepted." },
    { q: "Where are you located?", a: "Pickering, Ontario." },
  ],

  contact: {
    title: "Contact",
    area: "Pickering, ON",
    socials: [
    ],
  },

  seo: {
    title: "NFBLENDZ Barbershop | Fades and tapers in Pickering",
    description: "Pickering barbershop for low tapers, mid tapers, mid fades, beard fades and mullets. Book online or DM, with house calls available.",
    keywords: ["Pickering barbershop", "barber Pickering", "taper fade Pickering", "beard fade Pickering"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
