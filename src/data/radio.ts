export type Track = { title: string; credit: string; src: string };

/**
 * Midnight Radio plays these in order. Add only music you own or have a licence for.
 * With an empty list the player shows itself as off air.
 */
export const tracks: Track[] = [
  { title: "Blue Hour Loop", credit: "Synthesised in code for this site", src: "/audio/blue-hour-loop.mp3" },
];
