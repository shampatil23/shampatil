import { DEFAULT_PROJECTS } from '../data/portfolioData';
import { DB_PATHS } from '../lib/firebase';
import type { ProjectItem } from '../types/portfolio';
import { fetchRtdbValue } from './rtdbHelper';

export async function getAllProjects() {
  return fetchRtdbValue<ProjectItem[]>(
    DB_PATHS.projects,
    DEFAULT_PROJECTS,
    true
  );
}

export async function getFeaturedProjects() {
  const result = await getAllProjects();
  return {
    ...result,
    data: result.data.filter((project) => project.featured).slice(0, 4),
  };
}

export async function getProjectBySlug(slug: string) {
  const result = await getAllProjects();
  const project = result.data.find((item) => item.slug === slug) ?? null;
  return {
    data: project,
    source: result.source,
    error: result.error,
  };
}
