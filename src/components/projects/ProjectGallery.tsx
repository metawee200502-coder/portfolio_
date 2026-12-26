import Image from "next/image";
import { T } from "@/components/i18n/T";
import { Title } from "@/components/motion/Title";
import type { Project } from "@/data/projects";
import styles from "./projects.module.css";

/** Feature names, the same in both languages. */
const named = new Set(["Mood Match", "Story Preference Search"]);

const size = { wide: [1440, 900], phone: [560, 1212], tablet: [560, 751] } as const;

export function ProjectGallery({ project }: { project: Project }) {
  if (!project.gallery.length) return null;
  return (
    <section className="section ruled" aria-labelledby="gallery">
      <div className="wrap">
        <div className={styles.galleryHead}>
          <Title id="gallery">Project gallery</Title>
          {project.galleryNote && <p><T>{project.galleryNote}</T></p>}
        </div>
        {project.gallery.map((group, index) => (
          <div key={group.title ?? index} className={styles.galleryGroup}>
            {group.title && <h3><T>{group.title}</T></h3>}
            <div className={styles.shots} data-kind={group.images[0].kind}>
              {group.images.map((image) => (
                <figure key={image.caption} data-kind={image.kind} data-reveal>
                  <Image className="veil" src={image.src} alt={image.alt} width={size[image.kind][0]} height={size[image.kind][1]} sizes={image.kind === "wide" ? "(max-width: 60rem) 100vw, 660px" : "260px"} />
                  <figcaption>{named.has(image.caption) ? image.caption : <T>{image.caption}</T>}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
