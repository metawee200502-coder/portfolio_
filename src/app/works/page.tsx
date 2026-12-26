import Image from "next/image";
import Link from "next/link";
import { Title } from "@/components/motion/Title";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import styles from "@/components/projects/projects.module.css";
import { archiveProjects, phonesOf } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Works", "Seven web and mobile projects: Wonwan, CHANEL, SuperCare, SpendSense, SUT FindBack and two early web projects.", "/works");

export default function WorksPage() {
  return (
    <>
      <header className="wrap page-head">
        <Title as="h1">Works</Title>
        <p className="lead">Seven projects from three years of study, across web, mobile and system design.</p>
        <nav className="actions" aria-label="On this page">
          <a className="link" href="#featured">Featured works</a>
          <a className="link" href="#archive">Project archive</a>
        </nav>
      </header>
      <section id="featured" className="section ruled" aria-label="Featured works">
        <div className="wrap"><ProjectGrid headingLevel="h2" /></div>
      </section>
      <section id="archive" className="section ruled" aria-labelledby="archive-title">
        <div className="wrap">
          <Title id="archive-title" style={{ marginBottom: "2.5rem" }}>Project archive</Title>
          <ul className={styles.list}>
            {archiveProjects.map((project) => (
              <li key={project.id} data-reveal>
                {project.cover.src.includes("/phone/") ? (
                  <div className={`veil ${styles.phoneThumb}`}>
                    {phonesOf(project).slice(1, 4).map((image) => <Image key={image.src} src={image.src} alt="" width={560} height={1212} sizes="(max-width: 40rem) 25vw, 60px" />)}
                  </div>
                ) : (
                  <Image className="veil" src={project.cover.src} alt="" width={1440} height={900} sizes="(max-width: 40rem) 100vw, 240px" />
                )}
                <div className={styles.listText}>
                  <h3><Link className={styles.cardLink} href={`/works/${project.id}`}>{project.name}</Link></h3>
                  <p>{project.summary}</p>
                  <p className="mono">{project.period} / {project.mainTech.join(", ")}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
