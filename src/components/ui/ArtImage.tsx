import { getImageProps } from 'next/image';

import { cn } from '@/lib/cn';

import { imageSrc } from './Image';

export type ArtImageProps = {
    /** Landscape source used above the breakpoint. */
    wide: string;
    /** Portrait source used on small screens. */
    portrait: string;
    alt: string;
    className?: string;
    /** Source-size hint for both variants. */
    sizes?: string;
    /** Upper bound (px) of the portrait variant; the reference uses 540. */
    breakpoint?: number;
};

/**
 * Art-directed image: swaps to the portrait crop on small screens, like the
 * reference `<picture>` markup.
 *
 * Uses `getImageProps()` (the Next-recommended art-direction pattern) so both
 * variants still go through the image optimiser and `basePath`.
 */
export function ArtImage({
    wide,
    portrait,
    alt,
    className,
    sizes = '100vw',
    breakpoint = 540,
}: ArtImageProps) {
    const common = { alt, sizes, fill: true } as const;

    const { props: wideProps } = getImageProps({ ...common, src: imageSrc(wide) });
    const { props: portraitProps } = getImageProps({ ...common, src: imageSrc(portrait) });

    const { srcSet: portraitSrcSet } = portraitProps;
    const { src, srcSet, ...rest } = wideProps;

    return (
        <picture>
            <source media={`(max-width: ${breakpoint}px)`} srcSet={portraitSrcSet} sizes={sizes} />

            <img {...rest} src={src} srcSet={srcSet} alt={alt} className={cn('object-cover', className)} />
        </picture>
    );
}
