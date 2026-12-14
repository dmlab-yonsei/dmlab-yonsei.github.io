/** Prefix a site path with the deploy base (e.g. /form-follows-motion on GitHub Pages). */
export function u(path: string | undefined): string {
  path = path ?? '';
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  return `${base}/${path.replace(/^\//, '')}`;
}
