import { ProjectDetailWorkspace } from "@/components/projects/project-detail-workspace";

type ProjectDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  return <ProjectDetailWorkspace taskId={id} />;
}
