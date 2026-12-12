import {
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCE,
  DEFAULT_GALLERY,
  DEFAULT_PROFILE,
  DEFAULT_SOCIAL_LINKS,
  DEFAULT_STATS,
  DEFAULT_TECHNOLOGIES,
} from '../data/portfolioData';
import { DB_PATHS } from '../lib/firebase';
import type {
  EducationItem,
  ExperienceItem,
  GalleryItem,
  ProfileData,
  SocialLinks,
  StatItem,
  TechnologyCategory,
} from '../types/portfolio';
import { fetchRtdbValue } from './rtdbHelper';

export async function getProfile() {
  return fetchRtdbValue<ProfileData>(DB_PATHS.profile, DEFAULT_PROFILE, false);
}

export async function getStats() {
  return fetchRtdbValue<StatItem[]>(DB_PATHS.stats, DEFAULT_STATS, true);
}

export async function getTechnologies() {
  return fetchRtdbValue<TechnologyCategory[]>(
    DB_PATHS.technologies,
    DEFAULT_TECHNOLOGIES,
    true
  );
}

export async function getExperience() {
  return fetchRtdbValue<ExperienceItem[]>(
    DB_PATHS.experience,
    DEFAULT_EXPERIENCE,
    true
  );
}

export async function getEducation() {
  return fetchRtdbValue<EducationItem[]>(
    DB_PATHS.education,
    DEFAULT_EDUCATION,
    true
  );
}

export async function getGalleryItems() {
  return fetchRtdbValue<GalleryItem[]>(DB_PATHS.gallery, DEFAULT_GALLERY, true);
}

export async function getSocialLinks() {
  return fetchRtdbValue<SocialLinks>(
    DB_PATHS.socialLinks,
    DEFAULT_SOCIAL_LINKS,
    false
  );
}
