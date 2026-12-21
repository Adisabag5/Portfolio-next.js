import { About } from '@/features/home/about/about';
import { Hero } from '@/features/home/hero/hero';
import { ProjectsTeaser } from '@/features/home/projects-teaser/projects-teaser';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ProjectsTeaser />
    </>
  );
}
