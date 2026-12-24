/**
 * Resolve a public-folder asset against Vite's base URL.
 *
 * Local dev/preview uses `/`; the GitHub Pages workflow builds with
 * `BASE_PATH=/zhuxiaojia-official/`, so every runtime image, QR card, poster
 * and video URL must go through this helper.
 */
export function assetUrl(path: string): string {
  if (/^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(path) || /^(?:data|blob|tel|mailto):/i.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
