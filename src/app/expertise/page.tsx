import { SkillSection } from "@/components/skills/SkillSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Technical Expertise", "Frontend, mobile, backend, database, API integration and design skills, each linked to the project where it was used.", "/expertise");

export default function ExpertisePage() {
  return (
    <>
      <header className="wrap page-head">
        <h1>Technical expertise</h1>
        <p className="lead">No percentages. Each skill says how I have used it, and links to the project where that is confirmed.</p>
      </header>
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}><SkillSection /></div>
    </>
  );
}
