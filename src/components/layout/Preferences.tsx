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

/** Turns the site wine red, or back to blue. A small dot in the wide header, a labelled row in the phone menu. */
export function ThemeSwitch() {
  const change = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "red" ? "blue" : "red";
    root.dataset.theme = next;
    save("theme", next);
  };
  return (
    <button type="button" className={styles.theme} onClick={change}>
      <span className="for-blue"><Both en="Switch to red" th="เปลี่ยนเป็นธีมสีแดง" /></span>
      <span className="for-red"><Both en="Switch to blue" th="เปลี่ยนเป็นธีมสีน้ำเงิน" /></span>
    </button>
  );
}
