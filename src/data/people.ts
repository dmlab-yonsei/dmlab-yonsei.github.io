// Lab members. Edited in src/content/people.json (Pages CMS: "팀원").
import people from '../content/people.json';

export const pi = people.pi;
export const members: { name: string; role: string; photo?: string; placeholder?: boolean }[] = people.members;
