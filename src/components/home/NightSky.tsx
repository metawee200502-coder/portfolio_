"use client";

import { useEffect, useRef } from "react";
import styles from "./home.module.css";

/** Fixed positions, so the server and the browser draw the same sky. */
const stars = (() => {
  let seed = 7;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Highest first: narrow screens keep only the stars above the roof.
  return Array.from({ length: 46 }, () => ({ left: next() * 35, top: 7 + next() ** 1.5 * 52, duration: 2.5 + next() * 5, delay: next() * -6 })).sort((a, b) => a.top - b.top);
})();

/** Stars, drifting mist, a scene that leans with the mouse, and guests passing the lit windows. */
export function NightSky() {
  const sky = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = sky.current?.parentElement;
    const scene = hero?.querySelector<HTMLElement>("[data-scene]");
    if (!hero || !scene || !document.documentElement.classList.contains("motion")) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      scene.style.setProperty("--px", `${(0.5 - event.clientX / innerWidth) * 16}px`);
      scene.style.setProperty("--py", `${(0.5 - event.clientY / innerHeight) * 10}px`);
    };
    const windows = [...scene.querySelectorAll<HTMLElement>("nav a")];
    let leaving: ReturnType<typeof setTimeout>;
    const walk = setInterval(() => {
      if (document.hidden || scrollY > hero.offsetHeight) return;
      const room = windows[Math.floor(Math.random() * windows.length)];
      room.dataset.guest = "";
      leaving = setTimeout(() => delete room.dataset.guest, 5000);
    }, 5600);

    hero.addEventListener("pointermove", onMove);
    return () => { hero.removeEventListener("pointermove", onMove); clearInterval(walk); clearTimeout(leaving); };
  }, []);

  return (
    <div ref={sky} className={styles.sky} aria-hidden="true">
      {stars.map((star, index) => (
        <s key={index} style={{ left: `${star.left.toFixed(2)}%`, top: `${star.top.toFixed(2)}%`, animationDuration: `${star.duration.toFixed(2)}s`, animationDelay: `${star.delay.toFixed(2)}s` }} />
      ))}
      <u /><u />
    </div>
  );
}
