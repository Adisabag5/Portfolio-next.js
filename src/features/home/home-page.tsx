import { About } from '@/features/home/components/about/about';
import { Hero } from '@/features/home/components/hero/hero';
import { ProjectsTeaser } from '@/features/home/components/projects-teaser/projects-teaser';

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ProjectsTeaser />
    </>
  );
}
