import { cn } from '@/lib/cn';
import { Icon } from '@/components/ui/Icon';

export type StarRatingProps = {
    variant?: 'sm' | 'md' | 'lg';
    rating: number;
};

const variants = {
    sm: 'size-2.5',
    md: 'size-3 md:size-3.5',
    lg: 'size-3 md:size-4',
} as const;

/** Port of `StarRating.astro`: full stars, optional half, then empty stars. */
export function StarRating({ variant = 'md', rating }: StarRatingProps) {
    const totalStars = 5;
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = totalStars - fullStars - (hasHalfStar ? 1 : 0);

    const className = cn(variants[variant], 'stroke-2 text-yellow-1');

    return (
        <>
            {Array.from({ length: fullStars }, (_, index) => (
                <Icon key={`full-${index}`} name="star" className={className} />
            ))}

            {hasHalfStar ? <Icon name="star-half" className={className} /> : null}

            {Array.from({ length: emptyStars }, (_, index) => (
                <Icon
                    key={`empty-${index}`}
                    name="star"
                    className={cn(variants[variant], 'stroke-2 text-dark-1/15')}
                />
            ))}
        </>
    );
}
