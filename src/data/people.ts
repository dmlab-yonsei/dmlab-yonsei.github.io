// Lab members. Edited in src/content/people.json (Pages CMS: "팀원").
// Pages CMS drops empty fields when saving, so every field gets a default here.
import raw from '../content/people.json';

type Member = { name: string; role: string; photo?: string; placeholder?: boolean };
const data = raw as any;

export const pi = {
  name: '', nameKo: '', role: '', photo: '', email: '',
  ...(data.pi ?? {}),
  education: (data.pi?.education ?? []).filter(Boolean) as string[],
  roles: (data.pi?.roles ?? []).filter(Boolean) as string[],
};
export const members: Member[] = (data.members ?? [])
  .filter((m: any) => m && (m.name || m.role))
  .map((m: any) => ({ name: m.name ?? '', role: m.role ?? '', photo: m.photo || undefined, placeholder: !!m.placeholder }));
