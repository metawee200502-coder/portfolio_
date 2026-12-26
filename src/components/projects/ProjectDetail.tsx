import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/layout/ExternalLink";
import { Title } from "@/components/motion/Title";
import { coursesFor } from "@/data/coursework";
import { linkLabels, projects, type Project } from "@/data/projects";
import { CourseworkSection } from "./CourseworkSection";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectMetadata } from "./ProjectMetadata";
import styles from "./projects.module.css";

function Links({ project }: { project: Project }) {
  if (!project.links.length) return null;
  return (
    <div className="actions">
      {project.links.map((link) => (
        <ExternalLink key={link.href} href={link.href} className="button" context={project.name}>{linkLabels[link.kind]}</ExternalLink>
      ))}
    </div>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const isPhone = project.cover.src.includes("/phone/");
  const heroPhones = project.gallery.flatMap((group) => group.images).filter((image) => image.kind === "phone").slice(1, 4);

  return (
    <article>
      <header className={`wrap page-head ${styles.detailHead}`}>
        <Title as="h1">{project.name}</Title>
        <p className="lead">{project.summary}</p>
        <Links project={project} />
      </header>

      <figure className={`wrap ${styles.cover}`} data-reveal>
        {isPhone ? (
          <div className={`veil ${styles.phoneStage}`} data-large>
            {heroPhones.map((image) => <Image key={image.src} src={image.src} alt={image.alt} width={560} height={1212} sizes="(max-width: 60rem) 30vw, 280px" loading="eager" />)}
          </div>
        ) : (
          <Image className="veil" src={project.cover.src} alt={project.cover.alt} width={1440} height={900} sizes="(max-width: 90rem) 100vw, 1280px" preload />
        )}
      </figure>

      <section className="section" aria-labelledby="overview">
        <div className={`wrap ${styles.overview}`}>
          <div>
            <Title id="overview">Overview</Title>
            <div className={`prose ${styles.overviewText}`}>
              {project.overview.map((text) => <p key={text}>{text}</p>)}
              {project.scopeNote && <p className={styles.note}>{project.scopeNote}</p>}
            </div>
          </div>
          <ProjectMetadata project={project} />
        </div>
      </section>

      <section className="section ruled" aria-labelledby="role">
        <div className={`wrap ${styles.twoCol}`}>
          <Title id="role">My role</Title>
          <div>
            <ul className={styles.roles}>{project.role.map((item) => <li key={item}>{item}</li>)}</ul>
            {project.roleNote && <p className={styles.note}>{project.roleNote}</p>}
          </div>
        </div>
      </section>

      <section className="section ruled" aria-labelledby="features">
        <div className={`wrap ${styles.twoCol}`}>
          <Title id="features">Key features</Title>
          <div className={styles.featureGroups}>
            {project.ai && (
              <div>
                <h3>AI features</h3>
                <dl className={styles.ai}>
                  {project.ai.items.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.body}</dd></div>)}
                </dl>
                <p className={styles.note}>{project.ai.note}</p>
              </div>
            )}
            {project.features.map((group, position) => (
              <div key={group.title ?? position}>
                {(group.title || project.ai) && <h3>{group.title ?? "Marketplace"}</h3>}
                <ul className={styles.features}>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section ruled" aria-labelledby="stack">
        <div className={`wrap ${styles.twoCol}`}>
          <Title id="stack">{project.stackTitle === "Tools" ? "Tools" : "Technology stack"}</Title>
          <div className={styles.stack}>
            {project.stack.map((group, position) => (
              <div key={group.title ?? position}>
                {group.title && <h3>{group.title}</h3>}
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectGallery project={project} />
      <CourseworkSection courses={coursesFor(project.id)} projectName={project.name} />

      <nav className={`ruled ${styles.pager}`} aria-label="More projects">
        <div className="wrap">
          <Link href={`/works/${previous.id}`} rel="prev"><span>Previous project</span><strong>{previous.name}</strong></Link>
          <Link href={`/works/${next.id}`} rel="next"><span>Next project</span><strong>{next.name}</strong></Link>
        </div>
      </nav>
    </article>
  );
}
