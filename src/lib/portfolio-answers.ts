import { certificates, internshipLetters } from "../config/credentials";
import { profile } from "../config/profile";
import { projects } from "../config/projects";

export type AnswerSource = { title: string; href: string };
type Entry = AnswerSource & { text: string; short?: string; terms: string[]; aliases?: string[]; related?: AnswerSource[] };
export type PortfolioAnswer = { text: string; sources: AnswerSource[]; mode: "lookup" | "model" };
export type ChatMessage = { role: "user" | "assistant"; content: string };
export type ChatEvent = { type: "delta"; text: string } | { type: "done"; answer: PortfolioAnswer };

const { experience, education, research } = profile;
const projectNames = projects.map(({ name }) => name).join(", ");
const projectTerms: Record<string, string[]> = {
  skylock: ["cloud storage", "upload", "uploads", "chunked", "chunks", "folders", "filechannel", "file sharing", "self-hosted"],
  hersafezone: ["sos", "personal safety", "location sharing", "incident map", "her safe zone"],
  desert: ["off-road", "terrain", "segformer", "deeplabv3", "desertseg"],
  medisafe: ["medisafe1.1", "medi safe", "medication", "medicine", "reminders", "alpha coders", "inventory"],
  certverify: ["cert verify", "commit chill", "ieee arcnae", "ocr", "document extraction", "recruiter portal", "vision"],
  complynt: ["complaint", "complaints", "dashboard", "case management", "complaint queue", "customer portal"],
};

const about: Entry = {
  title: "About Swaraj", href: "#portfolio",
  text: `${profile.name} is a ${profile.role} studying ${education.degree} at ${education.school}, with expected graduation in ${education.graduation}. He completed a six-month backend internship at ${experience.employer} using Go and microservices. His work spans backend systems, Flutter apps, and applied AI. Selected projects include ${projectNames}. His research includes SAR image colorization and semantic segmentation.`,
  terms: ["about", "bio", "background", "profile", "introduction", "introduce", "overview"],
  related: [{ title: "Experience", href: "#experience" }, { title: "Selected projects", href: "#projects" }, { title: "Education", href: "#education" }],
};

const entries: Entry[] = [
  about,
  {
    title: "Selected projects", href: "#projects",
    text: `Swaraj’s portfolio includes ${projects.map(({ name, categories, pitch }) => `${name} (${categories.join(" and ")}) — ${pitch}`).join(" ")}`,
    terms: ["projects", "portfolio", "work samples", "side projects", "project list", "built", "repos", "repositories", "what has he worked on"],
    related: [{ title: "Swaraj’s GitHub repositories", href: `${profile.githubUrl}?tab=repositories` }],
  },
  ...projects.map((project): Entry => {
    const summary = `${project.summary} ${project.contribution} The stack includes ${project.stack.join(", ")}.`;
    const aliases = projectTerms[project.slug] ?? [];
    return {
      title: `${project.name} case study`, href: `/projects/${project.slug}`,
      short: summary,
      text: `${summary}\nArchitecture: ${project.architecture.map(({ title, text }) => `${title}: ${text}`).join(" ")}\nEngineering decisions: ${project.decisions.map(({ title, text }) => `${title}: ${text}`).join(" ")}`,
      aliases: [project.name, project.slug, ...aliases.filter((term) => term.includes("1.1") || term.includes("chill") || term === "desertseg" || term === "ieee arcnae")],
      terms: [project.name, ...aliases, ...project.categories, ...project.stack],
      related: [{ title: `${project.name} repository`, href: project.githubUrl }, ...(project.teamSource ? [{ title: "Desert segmentation team write-up", href: project.teamSource }] : [])],
    };
  }),
  {
    title: "Velorithm internship", href: "#experience",
    text: `Swaraj completed a ${experience.length.toLowerCase()} as a ${experience.title} at ${experience.employer} from ${experience.dateRange}. ${experience.companySummary}\n${experience.details.map((detail) => `• ${detail}`).join("\n")}`,
    aliases: ["velorithm", "kitchenao", "kitcheanao"],
    terms: ["velorithm", "intern", "internship", "experience", "kitchenao", "kitcheanao", "etl", "sqlc", "oauth", "migrations", "postgresql", "microservices", "recommendation letter", "completion letter", "backend work", "golang", "go language", "go programming", "go microservices"],
    related: [...internshipLetters.map(({ title, slug }) => ({ title, href: `/credentials/${slug}` })), { title: "Velorithm website", href: experience.website }, { title: "Velorithm on LinkedIn", href: experience.linkedin }],
  },
  {
    title: "Research Lab", href: research.githubUrl,
    text: `${research.summary} The work explores ${research.topics.join(", ")}. The repository identifies the masks as model-generated rather than hand-verified labels.`,
    aliases: ["sar", "figshare"],
    terms: ["research", "sar", "optical", "remote sensing", "colorization", "segmentation", "masks", "dataset", "figshare", "doi", "segearth"],
    related: [{ title: "Figshare research dataset", href: research.datasetDoi }],
  },
  {
    title: "Technical skills", href: "#skills",
    text: `Swaraj’s toolbox includes ${profile.skillGroups.map(({ title, items }) => `${title.toLowerCase()} (${items.join(", ")})`).join(", ")}.`,
    terms: ["skill", "skills", "technologies", "language", "languages", "frameworks", "tech stack", "tools", "proficient", ...profile.technologies],
  },
  {
    title: "Education", href: "#education",
    text: `Swaraj studies ${education.degree} at ${education.school} (${education.start}–${education.graduation}, expected).`,
    terms: ["education", "degree", "study", "studies", "studied", "studying", "student", "college", "university", "vesit", "graduation", "graduate", "2027"],
  },
  {
    title: "Achievements and certificates", href: "#achievements",
    text: `Hackathons include ${profile.achievements.join(", ")}.\n${certificates.map(({ title, issuer, date }) => `• ${title} — ${issuer}, ${date}.`).join("\n")}`,
    aliases: ["nvidia", "oracle academy", "spit"],
    terms: ["achievements", "certificate", "certificates", "certification", "hackathon", "finalist", "runner-up", "nvidia", "oracle", "oracle academy", "spit", "database design", "database programming"],
    related: certificates.map(({ title, slug }) => ({ title, href: `/credentials/${slug}` })),
  },
  {
    title: "Contact options", href: "#contact",
    text: "The portfolio’s Contact section has email, phone, LinkedIn, and GitHub links for reaching Swaraj.",
    terms: ["contact", "reach", "linkedin", "github", "hire", "connect", "call", "phone", "email", "public profiles"],
    related: [{ title: "Swaraj on LinkedIn", href: profile.linkedinUrl }, { title: "Swaraj on GitHub", href: profile.githubUrl }],
  },
];

