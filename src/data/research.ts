// Research page content. Edited in src/content/research.json (Pages CMS: "Research 페이지").
// Pages CMS drops empty fields when saving, so every field gets a default here.
import raw from '../content/research.json';

const data = raw as any;
const card = (x: any) => ({ title: '', stage: '', text: '', date: '', image: '', link: '/', ...x });

export const page = { title: data.title ?? '', projectsSubtitle: data.projectsSubtitle ?? '' };
export const projects = (data.projects ?? []).filter(Boolean).map(card);
const lab0 = data.lab ?? {};
export const lab = {
  heading: lab0.heading ?? '',
  subtitle: lab0.subtitle ?? '',
  photos: ((lab0.photos ?? []) as any[]).filter((x) => x?.image).map((x) => ({ image: x.image as string, alt: (x.alt ?? '') as string, caption: (x.caption ?? '') as string })),
};
export const experiments = (data.experiments ?? []).filter(Boolean).map(card);
