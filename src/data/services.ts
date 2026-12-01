import type { Service } from "@/types/portfolio";

export const services: Service[] = [
  {
    id: "full-stack",
    title: "Full-Stack Web Development",
    description:
      "End-to-end web application development connecting responsive user interfaces with reliable server logic and persistent data storage.",
    deliverables: [
      "Next.js & React application architecture",
      "Integrated backend APIs and data models",
      "Production-ready deployment setup",
    ],
    iconName: "layers",
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Clean, accessible, and responsive interfaces built with modern semantic HTML, CSS, Tailwind CSS, React.js, and Next.js.",
    deliverables: [
      "Reusable component systems",
      "Mobile-first responsive layouts",
      "Form validation and client state handling",
    ],
    iconName: "layout",
  },
  {
    id: "backend-api",
    title: "Backend and REST API Development",
    description:
      "Structured server-side services and RESTful APIs built with Node.js and Express.js for predictable client-server communication.",
    deliverables: [
      "Modular REST endpoint design",
      "Request validation and error handling",
      "Real-time communication integration",
    ],
    iconName: "server",
  },
  {
    id: "database",
    title: "Database Design and Integration",
    description:
      "Practical relational and document database modeling with PostgreSQL and MongoDB tailored to application query patterns.",
    deliverables: [
      "Schema and collection structure design",
      "Query optimization and data integrity",
      "Seamless backend ORM or driver integration",
    ],
    iconName: "database",
  },
];
