import type { User } from "@/portfolio/types/user";

export const USER = {
  firstName: "Vishal",
  lastName: "Gupta",
  displayName: "Vishal Gupta",
  username: "vishalgupta-28",
  gender: "male",
  pronouns: "he/him",
  bio: "Full Stack Developer building scalable systems with Next.js, node.js, python & microservices.",
  flipSentences: [
    "Full Stack Developer",
    "System Designs",
    "Building with Next.js, node.js, python & microservices",
  ],
  address: "India",
  phoneNumber: "KzkxLTYzOTY0NjkxMTA=",
  email: "dmlzaGFsMjh4N0BnbWFpbC5jb20=",
  website: "https://github.com/vishalgupta-28",
  jobTitle: "Full Stack Developer",
  jobs: [
    {
      title: "Ex-Full Stack Developer",
      company: "TECHYWEB SOLUTIONS Inc.",
      website: "https://www.techywebsolutions.com/",
    },
    {
      title: "Ex-Frontend Intern",
      company: "MAKUNAI GLOBAL TECHNOLOGIES",
      website: "https://www.makunaiglobal.ai/",
    },
  ],

  about: `
- **Full Stack Developer** specializing in **node.js**, **Next.js**, **TypeScript**, and **microservices architecture**.
- Experienced in building **high-performance, scalable systems** with message queues (RabbitMQ), vector databases, and cloud infrastructure (AWS).
- Skilled in **LangChain**, **RAG pipelines**, and AI-powered applications with real-time capabilities.
- Built [PayFlow – Payments Backend](https://payflow-frontend-nine.vercel.app): Go microservices payments system with Google/GitHub OAuth, saga hold→capture transfers and a double-entry ledger. [GitHub](https://github.com/vishalgupta-28/payments-backend)
- Developed [Cluely](https://github.com/vishalgupta-28/cluely): A RAG-powered conversational AI platform with real-time streaming and hybrid search.
- Crafted [Depo](https://github.com/vishalgupta-28/depo): A legal-tech platform using **LangGraph AI agents** for deposition question generation with live audio diarization.
- Pursuing **B.Tech in Computer Science** at Dr. A.P.J. Abdul Kalam Technical University.
`,
  avatar: "/Images/vishal-gupta.png",
  ogImage: "/Images/og.png",
  namePronunciationUrl: "https://embed.howtopronounce.com/classic/en/Vishal%20Gupta/43564045",
  timeZone: "Asia/Kolkata",
  keywords: [
    "vishal",
    "vishalgupta",
    "vishal gupta",
    "vishalgupta-28",
    "vishalgupta_28",
  ],
  dateCreated: "2025-12-23",
  resume: "/Vishal-Gupta-Resume.pdf",
} satisfies User;
