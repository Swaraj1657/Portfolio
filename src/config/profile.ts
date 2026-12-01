const skillGroups = [
  { title: "Languages and frameworks", items: ["Golang", "Java", "Spring Boot", "Python"] },
  { title: "Data and persistence", items: ["PostgreSQL", "MySQL", "MongoDB", "Firestore", "Hibernate"] },
  { title: "Services and deployment", items: ["REST APIs", "Microservices", "JWT", "OAuth", "Git", "Docker", "Cloudflare"] },
  { title: "Computer vision", items: ["PyTorch", "Hugging Face Transformers"] },
] as const;

export const profile = {
  workshopName: "The Workshop",
  tagline: "Built. Broken. Rebuilt.",
  name: "Swaraj Pendhare",
  role: "Backend Developer / Software Engineer",
  education: {
    degree: "B.E. Artificial Intelligence and Data Science",
    school: "VESIT, Mumbai",
    start: 2023,
    graduation: 2027,
  },
  skillGroups,
  technologies: skillGroups.flatMap<string>(({ items }) => items),
  githubUrl: "https://github.com/Swaraj1657",
  linkedinUrl: "https://www.linkedin.com/in/swaraj-pendhare",
  experience: {
    title: "Backend Developer Intern",
    employer: "Velorithm Private Limited",
    dateRange: "1 April – 30 September 2026",
    length: "Six-month internship",
    verifiedOn: "10 November 2026",
    logo: "/evidence/velorithm.png",
    website: "https://www.velorithm.com/",
    linkedin: "https://www.linkedin.com/company/velorithm",
    companySummary: "Velorithm builds software and AI products for startups and enterprises. Its product work includes KitchenAO, a platform for restaurant operations.",
    details: [
      "Go microservices and REST APIs for KitchenAO, including reusable OAuth integration",
      "PostgreSQL query work, SQLC, database migrations, and inter-service communication",
      "ETL pipelines and file handling",
      "Code reviews and debugging in an agile team",
    ],
  },
  research: {
    topics: ["SAR image colorization", "semantic segmentation", "remote sensing"],
    datasetTitle: "SAR Optical Dataset with Semantic Masks",
    datasetDoi: "https://doi.org/10.6084/m9.figshare.34335066",
    githubUrl: "https://github.com/Swaraj1657/sar-optical-semantic-masks",
    summary: "Paired SAR and optical imagery with model-generated semantic masks from SegEarth-OV.",
  },
  achievements: [
    "SPIT Hackathon 2026 finalist",
    "IEEE VESIT Hackathon finalist",
    "Clash-of-Coders DSA Hackathon first runner-up",
  ],
  certificates: [
    { title: "Fundamentals of Deep Learning", issuer: "NVIDIA", date: "2 August 2025", detail: "Certificate of Competency" },
    { title: "Database Design", issuer: "Oracle Academy through VESIT", date: "2025–26", detail: "76% on the final exam" },
    { title: "Database Programming with SQL", issuer: "Oracle Academy through VESIT", date: "2025–26", detail: "86% on the final exam" },
    { title: "Cloud Foundation and Developing", issuer: "AWS Academy", date: "March 2026", detail: "Listed on résumé" },
  ],
} as const;
