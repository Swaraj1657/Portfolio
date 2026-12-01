export const projectCategories = ["Spring Boot", "Mobile development", "AI & ML", "Developer tools"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

type Detail = { title: string; text: string };
export type PortfolioProject = {
  slug: string;
  name: string;
  pitch: string;
  summary: string;
  contribution: string;
  categories: readonly ProjectCategory[];
  stack: readonly string[];
  githubUrl: string;
  liveUrl?: string;
  teamSource?: string;
  demo?: { kind: "youtube"; id: string; vertical?: boolean } | { kind: "video"; url: string };
  preview?: { src: string; caption: string };
  architecture: readonly Detail[];
  decisions: readonly Detail[];
};

export const projects: readonly PortfolioProject[] = [
  {
    slug: "skylock", name: "SkyLock", pitch: "Big files, on your own server.",
    summary: "A self-hosted drive for people who want to organize, upload, and share large files without handing off their storage. SkyLock streams uploads to disk in chunks so the application can work with large files without holding them in memory.",
    contribution: "Built the upload path to write chunks to disk with Java NIO, then assemble the file before saving its metadata.",
    categories: ["Spring Boot"], stack: ["Java", "Spring Boot", "MySQL", "Java NIO", "JWT", "Thymeleaf"],
    githubUrl: "https://github.com/Swaraj1657/SkyLock", liveUrl: "https://skylock.dpdns.org", demo: { kind: "youtube", id: "K2aSEl0hw4g" },
    architecture: [
      { title: "Browser", text: "The Thymeleaf interface splits large uploads into chunks and sends them over authenticated requests." },
      { title: "Spring Boot", text: "Spring Security validates the JWT. The upload service coordinates individual chunks and the final merge." },
      { title: "Java NIO + disk", text: "Chunks stream into temporary files and are assembled into the finished file with Java NIO." },
      { title: "MySQL metadata", text: "The application records the completed file and folder metadata after verifying the file on disk." },
    ],
    decisions: [
      { title: "Stream the bytes", text: "Writing chunks directly to disk avoids buffering the entire upload in the Java heap." },
      { title: "Keep file and database state in sync", text: "Verification before metadata is written keeps incomplete uploads out of the file listing." },
      { title: "Give users control", text: "Nested folders, storage quotas, and file sharing make self-hosted storage useful beyond the upload form." },
    ],
  },
  {
    slug: "hersafezone", name: "HerSafeZone", pitch: "Reach your trusted contacts in a tap.",
    summary: "A Flutter safety app that puts SOS, location sharing, and a map of community-reported incidents in one place, making those actions easier to find under pressure.",
    contribution: "Worked on the Flutter app’s SOS flow, GPS sharing, and nearby incident map.",
    categories: ["Mobile development"], stack: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Google Maps"],
    githubUrl: "https://github.com/Swaraj1657/HerSafeZone", demo: { kind: "youtube", id: "wi65YmX-xos" },
    architecture: [
      { title: "Flutter interface", text: "The mobile UI groups the SOS flow, trusted contacts, and incident reporting." },
      { title: "Location services", text: "Geolocator supplies GPS coordinates and Google Maps visualizes reported incidents." },
      { title: "Device messaging", text: "The SOS workflow can use the phone’s messaging services to reach designated contacts." },
      { title: "Firebase", text: "Firebase Authentication and Firestore support accounts and the app’s stored records." },
    ],
    decisions: [
      { title: "An obvious SOS action", text: "The key action has a dedicated entry point so it is easy to reach without navigating menus." },
      { title: "A shared view of incidents", text: "The map helps users explore what people nearby have reported. These reports are community-supplied." },
    ],
  },
  {
    slug: "desert", name: "Desert Terrain Segmentation", pitch: "See what an off-road image contains.",
    summary: "A browser-based tool for comparing semantic segmentation models and inspecting predictions on desert and off-road imagery. It turns an uploaded image into labelled regions that can be compared side by side.",
    contribution: "Worked with Samarth Adsare on the FastAPI backend, Next.js interface, and deployment for the SPIT CSI Hackathon project.",
    categories: ["AI & ML"], stack: ["PyTorch", "SegFormer", "DeepLabV3+", "FastAPI", "Next.js"],
    githubUrl: "https://github.com/pushpendar881/DesertSeg",
    teamSource: "https://www.linkedin.com/posts/nishant-gosavi-6b626a28b_machinelearning-deeplearning-computervision-activity-7432485717483606016-aSa-",
    demo: { kind: "video", url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image_segmentation_demo_video_final-VK4IUYW3pjeneHqktr9ky2iUbBsZ2w.mp4" },
    architecture: [
      { title: "Next.js upload", text: "The browser sends an image and model selection to the inference service." },
      { title: "FastAPI", text: "The backend prepares the input and runs the selected model." },
      { title: "PyTorch inference", text: "SegFormer and DeepLabV3+ variants predict a class for each pixel." },
      { title: "Prediction viewer", text: "The interface displays segmentation masks and related model output for inspection." },
    ],
    decisions: [
      { title: "Compare on the same image", text: "A shared interface makes it easier to inspect how different models handle identical inputs." },
      { title: "Separate interface from inference", text: "The FastAPI service owns model loading and predictions while Next.js handles the upload and results flow." },
    ],
  },
  {
    slug: "medisafe", name: "MediSafe", pitch: "Keep medication routines in one place.",
    summary: "A Flutter medication organizer that brings schedules, reminders, and supply tracking into one mobile app, so the details of a daily routine don’t have to live in separate notes.",
    contribution: "Built with the Alpha Coders team as a mobile prototype for medication management.",
    categories: ["Mobile development"], stack: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Device notifications"],
    githubUrl: "https://github.com/Swaraj1657/MEDISAFE1.1", demo: { kind: "youtube", id: "GqQSCcsHqyg", vertical: true },
    architecture: [
      { title: "Flutter interface", text: "The mobile screens manage medication schedules, inventory, and attached documents." },
      { title: "Account and records", text: "Firebase services support sign-in and stored app records." },
      { title: "Device reminders", text: "Notification and foreground-task packages drive scheduled reminders in the documented implementation." },
    ],
    decisions: [
      { title: "Bring the routine together", text: "Medication, schedules, and stock are managed in one app so they can be reviewed together." },
      { title: "Use device notifications", text: "Reminders are surfaced through the phone rather than requiring the app to remain on screen." },
    ],
  },
  {
    slug: "certverify", name: "CertVerify", pitch: "Turn certificate uploads into reviewable records.",
    summary: "An IEEE ARCNAE hackathon prototype that extracts fields from academic documents and puts the results in a dashboard for review. It helps users inspect what was read from a scan and gives recruiters a separate portal.",
    contribution: "Worked on this full-stack certificate verification prototype with Team Commit & Chill.",
    categories: ["AI & ML", "Developer tools"], stack: ["Next.js", "FastAPI", "Google Vision", "Groq", "Supabase"],
    githubUrl: "https://github.com/Swaraj1657/IEEE_ARCNAE_COMMIT_CHILL",
    architecture: [
      { title: "Next.js portal", text: "Users upload a PDF or image and review the processing results in the dashboard." },
      { title: "FastAPI + Vision", text: "The processing service uses Google Vision to extract text and detect logos." },
      { title: "Groq mapping", text: "A language model maps the extracted text to fields such as institution, qualification, and issue date." },
      { title: "Supabase", text: "Authentication, file storage, and PostgreSQL support the document and recruiter workflows." },
    ],
    decisions: [
      { title: "Separate OCR from field mapping", text: "The extraction and interpretation steps have distinct responsibilities, making their output easier to inspect." },
      { title: "A review signal", text: "The prototype applies a heuristic score to help surface records for review. Confirming a credential still requires its issuer." },
    ],
  },
  {
    slug: "complynt", name: "Complynt", pitch: "Give every customer complaint a place to go.",
    summary: "A Spring Boot complaint-management prototype that gives customers one place to submit issues and staff one queue to track them. It brings intake, routing, and case history into the same workflow.",
    contribution: "Developed a Spring Boot and MySQL project around complaint intake and handling.",
    categories: ["Spring Boot", "Developer tools"], stack: ["Java", "Spring Boot", "MySQL", "REST APIs", "JavaScript"],
    githubUrl: "https://github.com/Swaraj1657/Complynt",
    preview: { src: "/evidence/complynt-dashboard.png", caption: "Executive dashboard design mockup with sample data from the Complynt repository." },
    architecture: [
      { title: "Customer and staff screens", text: "A web portal handles intake while a separate staff dashboard surfaces the complaint queue." },
      { title: "Spring Boot REST API", text: "Service modules manage intake, case records, routing, and reporting workflows." },
      { title: "MySQL", text: "Relational storage backs complaint records and the related workflow data." },
      { title: "AI gateway stub", text: "The repository documents a placeholder integration for planned classification, sentiment, and draft responses." },
    ],
    decisions: [
      { title: "One queue for the work", text: "Separating customer intake from the staff dashboard gives each group a focused view of the same underlying cases." },
      { title: "Keep the integration boundary explicit", text: "The AI gateway defines where a future classification service can connect to the core workflow." },
    ],
  },
];

export const featuredProject = projects[0];

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
