import Link from 'next/link';
import type { Route } from 'next';

import { Image } from '@/components/ui/Image';
import { Plus } from '@/components/ui/Plus';
import type { BlogPost } from '@/data/blogPosts';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { SurfaceCard } from '../SurfaceCard';

export type ImageCardBlogProps = DataAttributes & {
    data: BlogPost;
    variant?: 'xs' | 'sm' | 'md';
    className?: string;
    isReversed?: boolean;
    titleTag?: 'h2' | 'h3';
};

const variants = {
    xs: {
        date: 'text-12 md:text-14 lg:text-18 leading-120',
        plus: 'size-2 md:size-5',
        title: 'text-14 sm:text-24 lg:text-28 leading-120',
    },
    sm: {
        date: 'text-14 md:text-16 lg:text-18 leading-120',
        plus: 'size-4 md:size-5',
        title: 'text-20 sm:text-24 lg:text-28 leading-120',
    },
    md: {
        date: 'text-14 md:text-16 lg:text-18 leading-120',
        plus: 'size-4 md:size-5',
        title: 'text-22 md:text-24 lg:text-28 leading-120',
    },
} as const;

/** Blog card with the surface image. Port of `blog/ImageCardBlog.astro`. */
export function ImageCardBlog({
    data,
    variant = 'sm',
    className,
    isReversed = false,
    titleTag: TitleTag = 'h3',
    ...props
}: ImageCardBlogProps) {
    return (
        <SurfaceCard
            variant={variant}
            className={cn(
                'hoverImgBlog dark relative flex flex-col justify-between',
                isReversed && 'flex-col-reverse',
                className,
            )}
            surface={
                <>
                    <div className="overflow-clip relative size-full">
                        <Image
                            className="hover-img size-full object-cover"
                            src={data.img}
                            alt={data.alt}
                            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        />
                    </div>
                    <div className="absolute inset-0 bg-black/20 bg-vignette" />
                </>
            }
            {...props}
        >
            <Link href={data.url as Route} className="absolute inset-0 z-1" aria-label={data.title} />

            <div className={cn('flex justify-between', isReversed && 'items-end')}>
                <div className={cn(variants[variant].date, 'font-medium')}>{data.date}</div>

                <div className="shrink-0">
                    <Plus className={variants[variant].plus} size="" line="sm" color="text-body-1" />
                </div>
            </div>

            <TitleTag className={cn('max-w-[380px] font-medium', variants[variant].title)}>
                <span className="hover-text lineHover">{data.title}</span>
            </TitleTag>
        </SurfaceCard>
    );
}
