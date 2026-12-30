// Research page content. Edited in src/content/research.json (Pages CMS: "Research 페이지").
// Pages CMS drops empty fields when saving, so every field gets a default here.
import raw from '../content/research.json';

const data = raw as any;
const card = (x: any) => ({ title: '', stage: '', text: '', date: '', image: '', link: '/', ...x });

export const page = { title: data.title ?? '', projectsSubtitle: data.projectsSubtitle ?? '' };
export const projects = (data.projects ?? []).filter(Boolean).map(card);
const lab0 = data.lab ?? {};
export const lab = {
  cover: lab0.cover?.image ? { image: lab0.cover.image as string, alt: (lab0.cover.alt ?? '') as string, caption: (lab0.cover.caption ?? '') as string } : null,
  heading: lab0.heading ?? '',
  subtitle: lab0.subtitle ?? '',
  photos: ((lab0.photos ?? []) as any[]).filter((x) => x?.image).map((x) => ({ image: x.image as string, alt: (x.alt ?? '') as string, caption: (x.caption ?? '') as string })),
};
const pr0 = data.prototypes ?? {};
export const prototypes = {
  heading: pr0.heading ?? '',
  subtitle: pr0.subtitle ?? '',
  overview: pr0.overview?.image ? { image: pr0.overview.image as string, alt: (pr0.overview.alt ?? '') as string, caption: (pr0.overview.caption ?? '') as string } : null,
  items: ((pr0.items ?? []) as any[]).filter((x) => x && (x.name || x.photos?.length)).map((x) => ({
    name: (x.name ?? '') as string, file: (x.file ?? '') as string, size: (x.size ?? '') as string, model: (x.model ?? '') as string,
    photos: ((x.photos ?? []) as any[]).filter((y) => y?.image).map((y) => ({ image: y.image as string, alt: (y.alt ?? '') as string })),
  })).filter((x) => x.photos.length > 0 || x.model),
};
