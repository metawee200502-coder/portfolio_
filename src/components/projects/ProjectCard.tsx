import Image from "next/image";
import Link from "next/link";
import type { Project, ProjectImage } from "@/data/projects";
import { RoomKey } from "./RoomKey";
import styles from "./projects.module.css";

export type CardLayout = "lead" | "split" | "phones";

const phonesOf = (project: Project): ProjectImage[] =>
  project.gallery.flatMap((group) => group.images).filter((image) => image.kind === "phone");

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

/** One featured project. The layout changes with the kind of screens the project has. */
export function ProjectCard({ project, layout, headingLevel: Heading = "h3" }: { project: Project; layout: CardLayout; headingLevel?: "h2" | "h3" }) {
  return (
    <article className={styles.card} data-layout={layout} data-tilts>
      <div className={styles.stage} data-reveal>
        <Visual project={project} layout={layout} />
        <RoomKey project={project.name} period={project.period} role={project.role} />
      </div>
      <div className={styles.cardText}>
        <Heading><Link href={`/works/${project.id}`} className={styles.cardLink}>{project.name}</Link></Heading>
        <p>{project.summary}</p>
        <dl className={styles.cardFacts}>
          <div><dt className="sr-only">Category</dt><dd>{project.category}</dd></div>
          <div><dt className="sr-only">Academic period</dt><dd>{project.period}</dd></div>
          <div><dt className="sr-only">Main technologies</dt><dd>{project.mainTech.join(", ")}</dd></div>
        </dl>
        <span className={`link ${styles.view}`} aria-hidden="true">View project</span>
      </div>
    </article>
  );
}
