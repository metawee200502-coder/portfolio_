import Link from "next/link";
import { T } from "@/components/i18n/T";
import { getProject } from "@/data/projects";
import type { Skill, SkillLevel } from "@/data/skills";
import styles from "./skills.module.css";

export function SkillItem({ skill, level }: { skill: Skill; level: SkillLevel }) {
  return (
    <li className={styles.item}>
      <span className={styles.name}>{skill.name}</span>
      <span className={styles.level}><T>{skill.level ?? level}</T></span>
      <span className={styles.where}>
        {skill.projects?.map((id, index) => (
          <span key={id}>{index > 0 && ", "}<Link className="link" href={`/works/${id}`}>{getProject(id).name.replace(" Website & Mobile App", "")}</Link></span>
        ))}
        {skill.note && <span className={styles.skillNote}><T>{skill.note}</T></span>}
      </span>
    </li>
  );
}
