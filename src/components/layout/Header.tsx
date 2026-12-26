"use client";

import { Both } from "@/components/i18n/Both";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, owner } from "@/data/site";
import { LanguageSwitch, ThemeSwitch } from "./Preferences";
import styles from "./layout.module.css";

export function Header() {
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wideScreen = window.matchMedia("(min-width: 52rem)");
    const onWide = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    wideScreen.addEventListener("change", onWide);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wideScreen.removeEventListener("change", onWide);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={styles.header} data-open={open}>
      <div className={`wrap ${styles.bar}`}>
        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>{owner.name}</Link>
        <LanguageSwitch />
        <button ref={toggle} type="button" className={styles.toggle} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? <Both en="Close" th="ปิด" /> : <Both en="Menu" th="เมนู" />}
        </button>
        <nav id="site-nav" className={styles.nav} aria-label="Main">
          <ul>
            {navigation.map(({ label, thai, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <Both en={label} th={thai} />
                </Link>
              </li>
            ))}
          </ul>
          <ThemeSwitch />
        </nav>
      </div>
    </header>
  );
}
