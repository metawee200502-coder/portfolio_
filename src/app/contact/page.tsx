import { ExternalLink } from "@/components/layout/ExternalLink";
import { T } from "@/components/i18n/T";
import { Title } from "@/components/motion/Title";
import { contact, owner } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "../pages.module.css";

export const metadata = pageMetadata("Contact", "Get in touch about internships and junior developer roles in web, frontend and software development.", "/contact");

export default function ContactPage() {
  return (
    <>
      <header className="wrap page-head">
        <Title as="h1">Contact</Title>
        <p className="lead"><T>I’m looking for web application internships and junior roles in web, frontend or software development.</T></p>
      </header>
      <section className="wrap" aria-label="Contact details" style={{ paddingBottom: "var(--section)" }}>
        <dl className={styles.rows}>
          <div><dt><T>Name</T></dt><dd>{owner.name}</dd></div>
          <div>
            <dt><T>Email</T></dt>
            <dd>{contact.email ? <a className="link" href={`mailto:${contact.email}`}>{contact.email}</a> : <span className={styles.pending}><T>Address to be added</T></span>}</dd>
          </div>
          <div><dt>GitHub</dt><dd><ExternalLink href={contact.github.href}>{contact.github.label}</ExternalLink></dd></div>
          {contact.links.map((link) => <div key={link.href}><dt>{link.label}</dt><dd><ExternalLink href={link.href}>{link.label}</ExternalLink></dd></div>)}
          {contact.resume && <div><dt><T>Resume</T></dt><dd><a className="link" href={contact.resume} download><T>Download resume</T></a></dd></div>}
        </dl>
      </section>
    </>
  );
}
