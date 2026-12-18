import { withBasePath } from './routes';

/** Folder that holds every template image inside `public/`. */
export const IMG_PATH = '/assets/img/';

/**
 * Resolves an image path to a public asset URL **without** `basePath`.
 *
 * `getImage('blogPosts/1.webp')` -> `/assets/img/blogPosts/1.webp`
 *
 * Prefer the `Image` component: it calls `imageSrc()`, which adds the
 * `basePath` and the `.webp` preference. For raw media (`<video>`, `<source>`,
 * favicons) use `assetUrl()`.
 */
export function getImage(path: string): string {
    const normalized = path.replace(/^\/+/, '');

    return `${IMG_PATH}${normalized}`;
}

/**
 * Resolves an image/video path and adds `basePath`.
 *
 * `assetUrl('videos/bg.mp4')` -> `/plinth/assets/img/videos/bg.mp4` (with basePath)
 */
export function assetUrl(path: string): string {
    return withBasePath(getImage(path));
}
