import { usePageMeta } from '../hooks/usePageMeta';
import {
  useEducationData,
  useExperienceData,
  useHighlightsData,
  useProfileData,
  useProjectsData,
  useSocialLinksData,
  useStatsData,
  useTechnologiesData,
} from '../hooks/usePortfolioData';
import { SectionTransition } from '../components/common/SectionTransition';
import { Hero } from '../sections/Hero';
import { AboutPreview } from '../sections/AboutPreview';
import { Technologies } from '../sections/Technologies';
import { SelectedProjects } from '../sections/SelectedProjects';
import { ExperienceEducation } from '../sections/ExperienceEducation';
import { ContactCTA } from '../sections/ContactCTA';

export default function Home() {
  usePageMeta({
    title: 'Sham Patil — Software Engineer & Android/AI Developer',
    description:
      'Portfolio of Sham Patil, Software Engineer, 13× Hackathon Winner, and Founder of Shloki.in. Explore Android, AI, RAG, and full-stack projects & case studies.',
    image: '/safewani.png',
    imageAlt:
      'Sham Patil Portfolio — Featured AI, Android, and Full-Stack Software Projects',
    type: 'profile',
  });

  const { data: profile } = useProfileData();
  const { data: stats } = useStatsData();
  const { data: technologies } = useTechnologiesData();
  const { data: projects } = useProjectsData();
  const { data: highlights } = useHighlightsData();
  const { data: experience } = useExperienceData();
  const { data: education } = useEducationData();
  const { data: social } = useSocialLinksData();

  return (
    <>
      {/* 1. Hero / Introduction with Clickable Highlights Background Slideshow */}
      <Hero profile={profile} social={social} highlights={highlights} />

      {/* 2. Who Am I? + 3D Orbital Achievement Carousel (sticky-safe transition) */}
      <SectionTransition stickySafe>
        <AboutPreview profile={profile} stats={stats} />
      </SectionTransition>

      {/* 3. Technologies I Work With — 3D Solar System Orbit */}
      <SectionTransition>
        <Technologies categories={technologies} />
      </SectionTransition>

      {/* 4. Selected Projects — 3D Coverflow Showcase (sticky-safe transition) */}
      <SectionTransition stickySafe>
        <SelectedProjects projects={projects} />
      </SectionTransition>

      {/* 5. Experience & Education — 3D Scroll-Drawn Winding Path Timeline */}
      <SectionTransition>
        <ExperienceEducation experience={experience} education={education} />
      </SectionTransition>

      {/* 6. Contact / Let's Connect — 3D Architectural Split Convergence */}
      <SectionTransition>
        <ContactCTA profile={profile} social={social} />
      </SectionTransition>
    </>
  );
}
