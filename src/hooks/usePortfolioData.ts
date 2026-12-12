import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_BLOGS,
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCE,
  DEFAULT_GALLERY,
  DEFAULT_HIGHLIGHTS,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SOCIAL_LINKS,
  DEFAULT_STATS,
  DEFAULT_TECHNOLOGIES,
} from '../data/portfolioData';
import { getAllBlogs, getBlogBySlug } from '../services/blogService';
import {
  getAllHighlights,
  HIGHLIGHTS_UPDATED_EVENT,
} from '../services/highlightService';
import {
  getEducation,
  getExperience,
  getGalleryItems,
  getProfile,
  getSocialLinks,
  getStats,
  getTechnologies,
} from '../services/portfolioService';
import { getAllProjects, getProjectBySlug } from '../services/projectService';
import type {
  BlogArticle,
  EducationItem,
  ExperienceItem,
  GalleryItem,
  HighlightItem,
  ProfileData,
  ProjectItem,
  SocialLinks,
  StatItem,
  TechnologyCategory,
} from '../types/portfolio';

export function useAsyncData<T>(
  loader: () => Promise<{ data: T; error: string | null }>,
  initialData: T
) {
  const [data, setData] = useState<T>(initialData);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await loader();
      setData(result.data);
      setError(result.error);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load content.');
    } finally {
      setLoading(false);
    }
  }, [loader]);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const result = await loader();
        if (active) {
          setData(result.data);
          setError(result.error);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load content.');
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [loader]);

  return { data, loading, error, retry: execute };
}

export function useProfileData() {
  return useAsyncData<ProfileData>(getProfile, DEFAULT_PROFILE);
}

export function useStatsData() {
  return useAsyncData<StatItem[]>(getStats, DEFAULT_STATS);
}

export function useTechnologiesData() {
  return useAsyncData<TechnologyCategory[]>(getTechnologies, DEFAULT_TECHNOLOGIES);
}

export function useProjectsData() {
  return useAsyncData<ProjectItem[]>(getAllProjects, DEFAULT_PROJECTS);
}

export function useProjectDetail(slug: string) {
  const loader = useCallback(() => getProjectBySlug(slug), [slug]);
  const initial = DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
  return useAsyncData<ProjectItem | null>(loader, initial);
}

export function useHighlightsData() {
  const result = useAsyncData<HighlightItem[]>(
    getAllHighlights,
    DEFAULT_HIGHLIGHTS
  );

  useEffect(() => {
    const onUpdated = () => {
      void result.retry();
    };
    window.addEventListener(HIGHLIGHTS_UPDATED_EVENT, onUpdated);
    return () =>
      window.removeEventListener(HIGHLIGHTS_UPDATED_EVENT, onUpdated);
  }, [result.retry]);

  return result;
}

export function useExperienceData() {
  return useAsyncData<ExperienceItem[]>(getExperience, DEFAULT_EXPERIENCE);
}

export function useEducationData() {
  return useAsyncData<EducationItem[]>(getEducation, DEFAULT_EDUCATION);
}

export function useBlogsData() {
  return useAsyncData<BlogArticle[]>(getAllBlogs, DEFAULT_BLOGS);
}

export function useBlogDetail(slug: string) {
  const [article, setArticle] = useState<BlogArticle | null>(
    DEFAULT_BLOGS.find((b) => b.slug === slug) ?? null
  );
  const [related, setRelated] = useState<BlogArticle[]>(
    DEFAULT_BLOGS.filter((b) => b.slug !== slug).slice(0, 3)
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getBlogBySlug(slug)
      .then((res) => {
        if (!active) return;
        setArticle(res.data);
        setRelated(res.related);
        setError(res.error);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load article.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return { article, related, loading, error };
}

export function useGalleryData() {
  return useAsyncData<GalleryItem[]>(getGalleryItems, DEFAULT_GALLERY);
}

export function useSocialLinksData() {
  return useAsyncData<SocialLinks>(getSocialLinks, DEFAULT_SOCIAL_LINKS);
}
