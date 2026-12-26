import { T } from "@/components/i18n/T";
import { Title } from "@/components/motion/Title";
import type { SkillCategory as Category } from "@/data/skills";
import { SkillItem } from "./SkillItem";
import styles from "./skills.module.css";

export function SkillCategory({ category }: { category: Category }) {
  return (
    <section id={category.id} className={styles.category} aria-labelledby={`${category.id}-title`}>
      <div className={styles.categoryHead}>
        <Title id={`${category.id}-title`}>{category.name}</Title>
        <p><T>{category.summary}</T></p>
      </div>
      <div>
        {category.groups.map((group, index) => (
          <div key={group.label ?? index} className={styles.group}>
            {group.label && <h3><T>{group.label}</T></h3>}
            <ul>{group.skills.map((skill) => <SkillItem key={skill.name} skill={skill} level={category.level} />)}</ul>
          </div>
        ))}
        {category.footnote && <p className={styles.footnote}><T>{category.footnote}</T></p>}
      </div>
    </section>
  );
}
