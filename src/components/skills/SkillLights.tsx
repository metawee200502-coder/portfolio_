"use client";

import Link from "next/link";
import { useState } from "react";
import { Both } from "@/components/i18n/Both";
import { ThemedImage } from "@/components/layout/ThemedImage";
import type { ProjectId } from "@/data/projects";
import styles from "./skills.module.css";

type Room = { id: ProjectId; name: string; left: number; top: number };

/** The part of the hotel artwork that holds the seven windows, in percent. */
const crop = { left: 47.5, top: 23, width: 47, height: 56 };
const frame: React.CSSProperties = {
  width: `${10000 / crop.width}%`,
  left: `${(-crop.left / crop.width) * 100}%`,
  top: `${(-crop.top / crop.height) * 100}%`,
};

/** Choose a skill, and the windows of the projects that used it light up. */
export function SkillLights({ skills, rooms, initial }: { skills: { name: string; projects: ProjectId[] }[]; rooms: Room[]; initial: string }) {
  const [chosen, setChosen] = useState(initial);
  const lit = skills.find((skill) => skill.name === chosen)?.projects ?? [];

  return (
    <div className={styles.lights}>
      <div className={styles.facade}>
        <div style={frame}>
          <ThemedImage src="/images/hotel.webp" alt="" width={2400} height={1350} sizes="1440px" />
          {rooms.map((room) => (
            <Link key={room.id} href={`/works/${room.id}`} aria-label={room.name} title={room.name} data-on={lit.includes(room.id) || undefined} style={{ left: `${room.left}%`, top: `${room.top}%` }} />
          ))}
        </div>
      </div>
      <div className={styles.desk}>
        <p className={styles.deskTitle} id="skill-lights"><Both en="Choose a skill. The lit rooms used it." th="เลือกทักษะ แล้วห้องที่ใช้ทักษะนั้นจะเปิดไฟ" /></p>
        <div className={styles.chips} role="group" aria-labelledby="skill-lights">
          {skills.map(({ name }) => <button key={name} type="button" aria-pressed={name === chosen} onClick={() => setChosen(name)}>{name}</button>)}
        </div>
        <p className={styles.used} aria-live="polite">
          {rooms.filter((room) => lit.includes(room.id)).map((room, index) => (
            <span key={room.id}>{index > 0 && ", "}<Link className="link" href={`/works/${room.id}`}>{room.name}</Link></span>
          ))}
        </p>
      </div>
    </div>
  );
}
