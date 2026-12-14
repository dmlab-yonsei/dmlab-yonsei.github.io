// Media paths. Content files store paths like "/media/cup-pour.mp4" (what Pages CMS saves);
// older code passes a bare name like "cup-pour". Both resolve to a site path without the base.
import fs from 'node:fs';
import path from 'node:path';

export function mediaPath(value: string, ext: 'mp4' | 'jpg'): string {
  if (value.includes('/') || value.includes('.')) return value.replace(/^\//, '');
  return `media/${value}.${ext}`;
}

/** Poster image for a video: same path with .jpg, used only if that file exists in public/. */
export function posterFor(videoPath: string): string | undefined {
  const jpg = videoPath.replace(/\.[^./]+$/, '.jpg');
  return fs.existsSync(path.join(process.cwd(), 'public', jpg)) ? jpg : undefined;
}
