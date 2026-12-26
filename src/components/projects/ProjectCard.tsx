import Image from "next/image";
import Link from "next/link";
import { T } from "@/components/i18n/T";
import { phonesOf, type Project } from "@/data/projects";
import { RoomKey } from "./RoomKey";
import styles from "./projects.module.css";

export type CardLayout = "lead" | "split" | "phones";

function Visual({ project, layout }: { project: Project; layout: CardLayout }) {
  if (layout === "phones") {
    return (
      <div className={`veil tilt ${styles.phoneStage}`}>
        {phonesOf(project).slice(1, 4).map((image) => (
          <Image key={image.src} src={image.src} alt="" width={560} height={1212} sizes="(max-width: 60rem) 28vw, 180px" />
        ))}
      </div>
    );
  }
  const overlay = layout === "lead" ? phonesOf(project)[0] : phonesOf(project).at(-1);
  return (
    <div className={`veil ${styles.wideStage}`}>
      <div className="tilt"><Image src={project.cover.src} alt="" width={1440} height={900} sizes="(max-width: 60rem) 100vw, 900px" /></div>
      {overlay && <Image className={styles.overlay} src={overlay.src} alt="" width={560} height={1212} sizes="170px" />}
    </div>
  );
}

/** Year 3, Semester 1 is room 301. */
const roomNumber = (period: string) => (period.match(/\d/g) ?? []).join("0");

/** One featured project. The layout changes with the kind of screens the project has. */
export function ProjectCard({ project, layout, headingLevel: Heading = "h3" }: { project: Project; layout: CardLayout; headingLevel?: "h2" | "h3" }) {
  return (
    <article className={styles.card} data-layout={layout} data-tilts>
      <div className={styles.stage} data-reveal>
        <Visual project={project} layout={layout} />
        <RoomKey project={project.name} period={<T>{project.period}</T>} room={roomNumber(project.period)} role={project.role.map((item) => <T key={item}>{item}</T>)} />
      </div>
      <div className={styles.cardText}>
        <Heading><Link href={`/works/${project.id}`} className={styles.cardLink}>{project.name}</Link></Heading>
        <p><T>{project.summary}</T></p>
        <dl className={styles.cardFacts}>
          <div><dt className="sr-only"><T>Category</T></dt><dd><T>{project.category}</T></dd></div>
          <div><dt className="sr-only"><T>Academic period</T></dt><dd><T>{project.period}</T></dd></div>
          <div><dt className="sr-only"><T>Main technologies</T></dt><dd>{project.mainTech.join(", ")}</dd></div>
        </dl>
        <span className={`link ${styles.view}`} aria-hidden="true"><T>View project</T></span>
      </div>
    </article>
  );
}
