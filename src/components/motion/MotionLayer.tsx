"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./motion.module.css";

const root = () => document.documentElement;
const animated = () => root().classList.contains("motion");

/** Marks each [data-reveal] element as seen once it enters the screen. globals.css does the rest. */
function useReveals(pathname: string, turning: React.RefObject<boolean>) {
  const first = useRef(true);
  useEffect(() => {
    root().dataset.ready = "";
    const arriving = first.current && root().classList.contains("arriving");
    if (!first.current) root().classList.remove("arriving");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.setAttribute("data-seen", "");
        observer.unobserve(target);
      }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    const start = setTimeout(() => {
      first.current = false;
      document.querySelectorAll("[data-reveal]:not([data-seen])").forEach((element) => observer.observe(element));
    }, arriving ? 1900 : turning.current ? 380 : 0);
    return () => { clearTimeout(start); observer.disconnect(); };
  }, [pathname, turning]);
}

/** A burgundy curtain with the name of the next page, shown between pages. */
function usePageTurn(pathname: string, curtain: React.RefObject<HTMLDivElement | null>, turning: React.RefObject<boolean>, labels: Record<string, string>) {
  const router = useRouter();

  useEffect(() => {
    let timers: ReturnType<typeof setTimeout>[] = [];
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      const sheet = curtain.current;
      if (!link || !sheet || !animated() || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.origin !== location.origin || link.target || link.hasAttribute("download") || link.pathname === location.pathname) return;
      // Next's Link leaves the navigation to us once the default is prevented.
      event.preventDefault();
      if (turning.current) return;
      turning.current = true;
      sheet.firstElementChild!.textContent = labels[link.pathname] ?? "";
      sheet.dataset.state = "closing";
      const href = link.pathname + link.search + link.hash;
      timers = [
        setTimeout(() => router.push(href), 820),
        // Never leave the curtain down if a page fails to load.
        setTimeout(() => { sheet.dataset.state = ""; turning.current = false; }, 6000),
      ];
    };
    document.addEventListener("click", onClick, true);
    return () => { document.removeEventListener("click", onClick, true); timers.forEach(clearTimeout); };
    // Runs again on every page, which also cancels the safety timer.
  }, [pathname, curtain, turning, labels, router]);

  useEffect(() => {
    const sheet = curtain.current;
    if (!sheet || !turning.current) return;
    const open = setTimeout(() => { sheet.dataset.state = "opening"; }, 60);
    const done = setTimeout(() => { sheet.dataset.state = ""; turning.current = false; }, 860);
    return () => { clearTimeout(open); clearTimeout(done); sheet.dataset.state = ""; turning.current = false; };
  }, [pathname, curtain, turning]);
}

/** Lamp light, card tilt and the loupe all follow the mouse. Touch screens skip them. */
function usePointer(lamp: React.RefObject<HTMLDivElement | null>, lens: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    let x = 0, y = 0, lampX = 0, lampY = 0, frame = 0;
    let tilted: HTMLElement | null = null;

    const follow = () => {
      lampX += (x - lampX) * 0.09;
      lampY += (y - lampY) * 0.09;
      if (lamp.current) lamp.current.style.transform = `translate(${lampX}px, ${lampY}px)`;
      frame = Math.abs(x - lampX) + Math.abs(y - lampY) > 0.4 ? requestAnimationFrame(follow) : 0;
    };

    const tilt = (target: Element | null) => {
      const next = target?.closest("[data-tilts]")?.querySelector<HTMLElement>(".tilt") ?? null;
      if (tilted && tilted !== next) { tilted.style.removeProperty("--rx"); tilted.style.removeProperty("--ry"); }
      tilted = next;
      if (!next) return;
      const box = next.getBoundingClientRect();
      const clamp = (value: number) => Math.max(-0.5, Math.min(0.5, value));
      next.style.setProperty("--ry", `${clamp((x - box.x) / box.width - 0.5) * 5}deg`);
      next.style.setProperty("--rx", `${clamp((y - box.y) / box.height - 0.5) * -4}deg`);
    };

    const magnify = (target: Element | null) => {
      const glass = lens.current;
      if (!glass) return;
      const image = target?.closest<HTMLImageElement>("[data-loupe] img");
      glass.toggleAttribute("data-on", Boolean(image));
      if (!image) return;
      const zoom = 2.1, radius = glass.offsetWidth / 2;
      const box = image.getBoundingClientRect();
      // Match object-fit: cover, which large covers use with a 40% vertical position.
      const ratio = image.naturalWidth / image.naturalHeight;
      const width = Math.max(box.width, box.height * ratio), height = width / ratio;
      const atX = x - box.x + (width - box.width) / 2, atY = y - box.y + (height - box.height) * 0.4;
      glass.style.transform = `translate(${x - radius}px, ${y - radius}px)`;
      glass.style.backgroundImage = `url("${image.getAttribute("src")}")`;
      glass.style.backgroundSize = `${width * zoom}px ${height * zoom}px`;
      glass.style.backgroundPosition = `${radius - atX * zoom}px ${radius - atY * zoom}px`;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = event.target instanceof Element ? event.target : null;
      ({ clientX: x, clientY: y } = event);
      magnify(target);
      if (!animated()) return;
      lamp.current?.setAttribute("data-on", "");
      if (!frame) frame = requestAnimationFrame(follow);
      tilt(target);
    };
    const hideLens = () => lens.current?.removeAttribute("data-on");
    const leave = () => { hideLens(); lamp.current?.removeAttribute("data-on"); };

    addEventListener("pointermove", onMove);
    addEventListener("scroll", hideLens, { passive: true });
    root().addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", hideLens);
      root().removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, [lamp, lens]);
}

/** Everything that moves across the whole site. `labels` maps each address to the name on the curtain. */
export function MotionLayer({ labels, name, owner }: { labels: Record<string, string>; name: string; owner: string }) {
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const lamp = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const doors = useRef<HTMLDivElement>(null);
  const turning = useRef(false);

  useReveals(pathname, turning);
  usePageTurn(pathname, curtain, turning, labels);
  usePointer(lamp, lens);

  useEffect(() => {
    const skip = () => doors.current?.setAttribute("data-skip", "");
    addEventListener("keydown", skip, { once: true });
    addEventListener("pointerdown", skip, { once: true });
    return () => { removeEventListener("keydown", skip); removeEventListener("pointerdown", skip); };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={lamp} className={styles.lamp} />
      <div ref={lens} className={styles.lens} />
      <div ref={curtain} className={styles.curtain}><span /></div>
      <div ref={doors} className={styles.doors}>
        <i /><i />
        <div>
          <b>{[...name].map((letter, index) => <span key={index} style={{ "--i": index } as React.CSSProperties}>{letter === " " ? "\u00a0" : letter}</span>)}</b>
          <p>{owner}</p>
        </div>
      </div>
    </div>
  );
}
