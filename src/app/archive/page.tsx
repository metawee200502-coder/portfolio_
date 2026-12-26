import Link from "next/link";
import { ExternalLink } from "@/components/layout/ExternalLink";
import { Title } from "@/components/motion/Title";
import { notes } from "@/data/archive";
import { getProject, linkLabels, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import styles from "../pages.module.css";

export const metadata = pageMetadata("Digital Archive", "Development notes and every repository, design file and presentation behind the projects.", "/archive");

export default function ArchivePage() {
  return (
    <>
      <header className="wrap page-head">
        <Title as="h1">Digital archive</Title>
        <p className="lead">Notes from the work, and the source material behind every project.</p>
      </header>
      <section className="section ruled" aria-labelledby="notes">
        <div className="wrap">
          <Title id="notes" style={{ marginBottom: "3rem" }}>Development notes</Title>
          <div className={styles.notes}>
            {notes.map((note) => (
              <article key={note.title}>
                <h3>{note.title}</h3>
                <p>{note.body}</p>
                <Link className="link" href={`/works/${note.projectId}`}>{getProject(note.projectId).name}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section ruled" aria-labelledby="references">
        <div className="wrap">
          <Title id="references" style={{ marginBottom: "2.5rem" }}>Project references</Title>
          <ul className={styles.rows}>
            {projects.filter((project) => project.links.length > 0).map((project) => (
              <li key={project.id}>
                <h3>{project.name}</h3>
                <div className={styles.links}>
                  {project.links.map((link) => <ExternalLink key={link.href} href={link.href} context={project.name}>{linkLabels[link.kind]}</ExternalLink>)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
