"use client";

import { Both } from "@/components/i18n/Both";
import styles from "./layout.module.css";

const save = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch {} };

/** Switches the whole site between English and Thai. The script in layout.tsx restores the choice on the next visit. */
export function LanguageSwitch() {
  const change = () => {
    const root = document.documentElement;
    const next = root.dataset.lang === "th" ? "en" : "th";
    root.dataset.lang = root.lang = next;
    save("lang", next);
  };
  return (
    <button type="button" className={styles.language} onClick={change}>
      <Both en={<><span className="sr-only">Switch to Thai </span>TH</>} th={<><span className="sr-only">เปลี่ยนเป็นภาษาอังกฤษ </span>EN</>} />
    </button>
  );
}

/** The quiet dot in the footer: turns the site wine red, or back to blue. */
export function ThemeDot() {
  const change = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "red" ? "blue" : "red";
    root.dataset.theme = next;
    save("theme", next);
  };
  return (
    <button type="button" className={styles.themeDot} onClick={change}>
      <span className="sr-only"><Both en="Change the colour of the site" th="เปลี่ยนสีของเว็บไซต์" /></span>
    </button>
  );
}
