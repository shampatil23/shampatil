import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { MediaImage } from '../common/MediaImage';

interface ProjectCardProps {
  project: ProjectItem;
  showTechStack?: boolean;
}

export function ProjectCard({
  project,
  showTechStack = false,
}: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white transition-all duration-300 hover:border-[#0A0A0A]/30 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`View ${project.name} case study`}
        className="block aspect-[16/10] w-full overflow-hidden border-b border-[#E4E4E7]"
      >
        <MediaImage
          media={project.coverMedia}
          className="h-full w-full"
          imgClassName="object-cover object-top group-hover:scale-[1.03]"
          transform={{ width: 960, height: 600, crop: 'fill' }}
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-[#71717A]">{project.category}</p>

        <h3 className="mt-2 text-xl font-bold tracking-tight text-[#0A0A0A]">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors hover:text-[#3F3F46]"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#52525B]">
          {project.shortDescription}
        </p>

        {showTechStack && project.techStack.length > 0 && (
          <p className="mt-4 border-t border-[#E4E4E7] pt-3.5 text-xs text-[#71717A]">
            {project.techStack.join(' · ')}
          </p>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-[#E4E4E7] pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] transition-colors group-hover:text-[#27272A]"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <div className="flex items-center gap-3 text-xs font-medium text-[#71717A]">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#0A0A0A]"
              >
                GitHub
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#0A0A0A]"
              >
                Live
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
