import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  buildAbsoluteUrl,
  buildBreadcrumbJsonLd,
  usePageMeta,
} from '../hooks/usePageMeta';
import { useProjectsData } from '../hooks/usePortfolioData';
import { ProjectCard } from '../components/projects/ProjectCard';
import { Reveal } from '../components/common/Reveal';

const CATEGORIES = [
  'All',
  'AI / ML',
  'Product / Startup',
  'Client Work',
] as const;

export default function Projects() {
  const { data: projects, loading, error, retry } = useProjectsData();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  usePageMeta({
    title: 'Projects & Case Studies — Sham Patil',
    description:
      'Explore Android, AI, SaaS, startup, and client software built by Sham Patil including SurakshaVaani, ArcWell AI, Digital Language Lab, Shloki.in, and HireCoders.',
    image: '/safewani.png',
    imageAlt: 'Sham Patil Software Projects & Case Studies Showcase',
    keywords:
      'Sham Patil Projects, SurakshaVaani, ArcWell AI, Digital Language Lab, Shloki.in, HireCoders, Android AI Projects, Full Stack Case Studies',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          url: buildAbsoluteUrl('/projects'),
          name: 'Projects & Case Studies — Sham Patil',
          description:
            'AI systems, independent products, and client deliverables engineered by Sham Patil.',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: projects.map((project, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: project.name,
              url: buildAbsoluteUrl(`/projects/${project.slug}`),
            })),
          },
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ]),
      ],
    },
  });

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' || project.filterGroup === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        project.name.toLowerCase().includes(normalizedQuery) ||
        project.category.toLowerCase().includes(normalizedQuery) ||
        project.shortDescription.toLowerCase().includes(normalizedQuery) ||
        project.techStack.some((t) => t.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [projects, activeCategory, query]);

  return (
    <div className="bg-[#FAFAFA] pb-24 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <header className="border-b border-[#E4E4E7] pb-10">
          <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
            Project Archive
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-5xl">
            Projects &amp; Case Studies
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
            AI systems, independent products, and client deliverables engineered
            from problem scoping through working software.
          </p>

          {/* Filter Bar & Search */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E4E4E7] bg-white p-1"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activeCategory === category
                      ? 'bg-[#0A0A0A] text-white'
                      : 'text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#0A0A0A]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by project or technology..."
                aria-label="Search projects"
                className="min-h-[44px] w-full rounded-xl border border-[#E4E4E7] bg-white pl-10 pr-9 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#0A0A0A] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#71717A] hover:text-[#0A0A0A]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </header>

        {error && (
          <div className="mt-8 flex items-center justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-white px-5 py-4 text-sm text-[#52525B]">
            <span>Showing local project archive ({error})</span>
            <button
              type="button"
              onClick={retry}
              className="text-xs font-semibold text-[#0A0A0A] underline"
            >
              Retry
            </button>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between text-xs text-[#71717A]">
          <span className="tabular-nums">
            Showing {filteredProjects.length} of {projects.length} projects
          </span>
          {loading && <span>Syncing...</span>}
        </div>

        {filteredProjects.length > 0 ? (
          <section aria-labelledby="projects-grid-heading">
            <h2 id="projects-grid-heading" className="sr-only">
              Project Case Studies
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.04}>
                  <ProjectCard project={project} showTechStack />
                </Reveal>
              ))}
            </div>
          </section>
        ) : (
          <div className="mt-12 rounded-2xl border border-[#E4E4E7] bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#0A0A0A]">
              No projects match your current filter.
            </p>
            <p className="mt-2 text-sm text-[#52525B]">
              Try clearing your search term or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-xl bg-[#0A0A0A] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272A]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
