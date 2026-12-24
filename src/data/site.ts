/**
 * YOUR CONTENT LIVES HERE.
 * Everything below is SAMPLE CONTENT: replace it with your own.
 *
 * - To hide something optional, use an empty string "" or an empty list [].
 * - To hide a section, set `enabled: false`.
 * - To reorder sections, move their lines in the `sections` list.
 * - Images go in `src/images/`. Write only the file name here.
 * - Colors, spacing and design choices are in `src/styles/themes.css`.
 */
import type { SiteConfig } from '../lib/types';

export const site: SiteConfig = {
  settings: {
    url: 'https://thfahim-xyz.github.io', // Your live address. Used for SEO and sharing.
    title: 'T. H. Fahim',
    description: 'Portfolio of Tasnim Fahim, a developer and designer.',
    language: 'en',
    defaultTheme: 'system', // 'system', 'light' or 'dark'
    themeToggle: true,
    shareImage: 'portrait.jpg', // Shown when the site is shared. "" for none.
    printPhoto: true, // Include your photo when printing?
    fonts: {
      body: 'Inter', // Any family on fontsource.org
      heading: 'Playfair Display',
    },
  },

  person: {
    firstName: 'Tasnim',
    lastName: 'Fahim',
    title: 'Developer & Designer',
    greeting: 'Hello, I’m',
    intro: 'I create purposeful digital products and experiences.',
    location: '',
    email: 'thfahim.xyz@gmail.com',
    photo: 'portrait.jpg', // "" to hide the photo
    photoAlt: 'Portrait of Tasnim Fahim',
    resume: {
      show: false,
      file: '/resume.pdf', // Stored in the `public/` folder
      label: 'Download résumé',
    },
  },

  // `url: ""` hides a link. Icons: https://icon-sets.iconify.design (lucide, simple-icons)
  social: [
    { label: 'GitHub', url: 'https://github.com/thfahim-xyz', icon: 'simple-icons:github' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/thfahim', icon: 'simple-icons:linkedin' },
    { label: 'WhatsApp', url: 'https://wa.me/thfahim.xyz', icon: 'simple-icons:whatsapp' },
    { label: 'Instagram', url: 'https://instagram.com/thfahim.xyz', icon: 'simple-icons:instagram' },
    { label: 'Facebook', url: 'https://facebook.com/thfahim.xyz', icon: 'simple-icons:facebook' },
  ],

  // Order here = order on the page. `nav` adds the section to the menu.
  sections: [
    { id: 'about', title: 'About', enabled: true, nav: true, print: true },
    { id: 'skills', title: 'Skills', enabled: true, nav: false, print: true },
    { id: 'projects', title: 'Projects', enabled: true, nav: true, print: true },
    // { id: 'experience', title: 'Experience', enabled: true, nav: true, print: true },
    { id: 'education', title: 'Education', enabled: true, nav: false, print: true },
    // { id: 'recognition', title: 'Recognition', enabled: true, nav: false, print: true },
    { id: 'interests', title: 'Interests', enabled: true, nav: false, print: false },
    { id: 'contact', title: 'Contact', enabled: true, nav: true, print: false },
  ],

  about: {
    biography: [
      "My interests include science, mathematics, philosophy, and psychology. I'm drawn to understanding how things work, from fundamental principles to the ideas and systems that shape our world.",
      "I value reason, critical thinking, intellectual honesty, and independent thought. They shape how I approach problems, consider different perspectives, and form my own conclusions.",
      "Beyond these interests, I enjoy programming, design, and exploring technology. Personal projects offer a way to learn, explore different ideas, and occasionally put them into practice.",
    ],
    background: 'Currently studying physics and working on things that interest me.',
    focus: ['Computational Science', 'Web Development', 'Design', 'Philosophy'],
  },

  skills: [
    { category: 'Development', items: ['TypeScript', 'Python', 'Astro', 'HTML', 'CSS', 'C++'] },
    { category: 'Design', items: ['Web design'] },
    { category: 'Research', items: ['Technical writing'] },
    { category: 'Tools', items: ['Git', 'GitHub', 'LaTeX'] },
  ],

  // `image`, `demo`, `source` and `category` are all optional.
  projects: [
    {
      title: 'Phypedia',
      description: 'A personal collection of notes for exploring physics through concepts, intuition, and mathematics.',
      category: 'Website',
      technologies: ['Astro', 'Markdown', 'TypeScript', 'HTML', 'CSS'],
      image: 'phypedia.png',
      demo: 'https://phypedia.vercel.app/',
      source: 'https://github.com/thfahim-xyz/phypedia/',
    },
    {
      title: 'Professional Portfolio',
      description: 'Portfolio website for myself',
      category: 'Website',
      technologies: ['Astro', 'TypeScript', 'HTML', 'CSS'],
      image: 'portfolio.png',
      demo: 'https://thfahim-xyz.github.io/',
      source: 'https://github.com/thfahim-xyz/thfahim-xyz.github.io/',
    },
  ],

  // Newest first.
  experience: [
    {
      role: 'Example Role',
      organization: 'Independent',
      period: '2025 — Present',
      description: 'Experience description.',
      url: '',
    },
  ],

  education: [
    {
      qualification: 'B.S. in Physics',
      institution: 'University of Dhaka',
      period: '2025 — Present',
      description: 'Undergraduate studies covering theoretical and experimental physics, mathematical methods, and computational approaches to scientific problems.',
    },
  ],

  achievements: [
    { title: 'Sample Award', detail: 'Sample University', year: '2025', url: 'https://example.com/' },
  ],

  publications: [
    {
      title: 'Sample Research Paper',
      detail: 'Research Symposium',
      year: '2025',
      url: 'https://example.com/',
    },
  ],

  interests: ['Science', 'Mathematics', 'Philosophy', 'Psychology', 'Artificial Intelligence', 'Graphic Design'],

  contact: {
    heading: 'Have an idea worth discussing?',
    message: 'I’m open to hearing from you.',
  },
};
