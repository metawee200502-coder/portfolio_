"use client";

import { useId, useState } from "react";
import { Both } from "@/components/i18n/Both";
import styles from "./projects.module.css";

/** A room key that slides out of a project image with my role. */
export function RoomKey({ project, period, room, role }: { project: string; period: React.ReactNode; room: string; role: React.ReactNode[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={styles.keyBox}>
      <div id={id} className={styles.key} data-open={open}>
        <strong>{room}</strong>
        <span>{period}</span>
        <p><Both en="My role" th="หน้าที่ของฉัน" /></p>
        <ul>{role.map((item, index) => <li key={index}>{item}</li>)}</ul>
      </div>
      <button type="button" className={styles.keyButton} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? <Both en="Close" th="ปิด" /> : <Both en="My role" th="หน้าที่ของฉัน" />}<span className="sr-only"> <Both en="in" th="ใน" /> {project}</span>
      </button>
    </div>
  );
}
