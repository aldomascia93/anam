import Link from 'next/link';
import type { Route } from 'next';

import { Image } from '@/components/ui/Image';
import type { Project } from '@/data/projects';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { Marquee } from './Marquee';

export type PortfolioScreenAttrs = {
    wrapper?: DataAttributes;
    bg?: DataAttributes;
    bgImage?: DataAttributes;
    info?: DataAttributes;
    marquee?: DataAttributes;
    image?: DataAttributes;
    title?: DataAttributes;
};

export type PortfolioScreen1Props = DataAttributes & {
    data: Project;
    className?: string;
    imageWrapClass?: string;
    attrs?: PortfolioScreenAttrs;
};

/** Full-screen project card, ported from `portfolio/PortfolioScreen1.astro`. */
export function PortfolioScreen1({
    data,
    className,
    imageWrapClass = '',
    attrs = {},
    ...props
}: PortfolioScreen1Props) {
    return (
        <div
            className={cn(
                'overflow-clip relative z-0 grid h-[105vh] px-(--header-x)',
                className,
            )}
            {...props}
            {...attrs.wrapper}
        >
            {data.url ? (
                <Link
                    href={data.url as Route}
                    className="absolute inset-0 z-2"
                    aria-label={`Vai allo spettacolo: ${data.title}`}
                    data-cursor="Guarda"
                />
            ) : null}

            <div className="absolute inset-0 -z-1 bg-dark-2" {...attrs.bg}>
                <div className="relative size-full" {...attrs.bgImage}>
                    <Image
                        className="blur-[8px] brightness-80 lg:brightness-50 lg:opacity-40 grayscale-50 size-full object-cover"
                        src={data.img.wide}
                        alt={data.alt}
                        sizes="100vw"
                    />
                </div>

                <div className="overflow-clip absolute inset-0 z-1">
                    <div className="noise" />
                </div>
            </div>

            <div className="relative w-full mt-6 md:mt-10" {...attrs.info}>
                <div className="flex flex-wrap justify-between items-center gap-2">
                    <div className="flex items-center gap-2 uppercase">
                        <div className="text-10 md:text-12 leading-100 tracking-2 font-medium text-white/60">
                            Luogo
                        </div>

                        <div className="text-10 md:text-12 leading-100 tracking-2 font-medium">
                            {data.location}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 uppercase">
                        <div className="text-12 leading-100 tracking-2 font-medium text-white/60">
                            Anno
                        </div>

                        <div className="text-12 leading-100 tracking-2 font-medium">{data.year}</div>
                    </div>
                </div>

                <div className="md:absolute md:top-0 md:left-1/2 flex max-md:flex-col justify-center gap-2 uppercase md:-translate-x-1/2 max-md:mt-6">
                    {data.tags?.slice(0, 3).map((tag) => (
                        <div
                            key={tag}
                            className="text-10 md:text-12 leading-100 tracking-2 font-medium"
                        >
                            {tag}
                        </div>
                    ))}
                </div>
            </div>

            <Marquee
                className="absolute top-1/2 left-0 w-full -translate-y-1/2 opacity-20"
                variant="portfolioScroll1"
                delimeter="dot"
                text={data.title}
                {...attrs.marquee}
            />

            <div className="absolute-center flex justify-center w-full">
                {/*
                 * `w-full` is required: the percentage image width has to resolve
                 * against the card, not against a shrink-to-fit box. A `fill`
                 * image contributes no intrinsic width, so without it the box
                 * collapsed to the title width and the photo shrank on mobile.
                 */}
                <div className="w-full">
                    <div
                        className={cn(
                            'overflow-clip relative w-[90%] sm:w-[75%] md:w-[60%] lg:w-[780px] aspect-16/10 rounded-16 lg:rounded-24 mx-auto',
                            imageWrapClass,
                        )}
                        {...attrs.image}
                    >
                        <Image
                            className="contrast-110 size-full object-cover"
                            src={data.img.wide}
                            alt={data.alt}
                            sizes="(min-width: 1024px) 780px, (min-width: 768px) 60vw, (min-width: 640px) 75vw, 90vw"
                        />
                    </div>

                    <div className="flex flex-col items-center mt-6" {...attrs.title}>
                        <h2 className="text-24 font-medium">{data.title}</h2>

                        <div className="text-10 md:text-12 leading-100 tracking-2 font-medium uppercase text-content-1 mt-3">
                            Guarda
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
