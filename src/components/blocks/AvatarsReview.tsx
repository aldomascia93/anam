import { Image } from '@/components/ui/Image';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { StarRating } from './StarRating';

export type AvatarsReviewProps = DataAttributes & {
    className?: string;
};

const avatars = [
    'testimonials/avatars/1.webp',
    'testimonials/avatars/2.webp',
    'testimonials/avatars/3.webp',
    'testimonials/avatars/4.webp',
    'testimonials/avatars/5.webp',
];

/** Social proof row: avatar stack + rating. */
export function AvatarsReview({ className, ...props }: AvatarsReviewProps) {
    return (
        <div className={cn('flex items-center gap-x-3 md:gap-x-3', className)} {...props}>
            <div className="flex -space-x-3.5">
                {avatars.map((src) => (
                    <Image
                        key={src}
                        src={src}
                        alt=""
                        width={80}
                        height={80}
                        sizes="(min-width: 768px) 36px, 32px"
                        className="size-8 md:size-9 rounded-full border border-white"
                    />
                ))}
            </div>

            <div>
                <div className="flex items-center gap-x-2">
                    <div className="text-12 leading-100 font-medium">
                        {siteCopy.reviews.score}
                        <span className="text-content-1">{siteCopy.reviews.outOf}</span>
                    </div>

                    <div className="flex -ml-px gap-x-0.5" aria-hidden="true">
                        <StarRating variant="sm" rating={4.5} />
                    </div>
                </div>

                <div className="text-12 leading-100 text-body-1 mt-1.5">
                    {siteCopy.reviews.trustedBy}{' '}
                    <span className="font-medium text-title-1">{siteCopy.reviews.clients}</span>
                </div>
            </div>
        </div>
    );
}
