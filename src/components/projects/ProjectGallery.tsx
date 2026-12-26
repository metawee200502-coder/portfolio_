import Image from "next/image";
import { Title } from "@/components/motion/Title";
import type { Project } from "@/data/projects";
import styles from "./projects.module.css";

const size = { wide: [1440, 900], phone: [560, 1212], tablet: [560, 751] } as const;

export function ProjectGallery({ project }: { project: Project }) {
  if (!project.gallery.length) return null;
  return (
    <section className="section ruled" aria-labelledby="gallery">
      <div className="wrap">
        <div className={styles.galleryHead}>
          <Title id="gallery">Project gallery</Title>
          {project.galleryNote && <p>{project.galleryNote}</p>}
        </div>
        {project.gallery.map((group, index) => (
          <div key={group.title ?? index} className={styles.galleryGroup}>
            {group.title && <h3>{group.title}</h3>}
            <div className={styles.shots} data-kind={group.images[0].kind}>
              {group.images.map((image) => (
                <figure key={image.caption} data-kind={image.kind} data-reveal data-loupe>
                  <Image className="veil" src={image.src} alt={image.alt} width={size[image.kind][0]} height={size[image.kind][1]} sizes={image.kind === "wide" ? "(max-width: 60rem) 100vw, 660px" : "260px"} />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
