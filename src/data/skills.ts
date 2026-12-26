import type { ProjectId } from "./projects";

export type SkillLevel = "Used in Projects" | "Project Experience" | "Fundamentals";

export type Skill = {
  name: string;
  /** Overrides the level of its group. */
  level?: SkillLevel;
  /** Only projects where the use is confirmed. */
  projects?: ProjectId[];
  note?: string;
};

export type SkillGroup = { label?: string; skills: Skill[] };

export type SkillCategory = {
  id: string;
  name: string;
  summary: string;
  level: SkillLevel;
  groups: SkillGroup[];
  footnote?: string;
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    name: "Frontend Development",
    summary: "Responsive pages and interfaces for the web.",
    level: "Used in Projects",
    groups: [
      {
        skills: [
          { name: "HTML", projects: ["wonwan", "chanel"] },
          { name: "CSS", projects: ["wonwan", "chanel"] },
          { name: "JavaScript", projects: ["wonwan", "chanel"] },
        ],
      },
    ],
  },
  {
    id: "mobile",
    name: "Mobile Development",
    summary: "Cross-platform and native iOS applications.",
    level: "Used in Projects",
    groups: [
      {
        skills: [
          { name: "React Native", projects: ["chanel", "spendsense"] },
          { name: "Expo", projects: ["chanel", "spendsense"] },
          { name: "TypeScript", projects: ["chanel"] },
          { name: "Dart", projects: ["supercare"] },
          { name: "Swift", projects: ["sut-findback"] },
          { name: "SwiftUI", projects: ["sut-findback"] },
        ],
      },
    ],
  },
  {
    id: "backend",
    name: "Backend Development",
    summary: "Server-side logic behind a working application.",
    level: "Used in Projects",
    groups: [
      {
        skills: [
          { name: "PHP", projects: ["wonwan"] },
          { name: "Node.js", projects: ["spendsense"], note: "Part of the project stack. My role there was UX/UI and frontend." },
        ],
      },
    ],
  },
  {
    id: "data",
    name: "Database & Backend Services",
    summary: "A relational database, and platforms that provide data and backend services.",
    level: "Used in Projects",
    groups: [
      { label: "Relational database", skills: [{ name: "MySQL", projects: ["wonwan"] }] },
      {
        label: "Backend-as-a-Service",
        skills: [
          { name: "Firebase", projects: ["spendsense"], note: "Part of the project stack. My role there was UX/UI and frontend." },
          { name: "Supabase" },
        ],
      },
    ],
  },
  {
    id: "languages",
    name: "Programming Languages",
    summary: "Foundations studied outside the main project work.",
    level: "Fundamentals",
    groups: [{ skills: [{ name: "Python", note: "Course grade A." }] }],
    footnote:
      "Java and C++ also appear in the SuperCare repository. They are listed as repository exposure, not as personal development experience.",
  },
  {
    id: "integration",
    name: "AI & API Integration",
    summary: "Connecting ready-made services to features people can use.",
    level: "Used in Projects",
    groups: [
      {
        skills: [
          { name: "Gemini API", projects: ["wonwan"], note: "API integration. No custom model was trained." },
          { name: "Google Maps API", projects: ["supercare"] },
          { name: "REST API Integration", projects: ["wonwan", "supercare"] },
        ],
      },
    ],
  },
  {
    id: "design",
    name: "UI/UX Design",
    summary: "Interfaces, flows and presentations planned before code.",
    level: "Used in Projects",
    groups: [
      {
        skills: [
          { name: "Figma", projects: ["wonwan", "chanel", "supercare", "sut-findback"] },
          { name: "Canva", projects: ["hotel-booking", "healthcare-clinic"] },
        ],
      },
    ],
  },
  {
    id: "tools",
    name: "Development Tools",
    summary: "Version control and shared repositories.",
    level: "Used in Projects",
    groups: [
      {
        skills: [
          { name: "Git", projects: ["wonwan", "chanel", "supercare", "spendsense"] },
          { name: "GitHub", projects: ["wonwan", "chanel", "supercare", "spendsense"] },
        ],
      },
    ],
  },
];
