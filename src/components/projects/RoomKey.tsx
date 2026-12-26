"use client";

import { useId, useState } from "react";
import styles from "./projects.module.css";

/** A room key that slides out of a project image with my role. Year 3, Semester 1 is room 301. */
export function RoomKey({ project, period, role }: { project: string; period: string; role: string[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const [year, semester] = period.match(/\d/g) ?? [];

  return (
    <div className={styles.keyBox}>
      <div id={id} className={styles.key} data-open={open}>
        <strong>{year}0{semester}</strong>
        <span>{period}</span>
        <p>My role</p>
        <ul>{role.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <button type="button" className={styles.keyButton} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? "Close" : "My role"}<span className="sr-only"> in {project}</span>
      </button>
    </div>
  );
}
