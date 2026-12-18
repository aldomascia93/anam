import NextImage from 'next/image';
import type { CSSProperties } from 'react';

import { getImage } from '@/lib/getImage';
import { withBasePath } from '@/lib/routes';
import type { DataAttributes } from '@/lib/types';

/** Resolves a template path, prefers the `.webp` variant and adds `basePath`. */
export function imageSrc(path: string): string {
    return withBasePath(getImage(path).replace(/\.(png|jpe?g)$/i, '.webp'));
}

export type ImageProps = DataAttributes & {
    src: string;
    alt: string;
    className?: string;
    style?: CSSProperties;
    /** Intrinsic size for avatars/logos. Omit it to fill the parent (parent must be positioned). */
    width?: number;
    height?: number;
    /** Source-size hint for `fill` images; defaults to the full viewport. */
    sizes?: string;
    loading?: 'lazy' | 'eager';
    /** Preload the image (above-the-fold LCP media). */
    preload?: boolean;
};

/**
 * Template image: resolves `src` through `getImage()`, prefers the `.webp`
 * variant and renders through `next/image`.
 *
 * - `width`/`height` → intrinsic image (avatars, logos);
 * - no dimensions → `fill`; the parent container must be positioned and define
 *   the aspect ratio / size.
 */
export function Image({
    src,
    alt,
    width,
    height,
    sizes,
    loading = 'lazy',
    ...props
}: ImageProps) {
    const finalSrc = imageSrc(src);

    if (width && height) {
        return (
            <NextImage
                src={finalSrc}
                alt={alt}
                width={width}
                height={height}
                sizes={sizes}
                loading={loading}
                {...props}
            />
        );
    }

    return (
        <NextImage
            src={finalSrc}
            alt={alt}
            fill
            sizes={sizes ?? '100vw'}
            loading={loading}
            {...props}
        />
    );
}
