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
    thumbnailAlt: "Architectural preview of SyncSphere real-time messaging and file-sharing platform",
    githubUrl: process.env.NEXT_PUBLIC_SYNCSPHERE_GITHUB_URL?.trim() || null,
    liveUrl: process.env.NEXT_PUBLIC_SYNCSPHERE_LIVE_URL?.trim() || null,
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
    slug: "3d-ulpin-vertical-property-mapping",
    title: "3D ULPIN Generation and Vertical Property Mapping System",
    shortDescription:
      "A 3D property mapping system designed to visualize buildings, floors, and individual property units.",
    category: "Geospatial & 3D Mapping",
    status: "Featured Project",
    techStack: ["Vite", "FastAPI", "Cesium", "PostgreSQL", "PostGIS"],
    thumbnail: "/images/projects/ulpin-3d.svg",
    thumbnailAlt: "Architectural preview of 3D ULPIN Generation and Vertical Property Mapping System",
    githubUrl: process.env.NEXT_PUBLIC_ULPIN_GITHUB_URL?.trim() || null,
    liveUrl: process.env.NEXT_PUBLIC_ULPIN_LIVE_URL?.trim() || null,
    overview:
      "A 3D geospatial property mapping system engineered to represent multi-story structures beyond flat 2D parcels—enabling visualization of buildings, individual floors, and distinct vertical property units.",
    problemStatement:
      "Traditional 2D land parcel systems struggle to accurately represent vertical real estate such as apartments, multi-floor commercial buildings, and stacked ownership units where multiple properties share the same ground footprint.",
    proposedSolution:
      "Built a 3D spatial mapping pipeline combining a Vite + Cesium interactive 3D viewport with a FastAPI service layer and PostgreSQL/PostGIS spatial database to model, query, and render vertical building units with Unique Land Parcel Identification Numbers (ULPIN).",
    keyFeatures: [
      "Interactive 3D visualization of buildings, floors, and unit boundaries using Cesium",
      "Vertical property subdivision modeling to distinguish stacked units on a single footprint",
      "ULPIN-linked spatial data retrieval served through FastAPI endpoints",
      "Spatial indexing and 3D/2D geometry queries backed by PostgreSQL and PostGIS",
      "Fast frontend build and rendering workflow powered by Vite",
    ],
    architectureOverview: [
      "Visualization Client: Vite frontend integrating Cesium to render 3D building volumes, floor levels, and selectable property units.",
      "Backend Service: FastAPI exposing structured geospatial endpoints for unit lookup, ULPIN generation workflows, and attribute inspection.",
      "Spatial Database: PostgreSQL with PostGIS storing parcel footprints, elevation/floor metadata, and unit geometries.",
    ],
    screenshots: [
      {
        src: "/images/projects/ulpin-3d.svg",
        alt: "3D ULPIN building, floor, and unit visualization diagram",
        caption: "Vertical property stratification and 3D Cesium spatial query overview.",
      },
    ],
  },
  {
    slug: "expenseflow",
    title: "ExpenseFlow",
    shortDescription:
      "A personal finance and expense management application.",
    category: "Personal Finance Application",
    status: "Details Pending",
    techStack: [],
    techPendingNote:
      "Detailed technology stack, implemented feature list, and repository links will be added once finalized.",
    thumbnail: "/images/projects/expenseflow.svg",
    thumbnailAlt: "ExpenseFlow personal finance and expense management preview",
    githubUrl: process.env.NEXT_PUBLIC_EXPENSEFLOW_GITHUB_URL?.trim() || null,
    liveUrl: process.env.NEXT_PUBLIC_EXPENSEFLOW_LIVE_URL?.trim() || null,
    overview:
      "ExpenseFlow is a personal finance and expense management application focused on helping individuals track spending and organize financial records cleanly.",
    problemStatement:
      "Keeping track of day-to-day personal expenses across categories requires a straightforward interface without cluttered workflows.",
    proposedSolution:
      "Structured as a dedicated personal finance and expense management application. Specific implementation details and finalized technical specifications will be documented here once confirmed.",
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
