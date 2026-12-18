import Link from 'next/link';
import type { Route } from 'next';

import { Image } from '@/components/ui/Image';
import { dataAttributes } from '@/lib/attrs';
import { cn } from '@/lib/cn';
import type { RoutePath } from '@/lib/routes';
import type { DataAttributes } from '@/lib/types';

export type BlogCardProps = DataAttributes & {
    url: RoutePath;
    date?: string;
    timeToRead?: string;
    img: string;
    alt: string;
    title: string;
    imgClass?: string;
    className?: string;
    titleTag?: 'h2' | 'h3';
    /** Set `false` while the target article route is not ported. */
    prefetch?: boolean;
};

/** Blog card with the image reveal + line hover, ported from `blog/BlogCard.astro`. */
export function BlogCard({
    url,
    date,
    timeToRead,
    img,
    alt,
    title,
    imgClass,
    className,
    titleTag: TitleTag = 'h3',
    prefetch,
    ...props
}: BlogCardProps) {
    return (
        <div
            data-anim-container
            className={cn('hoverImgBlog relative z-0 flex flex-col gap-5', className)}
            {...dataAttributes(props)}
        >
            <Link
                href={url as Route}
                className="absolute inset-0 z-1"
                aria-label={title}
                prefetch={prefetch}
            />

            <div data-anim="img-right delay-1" className="overflow-clip rounded-16">
                <div>
                    <div className={cn('hover-imgWrap relative overflow-clip rounded-16', imgClass)}>
                        <Image
                            src={img}
                            alt={alt}
                            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                            className="hover-img size-full object-cover"
                        />
                    </div>
                </div>
            </div>

            <div className="hover-content">
                <div
                    data-anim="slide-up delay-6"
                    className="flex max-sm:flex-col flex-wrap gap-y-1 gap-x-4 mb-3"
                >
                    {[date, timeToRead].map((value, index) =>
                        value ? (
                            <div
                                key={index}
                                className="text-10 md:text-13 font-medium leading-120 tracking-2 uppercase text-content-1"
                            >
                                {value}
                            </div>
                        ) : null,
                    )}
                </div>

                <TitleTag
                    data-anim="slide-up delay-7"
                    className="max-w-[420px] text-18 md:text-28 leading-130 font-medium"
                >
                    <span className="hover-text lineHover">{title}</span>
                </TitleTag>
            </div>
        </div>
    );
}
