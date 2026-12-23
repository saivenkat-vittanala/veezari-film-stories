import award from "@/assets/award.png.asset.json";
import heroBg from "@/assets/hero-bg.webp.asset.json";
import logo from "@/assets/logo.png.asset.json";
import meerSpb from "@/assets/meer-abdulla-spb.png.asset.json";
import p28 from "@/assets/photo-28-pm.jpg.asset.json";
import p29 from "@/assets/photo-29-pm.jpg.asset.json";
import p30a from "@/assets/photo-30-pm-1.jpg.asset.json";
import p30 from "@/assets/photo-30-pm.jpg.asset.json";
import p31 from "@/assets/photo-31-pm.jpg.asset.json";
import p32a from "@/assets/photo-32-pm-1.jpg.asset.json";
import p32 from "@/assets/photo-32-pm.jpg.asset.json";
import p33 from "@/assets/photo-33-pm.jpg.asset.json";
import p34 from "@/assets/photo-34-pm.jpg.asset.json";
import p35a from "@/assets/photo-35-pm-1.jpg.asset.json";
import p35 from "@/assets/photo-35-pm.jpg.asset.json";
import story4 from "@/assets/story-4.jpg.asset.json";

export const images = {
  logo: logo.url,
  heroBg: heroBg.url,
  meerSpb: meerSpb.url,
  award: award.url,
  clipSakshi: p30.url,
  awardOnStage: p34.url,
  memento: p35a.url,
  speakingOnStage: p35.url,
  eventPhoto: story4.url,
};

export const pressGallery = [
  { src: p35.url, alt: "Meer Abdulla speaking on stage at a felicitation event" },
  { src: p35a.url, alt: "Memento presented to Meer Abdulla" },
  { src: p34.url, alt: "Meer Abdulla receiving an award on stage" },
  { src: p33.url, alt: "News clipping about Padamati Sandhya Ragam 2" },
  { src: p32.url, alt: "News clipping about the Padamati Sandhya Ragam sequel" },
  { src: p32a.url, alt: "Visakha Udayam news page, 12 March" },
  { src: p31.url, alt: "Eenadu news clipping about Padamati Sandhya Ragam 2" },
  { src: p30.url, alt: "Sakshi news clipping about the Padamati Sandhya Ragam 2 film" },
  { src: p30a.url, alt: "ABN Andhra Jyothi news clipping, 12 March 2024" },
  { src: p29.url, alt: "News clipping of Meer Abdulla speaking to the press" },
  { src: p28.url, alt: "Invitation to aspiring film artists for Padamati Sandhya Ragam 2" },
];

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/our-portfolio", label: "Portfolio" },
  { to: "/blogs", label: "Videos" },
  { to: "/contact-us", label: "Contact Us" },
] as const;

export const contact = {
  person: "Meer Abdulla, Film Maker",
  emails: ["MeerAbdulla@VeeZariFilms.com", "VeeZariFilms@gmail.com", "MeerAbdulla@veezari-inc.com"],
  phones: [
    { label: "USA", display: "+1 240 381 1984", href: "tel:+12403811984" },
    { label: "India", display: "+91 89192 49634", href: "tel:+918919249634" },
  ],
  location: "Hyderabad, India",
};

export const stats = [
  { value: "18+", label: "Projects completed" },
  { value: "10+", label: "Years of experience" },
  { value: "30+", label: "International awards" },
  { value: "3", label: "Feature films" },
];

export const homeVideos = [
  "7z_ITutqFXM",
  "rx8CDWQDJgk",
  "LFeUh-1mdrI",
  "Z0SfEIfGSb0",
  "mH32WmjGQWo",
  "5W7GO9cjtck",
];

export const allVideos = [
  "7z_ITutqFXM",
  "rx8CDWQDJgk",
  "LFeUh-1mdrI",
  "NNEzIuVSCWo",
  "mH32WmjGQWo",
  "Z0SfEIfGSb0",
  "5W7GO9cjtck",
  "6FZEFRFUV68",
  "89X1oY67wv4",
  "tR8yT8SFP4Q",
  "oWxE1NmQGuk",
];

export const projects = [
  {
    short: "PSR",
    title: "Padamati Sandhya Ragam",
    note: "Shot entirely in the US and released in India in 1987. Filmfare's Best Telugu Film of the Year (1987).",
  },
  {
    short: "MSR",
    title: "Maro Sandhya Ragam",
    note: "The sequel to Padamati Sandhya Ragam, currently in production.",
  },
  { short: "Ramayan", title: "Ramayan", note: "" },
  { short: "Vishwam Vande", title: "Vishwam Vande", note: "" },
  { short: "Vedam Naadam", title: "Vedam Naadam", note: "" },
];
