import { windows } from "@/components/home/HotelScene";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { SkillLights } from "./SkillLights";

const rooms = projects.map(({ id, name }, index) => ({ id, name, left: windows[index][0], top: windows[index][1] }));

/** Skills without a confirmed project have no window to light, so they stay in the list below. */
const skills = skillCategories
  .flatMap((category) => category.groups.flatMap((group) => group.skills))
  .flatMap(({ name, projects: used }) => (used ? [{ name, projects: used }] : []));

export function SkillLightsPanel() {
  return <SkillLights skills={skills} rooms={rooms} initial="Figma" />;
}
