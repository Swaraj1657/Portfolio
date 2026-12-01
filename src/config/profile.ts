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
  technologies: [
    "Golang", "Java", "Spring Boot", "Python", "PostgreSQL", "MySQL",
    "MongoDB", "REST APIs", "Microservices", "JWT", "OAuth", "Git", "Docker",
    "PyTorch", "Hugging Face Transformers", "Hibernate", "Firestore", "Cloudflare",
  ],
  githubUrl: "https://github.com/Swaraj1657",
  linkedinUrl: "https://www.linkedin.com/in/swaraj-pendhare",
  featuredProject: {
    name: "SkyLock",
    summary: "Self-hosted cloud storage with nested folders, file sharing, and JWT authentication. Large uploads are split into chunks and streamed to disk with Java NIO.",
    areas: ["Java", "Spring Boot", "MySQL", "Java NIO", "JWT", "Thymeleaf"],
    liveUrl: "https://skylock.dpdns.org",
    githubUrl: "https://github.com/Swaraj1657/SkyLock",
  },
  projects: [
    {
      name: "HerSafeZone",
      summary: "A personal safety app with one-tap SOS, location sharing, and a map of reported incidents.",
      areas: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Google Maps"],
      githubUrl: "https://github.com/Swaraj1657/HerSafeZone",
    },
    {
      name: "Desert Terrain Segmentation",
      summary: "A collaborative semantic segmentation project for desert and off-road imagery, comparing SegFormer and DeepLabV3+ models with a web interface for visualizing predictions.",
      areas: ["PyTorch", "SegFormer", "DeepLabV3+", "FastAPI", "Next.js"],
      githubUrl: "https://github.com/pushpendar881/DesertSeg",
    },
  ],
  experience: {
    title: "Backend Developer Intern",
    employer: "Velorithm Private Limited",
    started: "April 2026",
    details: [
      "Go microservices and REST APIs for Kitcheanao, including reusable OAuth integration",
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
    "Fundamentals of Deep Learning, NVIDIA, August 2025",
    "Database Design and Database Programming with SQL, Oracle Academy, 2025–26",
    "Cloud Foundation and Developing, AWS Academy, March 2026",
  ],
} as const;
