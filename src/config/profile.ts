export const profile = {
  workshopName: "The Workshop",
  tagline: "Built. Broken. Rebuilt.",
  name: "Swaraj Pendhare",
  role: "Backend Developer / Software Engineer",
  education: {
    degree: "B.E. Artificial Intelligence and Data Science",
    school: "VESIT, Mumbai",
    graduation: 2027,
  },
  technologies: [
    "Golang", "Java", "Spring Boot", "Python", "PostgreSQL", "MySQL",
    "MongoDB", "REST APIs", "Microservices", "JWT", "OAuth", "Git", "Docker",
  ],
  githubUrl: "https://github.com/Swaraj1657",
  featuredProject: { name: "SkyLock", liveUrl: "https://skylock.dpdns.org" },
  experience: { title: "Backend Developer Intern", employer: "Velorithm Private Limited" },
  research: {
    topics: ["SAR image colorization", "semantic segmentation", "remote sensing"],
    datasetDoi: "https://doi.org/10.6084/m9.figshare.34335066",
  },
} as const;
