export const SITE = {
  name: 'Julius Tuckayo',
  title: 'Head of Data & Digital',
  tagline: 'Enterprise data strategy, governance & AI enablement',
  location: 'Papua New Guinea',
  github: 'https://github.com/jtuckayo',
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/cv', label: 'CV' },
];

export interface Project {
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  live?: string;
  note?: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Astro Dev Blog',
    description:
      'This site: a blog and portfolio built with Astro, Tailwind and DaisyUI, deployed on Cloudflare Workers and redeployed automatically on every push to GitHub.',
    tags: ['Astro', 'Tailwind', 'Cloudflare Workers'],
    repo: 'https://github.com/jtuckayo/astro-blog',
    live: 'https://astro-blog.juliustuckayo.workers.dev',
  },
  {
    title: 'Strands Agent Demo',
    description:
      'A Python demo exploring the Strands Agents SDK for building AI agents, part of the AI enablement work at Nasfund.',
    tags: ['Python', 'Strands Agents SDK', 'AI agents'],
    note: 'Private repository',
  },
  {
    title: 'Apache Griffin (mirror)',
    description:
      'A mirror of Apache Griffin, an open-source, model-driven data quality platform for defining, executing and reporting on data quality measures. Maintained upstream by the Apache Software Foundation; not my own work.',
    tags: ['Data quality', 'Scala', 'Open source'],
    repo: 'https://github.com/jtuckayo/griffin',
    note: 'Mirror of apache/griffin',
  },
];
