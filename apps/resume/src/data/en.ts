import type { Content } from "./content";

export const en: Content = {
  meta: {
    title: "Wayne Hong — Senior Manager · AI Application Engineering",
    description:
      "Architect. Build. Deliver. Wayne turns complex AI capabilities into usable desktop and web applications, combining end-to-end architecture, hands-on engineering and technical leadership.",
  },
  header: {
    skipLink: "Skip to content",
    navLabel: "Main navigation",
    links: [
      { id: "expertise", title: "About me" },
      { id: "work", title: "Projects" },
      { id: "journey", title: "Career journey" },
      { id: "credentials", title: "In-house patent applications" },
    ],
    menuOpen: "Menu",
    menuClose: "Close",
    language: "Language",
  },
  hero: {
    eyebrow: "Senior Manager · AI Application Engineering",
    degree: ["Graduate Institute of Automation and Control"],
    school: ["National Taiwan University", "of Science and Technology"],
    emailLabel: "Email",
    locationLabel: "Location",
    portraitAlt: "Wayne Hong",
    tagline: ["Architect", "Build", "Deliver"],
    scrollCue: "SCROLL TO EXPLORE",
  },
  expertise: {
    eyebrow: "About me",
    about: [
      "Independently delivers projects end to end, from UI/UX design, frontend and backend development, and API integration to CI/CD, packaging, and deployment. Uses AI coding assistants and builds internal tools to improve team efficiency.",
      "Creative, positive, approachable team player and clear communicator; works closely with designers, PMs and engineers and has led a team of 4–6 engineers as a Tech Lead.",
      "Represented the department at Intel DevCup 2022 and won an Honorable Mention.",
    ],
    evidence: [
      { title: "Professional experience", text: "7 years of experience developing AI application software" },
      { title: "Team lead", text: "Led a 4–6 person development team as team lead" },
      { title: "Excellent performance", text: "Received an Excellent performance rating in both 2023 and 2024" },
    ],
    toolkit: "My skills",
    skillGroups: [
      {
        title: "Build across the stack",
        description: "From interface to data layer.",
      },
      {
        title: "Ship desktop experiences",
        description: "Bring products to the desktop.",
      },
      {
        title: "Connect AI to the workflow",
        description: "Turn model capabilities into useful interactions.",
      },
      {
        title: "Design & prototype",
        description: "From interface design to rapid prototypes.",
      },
      {
        title: "Collaborate & deliver",
        description: "Make the development process work better.",
      },
      {
        title: "AI-assisted development",
        description: "Accelerate delivery with AI coding assistants.",
      },
    ],
  },
  work: {
    eyebrow: "Projects",
    labels: {
      challenge: "THE CHALLENGE",
      role: "MY ROLE & APPROACH",
      outcome: "THE OUTCOME",
    },
    tagsLabel: "Project responsibilities",
    carousel: { slide: "Image" },
    projects: [
      {
        number: "01",
        name: "AISDetector",
        period: "2022 – Present",
        headline: "AI-powered signal processing software",
        challenge:
          "Bring large-scale signal processing, AI inference and result review into a usable desktop application.",
        approach:
          "Architected the application from scratch, independently owning the database schema, backend services, frontend and desktop packaging. Designed the complete UI/UX in Figma and integrated LLM-driven app control, guided workflows and automated result interpretation.",
        outcome:
          "Reduced operation steps and manual review time. Built signal visualization and inference review workflows, integrated AI services and optimized large-scale data processing.",
        responsibilities: [
          "System architecture",
          "LLM integration",
          "Signal visualization",
          "UI/UX design",
        ],
        shots: [
          {
            alt: "AISDetector startup screen",
          },
          {
            alt: "AISDetector workflow editor showing connected processing and AI model nodes",
          },
          {
            alt: "AISDetector validation view with threshold settings, model metrics, a result table and spectrograms",
          },
        ],
      },
      {
        number: "03",
        name: "AISVision",
        period: "2020 – Present",
        headline: "AI-powered image recognition software",
        challenge:
          "Make AI image recognition results usable within an interactive application.",
        approach:
          "Developed the application from the ground up with designers, PMs and engineers. Independently built its complex image annotation features and workflow.",
        outcome:
          "Integrated AI services and inference result visualization with the annotation workflow.",
        responsibilities: [
          "Image annotation",
          "AI service integration",
          "Result visualization",
        ],
        shots: [
          {
            alt: "AISVision project page with a project list and project type selection",
          },
          {
            alt: "AISVision verifier comparing ground truth and prediction images",
          },
        ],
      },
      {
        number: "02",
        name: "AISVision 365",
        period: "2024 – Present",
        headline: "Cloud-based web version of AISVision",
        challenge:
          "Bring AISVision to the web with the sophisticated annotation interactions that image recognition workflows demand.",
        approach:
          "Led 4–6 engineers as Tech Lead, coordinating with designers and PMs. Personally implemented core annotation features: coordinate transforms, polygon editing, batch operations, undo/redo, AI-generated annotation correction and tool state management.",
        outcome:
          "Delivered core annotation capabilities and complex editing interactions for the cloud-based web version of AISVision, alongside hands-on technical leadership.",
        responsibilities: [
          "Tech Lead · 4–6 engineers",
          "Annotation workflows",
          "Complex interactions",
          "Cross-functional delivery",
        ],
        shots: [
          {
            alt: "AISVision 365 project list page",
          },
          {
            alt: "AISVision 365 image labeler with a category list, annotation toolbar and image list",
          },
        ],
      },
      {
        number: "04",
        name: "Dongle Burner",
        period: "2022 – Present",
        headline: "Internal tool for updating Dongle devices",
        challenge:
          "Replace a legacy Dongle device update tool with a redesigned application.",
        approach:
          "Independently owned the rebuild: UI/UX design, development, CI/CD and release.",
        outcome: "Used by R&D, QA, customer service and repair teams.",
        responsibilities: ["UI/UX design", "Development", "CI/CD & release"],
        shots: [
          {
            alt: "Dongle Burner main window with a product list, serial number input and burn log panel",
          },
          {
            alt: "Dongle Burner showing the burning-in-progress dialog",
          },
        ],
      },
    ],
  },
  journey: {
    eyebrow: "Career journey",
    tenure: "Nov 2019 — Present",
    currentLabel: "CURRENT CHAPTER",
    career: [
      { iso: "2019-11", date: "Nov 2019", title: "Engineer" },
      { iso: "2022-05", date: "May 2022", title: "Senior Engineer" },
      { iso: "2023-07", date: "Jul 2023", title: "Specialist" },
      { iso: "2026-08", date: "Aug 2026", title: "Senior Manager" },
    ],
  },
  credentials: {
    eyebrow: "In-house patent applications",
    leadEyebrow: "PATENT APPLICATION / LEAD INVENTOR",
    contributorEyebrow: "PATENT APPLICATIONS / CONTRIBUTOR",
    leadPatent: "Recording AI Software Operation Behavior via Recursive Capture and a Unified Interface",
    patents: [
      "Smart Checkout Assistance System for Small and Medium-Sized Retail Stores",
      "Log Analysis Tool for AI Collaboration Software",
      "Transformer-based 3D Surface Reconstruction Method",
      "Smart Warehouse Space Optimization Assistance System",
    ],
    patentNote: "Application contributions; no granted status is claimed.",
  },
  contact: {
    heading: { lines: ["Have a complex", "challenge?"], accent: "Let’s build." },
    text: "I’m excited to join your team, and I’m confident my professional experience can bring real change and results inside the organization.",
    tagline: "Architect · Build · Deliver",
    backToTop: "BACK TO TOP ↑",
  },
};
