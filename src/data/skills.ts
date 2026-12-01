import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    summary: "Core languages used for systems thinking, algorithmic problem solving, and application development.",
    skills: ["C", "C++", "Java", "JavaScript"],
  },
  {
    id: "frontend",
    title: "Frontend",
    summary: "Responsive, accessible user interfaces built with modern component architectures.",
    skills: ["HTML", "CSS", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    summary: "Server-side application logic, routing, authentication flows, and structured API endpoints.",
    skills: ["Node.js", "Express.js", "REST API Development"],
  },
  {
    id: "databases",
    title: "Databases",
    summary: "Relational and document-oriented schema design, indexing, and spatial or transactional querying.",
    skills: ["MongoDB", "PostgreSQL"],
  },
  {
    id: "tools",
    title: "Tools",
    summary: "Source control, branching workflows, and collaborative engineering tooling.",
    skills: ["Git", "GitHub"],
  },
  {
    id: "core-cs",
    title: "Core Computer Science",
    summary: "Foundational computer science principles applied to performance, reliability, and clean architecture.",
    skills: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];
