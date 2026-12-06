export type Project = {
  id: number;
  slug: string;
  name: string;
  company: string;
  year: string;
  /** Short pitch, used on the carousel card and as the page summary. */
  description: string;
  /** Your role on the project. */
  role: string;
  /** Bullet points of what you did on the project. */
  whatIDid: string[];
  /** Extra screenshots shown on the detail page. The cover `image` is separate. */
  screenshots: string[];
  liveUrl: string;
  repoUrl: string;
  results: string[];
  /** Cover image. */
  image: string;
};

// TODO(content): fill in role, whatIDid, screenshots, liveUrl, repoUrl and
// results for each project. Sections with no data are hidden automatically,
// so partial entries are safe.
export const projects: Project[] = [
  {
    id: 1,
    slug: "formo",
    name: "Formo Platform",
    company: "Formo",
    year: "2026",
    description: "Self hosted Email platform for developers and Business owners",
    image: "/assets/projects/formo.webp",
    role: "Developer",
    whatIDid: ["Implemented Frontend (UI/UX)", "Project Analysis", "Deployments"],
    screenshots: [],
    liveUrl: "https://tryformo.tech",
    repoUrl: "https://github.com/ndangaheritier",
    results: ["In-production"],
  },
  {
    id: 2,
    slug: "alumni",
    name: "Alumini Platform",
    company: "Alumni & Students",
    year: "2026",
    description: "Platform that let's alumni, students and employee communicate",
    image: "/assets/projects/alumni.png",
    role: "Developer",
    whatIDid: ["Tailwindcss"],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
    results: [],
  },
  {
    id: 3,
    slug: "smart-round-clinic",
    name: "Smart Round Clinic",
    company: "Miniroot",
    year: "2026",
    description: "Clinic management with patient records and appointments.",
    image: "/assets/projects/smart-round-clinic.png",
    role: "",
    whatIDid: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
    results: [],
  },
  {
    id: 4,
    slug: "urembohub",
    name: "UremboHub",
    company: "Miniroot",
    year: "2026",
    description: "Platform for finding and requesting everyday services.",
    image: "/assets/projects/urembohub.png",
    role: "",
    whatIDid: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
    results: [],
  },
  {
    id: 5,
    slug: "tujyane",
    name: "Tujyane Travels",
    company: "Tujyane",
    year: "2025",
    description: "Travel booking experience built for easy trip planning.",
    image: "/assets/projects/tujyane.png",
    role: "",
    whatIDid: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
    results: [],
  },
  {
    id: 6,
    slug: "orvantis",
    name: "Orvantis Digital",
    company: "Orvantis Digital",
    year: "2026",
    description: "Company website for a digital services studio.",
    image: "/assets/projects/orvantis.png",
    role: "",
    whatIDid: [],
    screenshots: [],
    liveUrl: "",
    repoUrl: "",
    results: [],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
