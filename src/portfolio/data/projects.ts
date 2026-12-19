import type { Project } from "../types/projects";

export const PROJECTS: Project[] = [
    {
    id: "payments-backend",
    title: "PayFlow – Payments Backend",
    period: {
      start: "12.2026",
    },
    link: "https://payflow-frontend-nine.vercel.app",
    github: "https://github.com/vishalgupta-28/payments-backend",
    skills: [
      "Go",
      "Microservices",
      "PostgreSQL",
      "Redis",
      "NATS JetStream",
      "gRPC",
      "OAuth",
      "Docker",
    ],
    description: `Live Go microservices payments backend (gateway, auth, wallet, transfer, notification, webhook) with PostgreSQL per service, Redis and NATS JetStream, deployed on Render with a Vercel frontend.

**Features:**

- Real Google/GitHub OAuth sign-in with EdDSA JWT access tokens (15-min TTL) and rotating refresh tokens
- Wallet transfers via saga pattern: hold -> capture/release, with balanced double-entry ledger entries
- Idempotency keys prevent double-charging on retries; fraud velocity limits (5 transfers/10 min)
- Receiver-side balance and You vs receiver graph; debugged live deployment, OAuth and returning-user wallet issues`,
    isPinned: true,
    media: {
      type: "image",
      url: "/Images/payflow.png",
      alt: "PayFlow - Microservices Payments Backend",
    },
  },
  {
    id: "drinkit",
    title: "DrinkIt",
    period: {
      start: "11.2026",
    },
    link: "https://drinkit-wine.vercel.app/",
    github: "https://github.com/vishalgupta-28/drinkit",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Redis",
    ],
    description: `Quick-commerce beverage delivery platform with 10-30 minute delivery, shop-by-occasion browsing and a live cart.

**Features:**

- Browse 1000+ products by category (Beer, Whisky, Wine, Vodka, Rum, Gin) and occasion (Birthday, House Party, Date Night)
- Flash deals, points on every order, and pairings (Pairs with Pizza, Wings, Cheese, Nachos)
- Store selection with delivery-time estimates and secure payments`,
    isPinned: true,
    media: {
      type: "image",
      url: "/Images/drinkit.png",
      alt: "DrinkIt - Beverage delivery platform",
    },
  },
  {
    id: "depo",
    title: "Depo",
    period: {
      start: "09.2024",
    },
    github: "https://github.com/vishalgupta-28/depo",
    skills: [
      "LangGraph",
      "Next.js",
      "Redis",
      "AWS S3",
      "Drizzle ORM",
      "Audio Diarization",
    ],
    description: `Legal-tech platform for lawyers with AI-powered deposition assistance.

**Features:**

- Upload case files and generate strategic deposition questions using LangGraph AI agents
- Real-time "Live Depo" interface with audio capture and speaker diarization
- Instant, context-aware question suggestions during depositions
- Secure document storage with AWS S3 Presigned URLs
- Optimized database interactions using Drizzle ORM and Redis`,
    isPinned: true,
    media: {
      type: "image",
      url: "/Images/depo.png",
      alt: "Depo - Legal-tech for depositions",
    },
  },
  {
    id: "cluely",
    title: "Cluely",
    period: {
      start: "10.2024",
    },
    link: "https://cluely-workable-frontend.onrender.com/signup",
    github: "https://github.com/vishalgupta-28/cluely",
    skills: [
      "Next.js",
      "FastAPI",
      "Deepgram",
      "Pinecone",
      "RAG",
      "SSE",
    ],
    description: `RAG-powered conversational AI platform.

**Features:**

- AI generation pipeline for RAG and Web SERP service
- Real-time response streaming via Server-Sent Events (SSE)
- Hybrid search mechanism (Keyword + Vector) with re-ranking
- Improved contextual relevance of generated answers`,
    isPinned: true,
    media: {
      type: "image",
      url: "/Images/cluely.png",
      alt: "Cluely - RAG-powered AI Search",
    },  
  },
];
