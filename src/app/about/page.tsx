import Link from "next/link";
import { T } from "@/components/i18n/T";
import { ThemedImage } from "@/components/layout/ThemedImage";
import { Title } from "@/components/motion/Title";
import { CourseworkTable } from "@/components/projects/CourseworkSection";
import { SkillSection } from "@/components/skills/SkillSection";
import { coursework, transcript } from "@/data/coursework";
import { owner } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "../pages.module.css";

export const metadata = pageMetadata("About", "A developer interested in building digital experiences through thoughtful design and practical technology.", "/about");

const Block = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section className="section ruled" aria-labelledby={id}>
    <div className={`wrap ${styles.split}`}><Title id={id}>{title}</Title><div className="prose">{children}</div></div>
  </section>
);

export default function AboutPage() {
  return (
    <>
      <header className={`wrap page-head ${styles.profile}`} data-reveal>
        <ThemedImage className="veil" src="/images/portrait.webp" alt={`Portrait of ${owner.name}`} width={960} height={1200} sizes="(max-width: 60rem) 18rem, 400px" preload />
        <Title as="h1">I design interfaces, then build them.</Title>
        <p className="lead"><T>{`I’m ${owner.name}, a developer interested in building digital experiences through thoughtful design and practical technology.`}</T></p>
      </header>

      <Block id="profile" title="Developer profile">
        <p><T>My work sits between interface design and software development. In most of my projects I handled both the UX/UI and the frontend, so the person drawing the screen was also the person who had to make it work.</T></p>
        <p><T>Two of those projects, Wonwan and CHANEL, I primarily developed on my own. Others were built in groups, and their pages say which parts were mine.</T></p>
      </Block>

      <Block id="background" title="Technical background">
        <p><strong><T>Frontend.</T></strong> <T>I build pages with HTML, CSS and JavaScript, including responsive layouts for desktop, tablet and phone.</T></p>
        <p><strong><T>Mobile.</T></strong> <T>I have worked with React Native and Expo, with Dart, and with Swift and SwiftUI across four projects.</T></p>
        <p><strong><T>Backend and data.</T></strong> <Link className="link" href="/works/wonwan">Wonwan</Link> <T>is where I went furthest beyond the interface. I wrote its PHP backend, designed its MySQL database and integrated the Gemini API. I have also used Firebase and Supabase in projects.</T></p>
      </Block>

      <Block id="approach" title="Design approach">
        <p><T>Design is part of nearly every project here, from system flows and ERDs planned ahead of a build to interface files that sit beside the code. I work in Figma and Canva.</T></p>
        <p><T>I’m drawn to interfaces with a point of view. This site is one: a hotel at blue hour, with a light on for every project.</T></p>
      </Block>

      <Block id="interests" title="Development interests">
        <p><T>My projects keep returning to three things: frontend development, mobile applications, and features that connect an interface to an outside service, such as a map or a language model.</T></p>
      </Block>

      <section className="section ruled" aria-labelledby="tools">
        <div className="wrap">
          <Title id="tools" style={{ marginBottom: "2.5rem" }}>Tools and technologies</Title>
          <SkillSection preview />
        </div>
      </section>

      <section id="academic" className="section ruled" aria-labelledby="academic-title">
        <div className="wrap">
          <Title id="academic-title" style={{ marginBottom: "2.5rem" }}>Academic background</Title>
          <dl className={styles.facts}>
            <div><dt>GPAX</dt><dd>{transcript.gpax}</dd></div>
            <div><dt><T>Credits earned</T></dt><dd>{transcript.creditsEarned}</dd></div>
          </dl>
          <h3 style={{ marginBottom: "0.75rem" }}><T>Related coursework</T></h3>
          <p style={{ marginBottom: "2rem", maxWidth: "38rem" }}><T>Eight courses connect to the seven projects. Grades belong to the course, not to the project, and GPAX covers the whole transcript.</T></p>
          <CourseworkTable courses={coursework} caption={<T>Courses related to the projects, with grades</T>} showProject />
        </div>
      </section>
    </>
  );
}
