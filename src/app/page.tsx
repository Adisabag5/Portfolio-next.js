import { About } from '@/components/about/about';
import { Hero } from '@/components/hero/hero';
import { ProjectsTeaser } from '@/components/projects-teaser/projects-teaser';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ProjectsTeaser />
    </>
  );
}
