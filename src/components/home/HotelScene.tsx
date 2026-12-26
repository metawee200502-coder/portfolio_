import Link from "next/link";
import { ThemedImage } from "@/components/layout/ThemedImage";
import { projects } from "@/data/projects";
import styles from "./home.module.css";

/** Position of each lit window as a percentage of the artwork. Printed by design/render-scene.mjs. */
export const windows = [
  [58.083, 41.333], [70.583, 54.074], [83.083, 28.593], [89.333, 54.074], [51.833, 66.815], [76.833, 66.815], [64.333, 28.593],
];

export function HotelArtwork() {
  return <ThemedImage src="/images/hotel.webp" alt="" width={2400} height={1350} sizes="(max-width: 60rem) 1440px, max(100vw, 178vh)" preload />;
}

/** The hotel facade. Seven windows are lit, and each one opens a project. */
export function HotelScene() {
  return (
    <div className={styles.scene} data-scene>
      <HotelArtwork />
      <nav aria-label="Projects, one per lit window">
        {projects.map((project, index) => (
          <Link
            key={project.id}
            href={`/works/${project.id}`}
            className={styles.window}
            style={{ left: `${windows[index][0]}%`, top: `${windows[index][1]}%`, "--order": index } as React.CSSProperties}
          >
            <i aria-hidden="true" />
            <span>{project.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
