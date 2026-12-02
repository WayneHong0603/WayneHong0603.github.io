// Language-neutral resume data. Translated copy lives in content.ts.
export const profile = {
  name: "Wayne Hong",
  email: "Wayne_Hong@asus.com",
  location: "TPE HQ BU-DIT",
  links: {
    devcup: "https://unikoshardware.com/2022/12/2022-intel-devcup-openvino-pr.html",
  },
  icons: {
    years: `${import.meta.env.BASE_URL}icons/brain.webp`,
    led: `${import.meta.env.BASE_URL}icons/team.webp`,
    rating: `${import.meta.env.BASE_URL}icons/trophy.webp`,
  },
  portrait: `${import.meta.env.BASE_URL}wayne.jpg`,
  resume: `${import.meta.env.BASE_URL}Wayne-Resume.pdf`,
};

// Same order as skillGroups in each locale.
export const skillSets = [
  [
    "C#",
    "Python",
    "JavaScript",
    "TypeScript",
    "HTML / CSS",
    "Vue",
    "FastAPI",
    "PostgreSQL",
  ],
  [".NET", "WPF", "Electron", "WinForms", "Qt", "PyQt", "PySide"],
  [
    "LLM APIs",
    "Prompt Engineering",
    "Function Calling",
    "AI Inference Services",
    "AI Result Visualization",
    "Image Annotation Tool Development",
  ],
  ["Figma", "Figma Make"],
  ["Git", "GitLab", "GitLab CI", "Jenkins", "Git Flow"],
  ["Claude Code", "Codex"],
];

const asset = (name: string) => `${import.meta.env.BASE_URL}projects/${name}`;
const shot = (name: string, width: number, height: number) => ({
  src: asset(name),
  width,
  height,
});

// Keyed by project number. Ratio is width / height of the viewer frame.
export const projectMedia: Record<
  string,
  {
    logo: string;
    ratio: number;
    shots: { src: string; width: number; height: number }[];
  }
> = {
  "01": {
    logo: asset("logo-aisdetector.webp"),
    ratio: 1400 / 752,
    shots: [
      shot("aisdetector-splash.webp", 640, 480),
      shot("aisdetector-workflow.webp", 1400, 752),
      shot("aisdetector-validation.webp", 1400, 752),
    ],
  },
  "02": {
    logo: asset("logo-aisvision.webp"),
    ratio: 1400 / 666,
    shots: [
      shot("aisvision365-projects.webp", 1400, 666),
      shot("aisvision365-labeler.webp", 1400, 665),
    ],
  },
  "03": {
    logo: asset("logo-aisvision.webp"),
    ratio: 1,
    shots: [
      shot("aisvision-list.webp", 800, 800),
      shot("aisvision-verifier.webp", 800, 800),
    ],
  },
  "04": {
    logo: asset("logo-dongle-burner.webp"),
    ratio: 1400 / 758,
    shots: [
      shot("dongle-main.webp", 1400, 758),
      shot("dongle-burning.webp", 1400, 758),
    ],
  },
};