const normalize = (input: string) => ` ${input.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;

const goQuestion = /^(go|golang|go lang)$|\b(?:know(?:s)?|uses?|learned|writes?|code in|work(?:ed|s)? (?:with|in)|experience (?:with|in)|skills? (?:with|in)|how about|what about) (?:the )?(?:golang|go lang|go)\b(?=$| programming| language)/;

export function quickPortfolioAnswer(question: string, previous = ""): PortfolioAnswer | undefined {
  const topic = normalize(question).trim();
  const goFollowUp = goQuestion.test(normalize(previous).trim()) && /^(?:where|when) did (?:swaraj|he|you) use it$/.test(topic);
  if (goQuestion.test(topic) || goFollowUp) {
    return {
      mode: "lookup",
      text: `${goFollowUp ? "" : "Yes. "}Swaraj used **Go (Golang)** during his backend internship at Velorithm (${experience.dateRange}). He built Go microservices and REST APIs for KitchenAO, including reusable OAuth integration.`,
      sources: [{ title: "Velorithm internship", href: "#experience" }, { title: "Technical skills", href: "#skills" }],
    };
  }

  if (/^(?:what is|what s) (?:his|your|swaraj s) (?:full )?name$/.test(topic)) {
    return { mode: "lookup", text: `His name is **${profile.name}**.`, sources: [{ title: "About Swaraj", href: "#portfolio" }] };
  }

  if (/^where (?:does|did) (?:he|swaraj|swaraj pendhare) (?:study|go to (?:college|university))$/.test(topic)) {
    return { mode: "lookup", text: `Swaraj studies **${education.degree}** at **${education.school}**. His expected graduation year is ${education.graduation}.`, sources: [{ title: "Education", href: "#education" }] };
  }
}

export function findPortfolioEntries(question: string, previous = "") {
  if (/\b(who is (swaraj|he)|who['’]s swaraj|what does swaraj do|what is (his|your|swaraj['’]s) name|tell me (all )?about swaraj|introduce (him|swaraj)|summarize (his|the) (background|portfolio)|everything about (him|swaraj))\b/i.test(question)) return [about];

  const current = normalize(question);
  const prior = normalize(previous);
  const followUp = /\b(it|its|that|they|this|there|which stack|what stack|how about|tell me more|more detail|elaborate)\b/i.test(question);
  const ranked = entries.map((entry) => ({
    entry,
    score: [...new Set(entry.terms.map(normalize))].reduce((sum, term) => {
      const exact = entry.aliases?.some((alias) => normalize(alias) === term);
      if (current.includes(term)) return sum + (exact ? 11 : term.trim().includes(" ") ? 4 : 2);
      return sum + (followUp && exact && prior.includes(term) ? 6 : 0);
    }, 0),
  })).sort((a, b) => b.score - a.score);

  const highest = ranked[0]?.score ?? 0;
  return ranked.filter(({ score }) => score > 0 && score >= highest * .48).slice(0, 4).map(({ entry }) => entry);
}

export function portfolioLookup(matches: Entry[], question = ""): PortfolioAnswer {
  const deep = /\b(architecture|pipeline|implementation|how does|technical|engineering decisions|internship|certificate)\b/i.test(question);
  const sources = matches.flatMap(({ title, href, related }) => [{ title, href }, ...(related ?? [])]);
  return {
    mode: "lookup",
    text: matches.length ? matches.map(({ text, short }) => deep ? text : short ?? text).join("\n\n")
      : "I don’t have that detail in Swaraj’s portfolio. Ask about his background, a project by name, Velorithm, research, or his credentials.",
    sources: [...new Map(sources.map((source) => [source.href, source])).values()],
  };
}
