import Link from "next/link";
import { contact, navigation, owner, site } from "@/data/site";
import { ExternalLink } from "./ExternalLink";
import styles from "./layout.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.footerInner}`}>
        <div>
          <Link href="/" className={styles.footerBrand}>{site.name}</Link>
          <p>{owner.name}, personal developer portfolio</p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {navigation.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}
            {contact.email && <li><a href={`mailto:${contact.email}`}>Email</a></li>}
            <li><ExternalLink href={contact.github.href} className="">GitHub</ExternalLink></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
