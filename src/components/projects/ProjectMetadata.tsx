import { T } from "@/components/i18n/T";
import type { Project } from "@/data/projects";
import styles from "./projects.module.css";

/** Facts about a project. A row only appears when its value is confirmed. */
export function ProjectMetadata({ project }: { project: Project }) {
  const rows = [
    ["Category", project.category],
    ["Academic period", project.period],
    ["Project type", project.type],
    ["Team", project.team],
  ].filter((row): row is [string, string] => Boolean(row[1]));
  return (
    <dl className={styles.meta}>
      {rows.map(([term, value]) => <div key={term}><dt><T>{term}</T></dt><dd><T>{value}</T></dd></div>)}
    </dl>
  );
}
