import { profile } from "../config/profile";

export type AnswerSource = { title: string; href: string };
type Entry = AnswerSource & { text: string; terms: string[] };
export type PortfolioAnswer = { text: string; sources: AnswerSource[]; mode: "lookup" | "model" };

const { featuredProject, experience, education, research } = profile;
const entries: Entry[] = [
  {
    title: "About Swaraj", href: "#portfolio",
    text: `${profile.name} is a ${profile.role} studying Artificial Intelligence and Data Science at ${education.school}.`,
    terms: ["swaraj", "pendhare", "about", "bio", "who", "background", "introduce"],
  },
  {
    title: "SkyLock", href: featuredProject.githubUrl,
    text: `${featuredProject.summary} The stack includes ${featuredProject.areas.join(", ")}.`,
    terms: ["skylock", "storage", "upload", "uploads", "chunk", "chunked", "folders", "filechannel", "file sharing", "self-hosted", "jwt"],
  },
  {
    title: "Selected projects", href: "#projects",
    text: `The portfolio features ${[featuredProject.name, ...profile.projects.map((project) => project.name)].join(", ")}.`,
    terms: ["projects", "portfolio", "built", "work samples", "side projects"],
  },
  ...profile.projects.map((project): Entry => ({
    title: project.name, href: project.githubUrl,
    text: `${project.summary} The stack includes ${project.areas.join(", ")}.`,
    terms: [project.name, ...project.name.split(" ").filter((word) => word.length > 4), ...project.areas, ...(project.name === "HerSafeZone" ? ["sos", "personal safety", "location sharing"] : ["off-road", "terrain", "segmentation"])],
  })),
  {
    title: "Velorithm internship", href: "#experience",
    text: `Swaraj joined ${experience.employer} as a ${experience.title} in ${experience.started}. His work includes ${experience.details.join("; ")}.`,
    terms: ["velorithm", "intern", "internship", "experience", "kitcheanao", "etl", "sqlc", "oauth", "migrations", "postgresql", "microservices", "backend work"],
  },
  {
    title: "Research Lab", href: research.githubUrl,
    text: `${research.datasetTitle} contains ${research.summary.charAt(0).toLowerCase()}${research.summary.slice(1)} The work explores ${research.topics.join(", ")}.`,
    terms: ["research", "sar", "optical", "remote sensing", "colorization", "segmentation", "masks", "dataset", "figshare", "doi", "segearth"],
  },
  {
    title: "Technical skills", href: "#skills",
    text: `Swaraj lists ${profile.technologies.join(", ")} among his technologies.`,
    terms: ["skills", "technologies", "programming languages", "tech stack", "tools", "proficient", ...profile.technologies],
  },
  {
    title: "Education", href: "#education",
    text: `Swaraj studies ${education.degree} at ${education.school} (${education.start}–${education.graduation}, expected).`,
    terms: ["education", "degree", "study", "studies", "college", "university", "vesit", "graduation", "graduate", "2027"],
  },
  {
    title: "Achievements and certificates", href: "#achievements",
    text: `His résumé lists ${profile.achievements.join(", ")}. Certificates include ${profile.certificates.join("; ")}.`,
    terms: ["achievements", "certificate", "certificates", "certification", "hackathon", "finalist", "runner-up", "nvidia", "oracle", "aws academy", "spit"],
  },
  {
    title: "Public profiles", href: "#contact",
    text: "Swaraj links to his GitHub and LinkedIn through the portfolio’s Contact section.",
    terms: ["contact", "reach", "linkedin", "github", "hire", "connect", "public profiles"],
  },
];

const normalize = (input: string) => ` ${input.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
const exactTopics = [featuredProject.name, ...profile.projects.map((project) => project.name), "velorithm", "kitcheanao", "sar", "figshare"].map(normalize);

export function findPortfolioEntries(question: string, previous = "") {
  const current = normalize(question);
  const prior = normalize(previous);
  const followUp = /\b(it|its|that|they|this|there|which stack|what stack|how about)\b/i.test(question);
  const ranked = entries.map((entry) => ({
    entry,
    score: entry.terms.reduce((sum, term) => {
      const normalized = normalize(term);
      const exact = exactTopics.includes(normalized);
      if (current.includes(normalized)) return sum + (exact ? 8 : normalized.trim().includes(" ") ? 4 : 2);
      return sum + (followUp && exact && prior.includes(normalized) ? 5 : 0);
    }, 0),
  })).sort((a, b) => b.score - a.score);

  const highest = ranked[0]?.score ?? 0;
  return ranked.filter(({ score }) => score > 0 && score >= highest * .55).slice(0, 3).map(({ entry }) => entry);
}

export function portfolioLookup(matches: Entry[]): PortfolioAnswer {
  return {
    mode: "lookup",
    text: matches.length
      ? matches.map(({ text }) => text).join("\n\n")
      : "I don’t have that detail in Swaraj’s portfolio. Ask about SkyLock, his internship, research, skills, education, or achievements.",
    sources: matches.map(({ title, href }) => ({ title, href })),
  };
}
