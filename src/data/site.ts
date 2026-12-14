// Site-wide settings. Lab details are edited in src/content/site.json (Pages CMS: "연구실 정보").
import site from '../content/site.json';

export const lab = { siteTitle: '', name: '', university: '', department: '', address: '', email: '', addressPlaceholder: false, emailPlaceholder: false, ...(site as any) };

export const nav = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'research', label: 'Research', href: '/research/' },
  { key: 'overview', label: 'Project Overview', href: '/overview/' },
  { key: 'history', label: 'Project History', href: '/history/' },
  { key: 'publications', label: 'Publications', href: '/publications/' },
  { key: 'people', label: 'Our Team', href: '/people/' },
  { key: 'contact', label: 'Contact Us', href: '/contact/' },
];
