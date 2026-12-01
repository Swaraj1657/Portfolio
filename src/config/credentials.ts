type Credential = {
  slug: string;
  title: string;
  issuer: string;
  width: number;
  height: number;
} & ({ section: "experience" } | { section: "achievements"; date: string });

export const credentials: readonly Credential[] = [
  { slug: "velorithm-completion", title: "Internship completion letter", issuer: "Velorithm Private Limited", section: "experience", width: 1010, height: 1307 },
  { slug: "velorithm-recommendation", title: "Letter of recommendation", issuer: "Velorithm Private Limited", section: "experience", width: 1010, height: 1307 },
  { slug: "nvidia-deep-learning", title: "Fundamentals of Deep Learning", issuer: "NVIDIA", section: "achievements", date: "2 August 2025", width: 933, height: 840 },
  { slug: "oracle-database-design", title: "Database Design", issuer: "Oracle Academy through VESIT", section: "achievements", date: "2025–26", width: 1307, height: 1010 },
  { slug: "oracle-sql", title: "Database Programming with SQL", issuer: "Oracle Academy through VESIT", section: "achievements", date: "2025–26", width: 1307, height: 1010 },
];

export const internshipLetters = credentials.filter((credential) => credential.section === "experience");
export const certificates = credentials.filter((credential) => credential.section === "achievements");
