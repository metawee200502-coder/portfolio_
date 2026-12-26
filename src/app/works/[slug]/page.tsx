import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ id }) => ({ slug: id }));

const find = (slug: string) => projects.find((project) => project.id === slug);

export async function generateMetadata({ params }: Props) {
  const project = find((await params).slug);
  return project ? pageMetadata(project.name, project.summary, `/works/${project.id}`) : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}
