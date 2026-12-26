import Link from "next/link";
import { T } from "@/components/i18n/T";
import { skillCategories } from "@/data/skills";
import { SkillCategory } from "./SkillCategory";
import styles from "./skills.module.css";

/** `preview` is the short index used on the homepage and About page. */
export function SkillSection({ preview = false }: { preview?: boolean }) {
  if (!preview) return <>{skillCategories.map((category) => <SkillCategory key={category.id} category={category} />)}</>;
  return (
    <dl className={styles.index}>
      {skillCategories.map((category) => (
        <div key={category.id}>
          <dt><Link href={`/expertise#${category.id}`}><T>{category.name}</T></Link></dt>
          <dd>{category.groups.flatMap((group) => group.skills.map((skill) => skill.name)).join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
