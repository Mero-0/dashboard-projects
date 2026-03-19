import { getProjectById } from '@/lib/data';
import ProjectDetail from '@/components/projects/ProjectDetail';

async function fetchProject(id: string) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return getProjectById(id) ?? null;
}

interface Props {
  params: { id: string };
}

export default async function ProjectDetailPage({ params }: Props) {
  const staticProject = await fetchProject(params.id);
  return <ProjectDetail staticProject={staticProject} id={params.id} />;
}
