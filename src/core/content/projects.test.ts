import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FEATURED, PROJECTS, UPCOMING, logoFor, projectAfter, projectBySlug } from './projects';

const PUBLIC_DIR = join(process.cwd(), 'public');

describe('projectBySlug', () => {
  it('finds a project by its slug', () => {
    expect(projectBySlug('movie-library')?.name).toBe('Movie Library');
  });

  it('returns undefined for an unknown slug', () => {
    expect(projectBySlug('nope')).toBeUndefined();
  });
});

describe('projectAfter', () => {
  it('returns the next project in list order', () => {
    const [first, second] = PROJECTS;
    expect(projectAfter(first!.slug)).toBe(second);
  });

  it('wraps from the last project to the first', () => {
    expect(projectAfter(PROJECTS.at(-1)!.slug)).toBe(PROJECTS[0]);
  });

  it('returns undefined for an unknown slug', () => {
    expect(projectAfter('nope')).toBeUndefined();
  });
});

describe('logoFor', () => {
  it('matches a stack label regardless of case', () => {
    expect(logoFor('Next.js')).toBe('/logos/nextjs.svg');
    expect(logoFor('TANSTACK QUERY')).toBe('/logos/tanstack-query.svg');
  });

  it('returns undefined when there is no logo, so a text chip is shown', () => {
    expect(logoFor('Tone.js')).toBeUndefined();
  });
});

describe('project content', () => {
  it('has unique, URL-safe slugs', () => {
    const slugs = PROJECTS.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('features only listed projects', () => {
    for (const project of FEATURED) expect(PROJECTS).toContain(project);
  });

  it('points every cover and stack logo at a file in public/', () => {
    for (const project of PROJECTS) {
      if (project.cover) expect(existsSync(join(PUBLIC_DIR, project.cover))).toBe(true);
      for (const label of [...project.stack]) {
        const logo = logoFor(label);
        if (logo) expect(existsSync(join(PUBLIC_DIR, logo)), logo).toBe(true);
      }
    }
    for (const project of UPCOMING) {
      for (const label of project.stack) {
        const logo = logoFor(label);
        if (logo) expect(existsSync(join(PUBLIC_DIR, logo)), logo).toBe(true);
      }
    }
  });
});
