import { T } from "@/components/i18n/T";
import { Title } from "@/components/motion/Title";
import { SkillLightsPanel } from "@/components/skills/SkillLightsPanel";
import { SkillSection } from "@/components/skills/SkillSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Technical Expertise", "Frontend, mobile, backend, database, API integration and design skills, each linked to the project where it was used.", "/expertise");

export default function ExpertisePage() {
  return (
    <>
      <header className="wrap page-head">
        <Title as="h1">Technical expertise</Title>
        <p className="lead"><T>No percentages. Each skill says how I have used it, and links to the project where that is confirmed.</T></p>
      </header>
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}><SkillLightsPanel /><SkillSection /></div>
    </>
  );
}
