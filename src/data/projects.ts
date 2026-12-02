import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "syncsphere",
    title: "SyncSphere",
    shortDescription:
      "A private social networking and messaging platform designed to enable users to connect and exchange important information and files.",
    category: "Full-Stack Web Application",
    status: "Featured Project",
    techStack: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
    ],
    thumbnail: "/images/projects/syncsphere.svg",
    thumbnailAlt:
      "Architectural preview of SyncSphere real-time messaging and file-sharing platform",
    githubUrl:
      process.env.NEXT_PUBLIC_SYNCSPHERE_GITHUB_URL?.trim() ||
      "https://github.com/madhusudan4321/SyncSphere",
    liveUrl:
      process.env.NEXT_PUBLIC_SYNCSPHERE_LIVE_URL?.trim() ||
      "https://syncsphere-frontend-next.vercel.app/",
    overview:
      "SyncSphere is a private social networking and messaging application built to give users a focused, structured space to connect, communicate in real time, and exchange important files and information.",
    problemStatement:
      "General-purpose social networks mix casual feeds with important conversations, making it difficult for focused groups or private networks to organize discussions and reliably share critical files in one place.",
    proposedSolution:
      "Designed a dedicated full-stack platform combining a Next.js and React client interface with a Node.js and Express.js backend, MongoDB persistence, and bidirectional Socket.IO channels for low-latency messaging and file exchange.",
    keyFeatures: [
      "Private user connections and structured conversation spaces",
      "Real-time bidirectional messaging powered by Socket.IO",
      "Support for exchanging important information and shared files",
      "RESTful API endpoints for user, message, and resource workflows",
      "MongoDB data modeling for persistent conversation and file metadata",
    ],
    architectureOverview: [
      "Client Layer: Next.js and React interface handling views, state synchronization, and socket event subscriptions.",
      "API & Realtime Layer: Node.js + Express.js server managing REST endpoints alongside Socket.IO rooms for instant message delivery.",
      "Persistence Layer: MongoDB storing user connections, conversation records, and shared resource metadata.",
    ],
    screenshots: [
      {
        src: "/images/projects/syncsphere.svg",
        alt: "SyncSphere system architecture and messaging workspace preview",
        caption: "System workspace and real-time communication flow overview.",
      },
    ],
  },
  {
    slug: "expenseflow",
    title: "ExpenseFlow",
    shortDescription:
      "A personal finance and expense management application.",
    category: "Personal Finance Application",
    status: "Featured Project",
    techStack: [],
    techPendingNote:
      "Explore the live application and GitHub repository for full implementation details.",
    thumbnail: "/images/projects/expenseflow.svg",
    thumbnailAlt: "ExpenseFlow personal finance and expense management preview",
    githubUrl:
      process.env.NEXT_PUBLIC_EXPENSEFLOW_GITHUB_URL?.trim() ||
      "https://github.com/madhusudan4321/ExpenseFLow",
    liveUrl:
      process.env.NEXT_PUBLIC_EXPENSEFLOW_LIVE_URL?.trim() ||
      "https://expense-f-low.vercel.app/login",
    overview:
      "ExpenseFlow is a personal finance and expense management application focused on helping individuals track spending and organize financial records cleanly.",
    problemStatement:
      "Keeping track of day-to-day personal expenses across categories requires a straightforward interface without cluttered workflows.",
    proposedSolution:
      "Structured as a dedicated personal finance and expense management application with a live deployment and source repository available below.",
    keyFeatures: [],
    architectureOverview: [],
    screenshots: [
      {
        src: "/images/projects/expenseflow.svg",
        alt: "ExpenseFlow application preview placeholder",
        caption: "ExpenseFlow project overview placeholder.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
