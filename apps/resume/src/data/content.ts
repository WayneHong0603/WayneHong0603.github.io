import { en } from "./en";
import { zhHant } from "./zh-Hant";

export type Locale = "en" | "zh-Hant";

export const localeOptions: { id: Locale; label: string; name: string }[] = [
  { id: "en", label: "EN", name: "English" },
  { id: "zh-Hant", label: "繁中", name: "繁體中文" },
];

// Image labels per language; the files themselves live in resume.ts.
export interface ProjectShot {
  alt: string;
}

export interface Project {
  number: string;
  name: string;
  period: string;
  headline?: string;
  challenge: string;
  approach: string;
  outcome: string;
  responsibilities: string[];
  shots: ProjectShot[];
}

export interface Content {
  meta: { title: string; description: string };
  header: {
    skipLink: string;
    navLabel: string;
    links: { id: string; title: string }[];
    menuOpen: string;
    menuClose: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    degree: string[];
    school: string[];
    emailLabel: string;
    locationLabel: string;
    portraitAlt: string;
    tagline: [string, string, string];
    scrollCue: string;
  };
  expertise: {
    eyebrow: string;
    about: string[];
    evidence: { title: string; text: string }[];
    toolkit: string;
    skillGroups: { title: string; description: string }[];
  };
  work: {
    eyebrow: string;
    labels: { challenge: string; role: string; outcome: string };
    tagsLabel: string;
    carousel: { slide: string };
    projects: Project[];
  };
  journey: {
    eyebrow: string;
    tenure: string;
    currentLabel: string;
    career: { iso: string; date: string; title: string }[];
  };
  credentials: {
    eyebrow: string;
    leadEyebrow: string;
    contributorEyebrow: string;
    leadPatent: string;
    patents: string[];
    patentNote: string;
  };
  contact: {
    heading: { lines: string[]; accent: string };
    text: string;
    tagline: string;
    backToTop: string;
  };
}

export const content: Record<Locale, Content> = { en, "zh-Hant": zhHant };
