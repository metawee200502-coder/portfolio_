import Link from "next/link";
import type { Metadata } from "next";
import { FlipBoard } from "@/components/home/FlipBoard";
import { HotelScene } from "@/components/home/HotelScene";
import { NightSky } from "@/components/home/NightSky";
import { ExternalLink } from "@/components/layout/ExternalLink";
import { ThemedImage } from "@/components/layout/ThemedImage";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { SkillLightsPanel } from "@/components/skills/SkillLightsPanel";
import { SkillSection } from "@/components/skills/SkillSection";
import { coursework } from "@/data/coursework";
import { projects } from "@/data/projects";
import { contact, owner } from "@/data/site";
import { skillCategories } from "@/data/skills";
import styles from "@/components/home/home.module.css";
import { T } from "@/components/i18n/T";
import { Title } from "@/components/motion/Title";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const figures = [
  { value: projects.length, label: <T key="projects">projects</T> },
  { value: coursework.length, label: <T key="related courses">related courses</T> },
  { value: skillCategories.flatMap((category) => category.groups.flatMap((group) => group.skills)).length, label: <T key="skills and tools">skills and tools</T> },
  { value: new Set(projects.map((project) => project.period.split(",")[0])).size, label: <T key="years of study">years of study</T> },
];

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap ${styles.copy}`}>
          <Title as="h1">Creating digital experiences with purpose and feeling.</Title>
          <p><T>{`I’m ${owner.name}, a web and mobile developer who also designs the interfaces I build.`}</T></p>
          <div className={`actions ${styles.heroActions}`}>
            <Link href="/works" className="button"><T>View works</T></Link>
            <Link href="/about" className="button"><T>About me</T></Link>
          </div>
        </div>
        <HotelScene />
        <p className={`wrap ${styles.hint}`}><T>Each lit room opens a project.</T></p>
        <NightSky />
      </section>

      <section className="section" aria-label="Introduction">
        <div className={`wrap ${styles.intro}`}>
          <p className={styles.statement}>
            <T>I like the point where a design decision becomes working code. This portfolio collects seven academic projects made there, from a full-stack marketplace to a native iOS app.</T>
          </p>
          <p className={styles.introSide}><T>Each project lists what I was responsible for, what the team shared, and where to see the source or the design.</T></p>
        </div>
        <FlipBoard figures={figures} />
      </section>

      <section className="section ruled" aria-labelledby="selected">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <Title id="selected">Selected projects</Title>
            <Link href="/works" className="link"><T>See all seven projects</T></Link>
          </div>
          <ProjectGrid />
        </div>
      </section>

      <section className="section ruled" aria-labelledby="expertise">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <Title id="expertise">Technical expertise</Title>
            <Link href="/expertise" className="link"><T>See where each skill was used</T></Link>
          </div>
          <SkillLightsPanel />
          <SkillSection preview />
        </div>
      </section>

      <section className="section ruled" aria-labelledby="about">
        <div className={`wrap ${styles.about}`} data-reveal>
          <div className={`veil ${styles.aboutArt}`}>
            <ThemedImage src="/images/portrait.webp" alt={`Portrait of ${owner.name}`} width={960} height={1200} sizes="(max-width: 60rem) 100vw, 520px" />
          </div>
          <div className={styles.aboutText}>
            <Title id="about">Design and code, by the same hand</Title>
            <p className={styles.name}>{owner.name}</p>
            <p className="lead"><T>I’m interested in building digital experiences through thoughtful design and practical technology. In most of my projects I worked on both the interface design and the frontend.</T></p>
            <Link href="/about" className="link"><T>More about me</T></Link>
          </div>
        </div>
      </section>

      <section className={`section ${styles.contact}`} aria-labelledby="contact">
        <div className={`wrap ${styles.contactInner}`}>
          <Title id="contact">Looking for an intern or a junior developer?</Title>
          <p className="lead"><T>I’m looking for web, frontend and software development roles where I can keep learning by building.</T></p>
          <div className="actions">
            <Link href="/contact" className="button"><T>Contact me</T></Link>
            <ExternalLink href={contact.github.href} className="button"><T>See my GitHub</T></ExternalLink>
          </div>
        </div>
      </section>
    </>
  );
}
