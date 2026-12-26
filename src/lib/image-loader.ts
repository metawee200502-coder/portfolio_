// Static hosting has no image server, so sizes are generated ahead of time:
// `name.webp` plus `name-720.webp` for wide images, and also `-1440` for the hero.
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.endsWith(".webp") || src.includes("/phone/")) return src;
  if (width <= 720) return src.replace(/\.webp$/, "-720.webp");
  if (src === "/images/hotel.webp" && width <= 1440) return "/images/hotel-1440.webp";
  return src;
}
