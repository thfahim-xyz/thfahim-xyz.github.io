import type { ImageMetadata } from 'astro';
import { site } from '../data/site';
import type { SectionId } from './types';

const images = import.meta.glob<ImageMetadata>('../images/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});

/** Returns undefined for a blank or missing file, so the layout can adapt. */
export const findImage = (file?: string) => (file ? images[`../images/${file}`] : undefined);

/** Makes files in `public/` work when the site is hosted in a sub-folder. */
export const withBase = (path: string) =>
  path.startsWith('/') ? `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}` : path;

/** "https://www.github.com/name/" → "github.com/name" */
export const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export const socialLinks = site.social.filter((link) => link.url);

const hasContent: Record<SectionId, boolean> = {
  about: site.about.biography.length > 0 || Boolean(site.about.background),
  skills: site.skills.some((group) => group.items.length > 0),
  projects: site.projects.length > 0,
  experience: site.experience.length > 0,
  education: site.education.length > 0,
  recognition: site.achievements.length + site.publications.length > 0,
  interests: site.interests.length > 0,
  contact: Boolean(site.person.email) || socialLinks.length > 0,
};

export const visibleSections = site.sections.filter((s) => s.enabled && hasContent[s.id]);
