import { Both } from "@/components/i18n/Both";

type Props = { href: string; children: React.ReactNode; className?: string; /** Adds context for screen readers, such as the project name. */ context?: string };

export function ExternalLink({ href, children, className = "link", context }: Props) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"><Both en={`${context ? ` for ${context}` : ""} (opens in a new tab)`} th={`${context ? ` ของ ${context}` : ""} (เปิดในแท็บใหม่)`} /></span>
    </a>
  );
}
