"use client";

import { useEffect, useRef } from "react";
import styles from "./home.module.css";

/** Figures on a split-flap board. The page always holds the final numbers; only the turning is added here. */
export function FlipBoard({ figures }: { figures: { value: number; label: React.ReactNode }[] }) {
  const board = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const element = board.current;
    if (!element || !document.documentElement.classList.contains("motion")) return;
    const timers: ReturnType<typeof setInterval>[] = [];
    const flaps = [...element.querySelectorAll<HTMLElement>("[data-digit]")];
    const settle = () => flaps.forEach((flap) => { flap.textContent = flap.dataset.digit!; });

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      flaps.forEach((flap, index) => {
        const steps = 9 + index * 2;
        let step = 0;
        timers[index] = setInterval(() => {
          step += 1;
          flap.textContent = String((Number(flap.dataset.digit) + 100 - steps + step) % 10);
          flap.animate([{ transform: "rotateX(-55deg)", filter: "brightness(0.6)" }, {}], 85);
          if (step === steps) clearInterval(timers[index]);
        }, 85);
      });
    }, { threshold: 0.4 });
    observer.observe(element);
    return () => { observer.disconnect(); timers.forEach(clearInterval); settle(); };
  }, []);

  return (
    <dl ref={board} className={`wrap ${styles.board}`}>
      {figures.map(({ value, label }, position) => (
        <div key={position}>
          <dt>{label}</dt>
          <dd>
            <span className="sr-only">{value}</span>
            {[...String(value).padStart(2, "0")].map((digit, index) => <span key={index} data-digit={digit} aria-hidden="true">{digit}</span>)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
