import { featuredProjects, type ProjectId } from "@/data/projects";
import { ProjectCard, type CardLayout } from "./ProjectCard";
import styles from "./projects.module.css";

const layouts: Partial<Record<ProjectId, CardLayout>> = { wonwan: "lead", chanel: "split" };

export function ProjectGrid({ headingLevel }: { headingLevel?: "h2" | "h3" }) {
  return (
    <div className={styles.grid}>
      {featuredProjects.map((project) => (
        <ProjectCard key={project.id} project={project} layout={layouts[project.id] ?? "phones"} headingLevel={headingLevel} />
      ))}
    </div>
  );
}
