export interface MediaAsset {
  /** Cloudinary public ID, e.g. "sham-patil-portfolio/hero-portrait". Leave empty until configured. */
  cloudinaryPublicId?: string;
  /** Local fallback image path (used when Cloudinary is not configured yet). */
  fallbackSrc?: string;
  /** Descriptive alt text for accessibility & SEO. */
  alt: string;
  /** Expected aspect ratio for layout stability. */
  aspectRatio?: '16:9' | '4:3' | '3:4' | '1:1' | '16:10';
  /** Editorial caption shown when an asset is a placeholder or in lightbox views. */
  caption?: string;
  /** Marks whether the image is currently a placeholder waiting for a real photo. */
  isPlaceholder?: boolean;
  /** Visual plate motif when neither Cloudinary nor local image is supplied. */
  plateVariant?: 'architecture' | 'grid' | 'blueprint' | 'monolith' | 'editorial' | 'certificate';
}

export interface HeroSlide {
  id: string;
  skillLabel: string;
  media: MediaAsset;
}

export interface ProfileData {
  name: string;
  eyebrow: string;
  headline: string;
  heroDescription: string;
  roles: string[];
  heroSlides?: HeroSlide[];
  aboutHeading: string;
  aboutSummary: string;
  aboutStory: string[];
  philosophy: {
    title: string;
    description: string;
  }[];
  interests: string[];
  aboutHighlights: string[];
  location: string;
  resumeUrl: string | null;
  heroMedia: MediaAsset;
  aboutMedia: MediaAsset;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  context?: string;
}

export interface TechnologyCategory {
  id: string;
  category: string;
  items: {
    name: string;
    symbol: string;
  }[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  filterGroup: 'AI / ML' | 'Product / Startup' | 'Client Work';
  period?: string;
  shortDescription: string;
  featured: boolean;
  coverMedia: MediaAsset;
  screenshots: MediaAsset[];
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  keyFeatures: string[];
  techStack: string[];
  architectureSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  challenges: string[];
  resultsNote: string;
  verifiedResults?: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

export type HighlightCategory =
  | 'Hackathons'
  | 'Awards & Achievements'
  | 'Events & Conferences'
  | 'Startup Journey'
  | 'Project Milestones'
  | 'Certificates';

export interface HighlightItem {
  id: string;
  title: string;
  category: HighlightCategory;
  shortDescription: string;
  fullStory: string;
  organization?: string;
  date?: string; // Only populated when verified
  featuredOnHome: boolean;
  heroBackground?: boolean;
  actionLabel: 'View Story' | 'View Post' | 'View Project';
  linkUrl?: string;
  internalRoute?: string;
  media: MediaAsset;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  employmentType?: string;
  location?: string;
  period?: string; // Only populated when verified
  status?: 'Present' | 'Completed';
  summary: string;
  highlights: string[];
  skills?: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  affiliation?: string;
  credential: string; // e.g., "Sept 2025 – May 2028" or "CGPA 9.04/10 (90.40%)"
  details?: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  figure?: MediaAsset;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: 'AI & RAG' | 'Product Building' | 'Hackathons' | 'Full-Stack';
  status: 'published' | 'draft';
  publishedDate: string | null; // Null for unpublished drafts
  readingTime: string | null;
  excerpt: string;
  coverMedia: MediaAsset;
  featured?: boolean;
  outlinePoints: string[];
  contentParagraphs?: string[];
  sections?: BlogSection[];
  techStack?: string[];
  projectSlug?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export type GalleryCategory =
  | 'Hackathons'
  | 'Events'
  | 'Team Photographs'
  | 'Certificates'
  | 'Workshops'
  | 'Project Demonstrations'
  | 'Conferences'
  | 'Behind-the-Scenes';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  date?: string;
  location?: string;
  span?: 'wide' | 'tall' | 'standard';
  media: MediaAsset;
}

export interface SocialLinks {
  email: string | null;
  phone?: string | null;
  linkedin: string | null;
  github: string | null;
  twitter?: string | null;
  instagram?: string | null;
  youtube: string | null;
  website: string | null;
}

export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionResult {
  success: boolean;
  mode: 'firebase' | 'preview';
  message: string;
  referenceId?: string;
}
