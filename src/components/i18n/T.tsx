import { thai } from "@/data/th";
import { Both } from "./Both";

/** English text with its Thai from src/data/th.ts. For server components; client components use <Both>. */
export function T({ children }: { children: string }) {
  return <Both en={children} th={thai(children).replaceAll("|", "")} />;
}
