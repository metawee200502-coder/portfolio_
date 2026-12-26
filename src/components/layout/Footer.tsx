import { Both } from "@/components/i18n/Both";
import { T } from "@/components/i18n/T";
import Link from "next/link";
import { contact, navigation, site } from "@/data/site";
import { ExternalLink } from "./ExternalLink";
import { ThemeDot } from "./Preferences";
import styles from "./layout.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.footerInner}`}>
        <div>
          <Link href="/" className={styles.footerBrand}>{site.name}</Link>
          <p className={styles.tagline}><T>Personal developer portfolio</T><ThemeDot /></p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {navigation.map(({ label, thai, href }) => <li key={href}><Link href={href}><Both en={label} th={thai} /></Link></li>)}
            {contact.email && <li><a href={`mailto:${contact.email}`}><T>Email</T></a></li>}
            <li><ExternalLink href={contact.github.href} className="">GitHub</ExternalLink></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
