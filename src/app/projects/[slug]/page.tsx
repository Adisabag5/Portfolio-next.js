import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS, projectAfter, projectBySlug } from '@/core/content/projects';
import { ProjectDetailPage } from '@/features/project-detail/project-detail-page';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projectBySlug(slug);
  return project
    ? {
        title: project.name,
        description: project.tagline,
        openGraph: { images: project.cover ? [project.cover] : undefined },
      }
    : { title: 'Project not found' };
}

export default async function ProjectRoute(props: PageProps<'/projects/[slug]'>) {
  const { slug } = await props.params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  return <ProjectDetailPage project={project} next={projectAfter(slug)} />;
}
