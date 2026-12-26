"use client";

import { useRef, useState } from "react";
import { Both } from "@/components/i18n/Both";
import { tracks } from "@/data/radio";
import styles from "./radio.module.css";

type Status = "idle" | "loading" | "playing" | "unavailable";

/** Manual music player. Nothing is downloaded or played until the visitor presses Play. */
export function MidnightRadio() {
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<Status>(tracks.length ? "idle" : "unavailable");
  const [progress, setProgress] = useState(0);
  const track = tracks[index];
  const offAir = status === "unavailable";
  const active = status === "playing" || status === "loading";

  async function toggle() {
    const player = audio.current;
    if (!player || offAir) return;
    if (active) return player.pause();
    setStatus("loading");
    try {
      await player.play();
    } catch (error) {
      // Pausing while a track is still loading rejects with AbortError, which is not a failure.
      setStatus(error instanceof DOMException && error.name === "AbortError" ? "idle" : "unavailable");
    }
  }

  function next() {
    const player = audio.current;
    if (!player) return;
    const following = (index + 1) % tracks.length;
    setIndex(following);
    player.src = tracks[following].src;
    void player.play().catch(() => setStatus("unavailable"));
  }

  return (
    <aside className={styles.radio} aria-label="Midnight Radio" data-status={status}>
      <button type="button" className={styles.play} onClick={toggle} disabled={offAir}>
        <span className="sr-only">{active ? <Both en="Pause Midnight Radio" th="หยุด Midnight Radio" /> : <Both en="Play Midnight Radio" th="เล่น Midnight Radio" />}</span>
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          {active ? <path d="M6 4h3v12H6zM11 4h3v12h-3z" /> : <path d="M6.5 3.8v12.4L16 10z" />}
        </svg>
      </button>
      <div className={styles.body}>
        <p className={styles.title} title={track && !offAir ? track.credit : undefined}>
          {offAir ? <Both en="Midnight Radio is off air" th="Midnight Radio ปิดสถานีอยู่" /> : active && track ? track.title : "Midnight Radio"}
        </p>
        <div className={styles.dial} aria-hidden="true"><span style={{ left: `${progress * 100}%` }} /></div>
      </div>
      {track && (
        <audio
          ref={audio}
          src={tracks[0].src}
          preload="none"
          loop={tracks.length === 1}
          onPlaying={() => setStatus("playing")}
          onPause={() => setStatus((current) => (current === "unavailable" ? current : "idle"))}
          onError={() => setStatus("unavailable")}
          onEnded={next}
          onTimeUpdate={(event) => {
            const { currentTime, duration } = event.currentTarget;
            setProgress(duration ? currentTime / duration : 0);
          }}
        />
      )}
    </aside>
  );
}
