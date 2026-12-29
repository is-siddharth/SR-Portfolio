export const BASE_PATH = "/SR-Portfolio";

/**
 * Prefixes local public/ asset paths with Next.js basePath so images
 * and downloadable PDFs work reliably on GitHub Pages and localhost.
 */
export function withBasePath(assetPath: string): string {
  if (!assetPath.startsWith("/")) return assetPath;
  if (assetPath.startsWith(`${BASE_PATH}/`)) return assetPath;
  return `${BASE_PATH}${assetPath}`;
}
