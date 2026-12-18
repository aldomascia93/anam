import { Image } from '@/components/ui/Image';
import { dataAttributes } from '@/lib/attrs';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { SurfaceCard } from '../SurfaceCard';

export type ImageCardTeamProps = DataAttributes & {
    img: {
        avatar?: string;
        portrait: string;
    };
    alt: string;
    text: string;
    name: string;
    position: string;
    isReversed?: boolean;
    className?: string;
};

/** Team portrait card. Port of `components/blocks/team/ImageCardTeam.astro`. */
export function ImageCardTeam({
    img,
    alt,
    text,
    name,
    position,
    isReversed = false,
    className,
    ...props
}: ImageCardTeamProps) {
    return (
        <SurfaceCard
            data-anim-container
            className={cn(
                'dark flex justify-between aspect-2/3',
                isReversed ? 'flex-col-reverse' : 'flex-col',
                className,
            )}
            surface={
                <div data-anim="img-center delay-1" className="relative size-full">
                    <Image
                        src={img.portrait}
                        alt={alt}
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="size-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/15" />
                </div>
            }
            {...dataAttributes(props)}
        >
            <div
                className={cn(
                    'flex justify-between',
                    isReversed && 'flex-row-reverse items-end text-right',
                )}
            >
                <div
                    data-anim="split-text delay-6"
                    className="sm:max-w-[18ch] text-10 sm:text-18 leading-130 font-medium"
                >
                    {text}
                </div>
            </div>

            <div>
                <div
                    data-anim="split-text delay-7"
                    className="text-14 md:text-20 lg:text-24 leading-120 -tracking-2 font-medium"
                >
                    {name}
                </div>

                <div
                    data-anim="split-text delay-8"
                    className="text-12 sm:text-14 md:text-16 leading-100 text-body-1 mt-0.5 md:mt-1"
                >
                    {position}
                </div>
            </div>
        </SurfaceCard>
    );
}
