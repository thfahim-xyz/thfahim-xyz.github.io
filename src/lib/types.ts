export type SectionId =
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'education'
  | 'recognition'
  | 'interests'
  | 'contact';

export interface Section {
  id: SectionId;
  title: string;
  enabled: boolean;
  nav: boolean;
  print: boolean;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface Project {
  title: string;
  description: string;
  category?: string;
  technologies: string[];
  image?: string;
  demo?: string;
  source?: string;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  description?: string;
  url?: string;
}

export interface Education {
  qualification: string;
  institution: string;
  period: string;
  description?: string;
}

export interface Credit {
  title: string;
  detail?: string;
  year?: string;
  url?: string;
}

export interface SiteConfig {
  settings: {
    url: string;
    title: string;
    description: string;
    language: string;
    defaultTheme: 'system' | 'light' | 'dark';
    themeToggle: boolean;
    shareImage: string;
    printPhoto: boolean;
    fonts: { body: string; heading: string };
  };
  person: {
    firstName: string;
    lastName: string;
    title: string;
    greeting: string;
    intro: string;
    location: string;
    email: string;
    photo: string;
    photoAlt: string;
    resume: { show: boolean; file: string; label: string };
  };
  social: SocialLink[];
  sections: Section[];
  about: { biography: string[]; background: string; focus: string[] };
  skills: { category: string; items: string[] }[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  achievements: Credit[];
  publications: Credit[];
  interests: string[];
  contact: { heading: string; message: string };
}
