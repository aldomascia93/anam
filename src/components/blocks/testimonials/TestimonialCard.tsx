import { StarRating } from '@/components/blocks/StarRating';
import { Image } from '@/components/ui/Image';
import type { TestimonialCardData } from '@/data/testimonials';
import { dataAttributes } from '@/lib/attrs';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type TestimonialCardProps = DataAttributes &
    TestimonialCardData & {
        className?: string;
    };

/** Testimonial card with a client logo and rating. Port of `testimonials/TestimonialCard.astro`. */
export function TestimonialCard({
    className,
    clientImg,
    clientImgLight,
    clientAlt,
    clientWidth,
    clientHeight,
    text,
    img,
    alt,
    name,
    position,
    ...props
}: TestimonialCardProps) {
    return (
        <div
            className={cn('flex flex-col xl:min-h-150 rounded-24 bg-card-1', className)}
            {...dataAttributes(props)}
        >
            <div className="flex justify-between items-center p-7 md:py-10 md:px-12">
                <div className="relative flex justify-center items-center h-5 md:h-6 lg:h-8">
                    <Image
                        src={clientImg}
                        alt={clientAlt}
                        width={clientWidth}
                        height={clientHeight}
                        className="size-full dark:invisible"
                    />
                    <Image
                        src={clientImgLight}
                        alt={clientAlt}
                        width={clientWidth}
                        height={clientHeight}
                        className="size-full absolute invisible dark:visible"
                    />
                </div>

                <div className="flex gap-0 md:gap-0.5">
                    <StarRating variant="lg" rating={4.5} />
                </div>
            </div>

            <div className="h-px w-full bg-line-1" />

            <div className="flex flex-col justify-between h-full p-7 md:py-12 md:px-12">
                <p className="text-16 md:text-18 lg:text-20">{text}</p>

                <div className="flex items-center gap-2 lg:gap-3 mt-12 sm:mt-10">
                    <Image
                        className="size-10 md:size-12 rounded-full object-cover"
                        src={img.avatar}
                        alt={alt}
                        width={48}
                        height={48}
                        sizes="(min-width: 768px) 48px, 40px"
                    />

                    <div className="leading-100">
                        <h3 className="text-14 md:text-16 font-medium">{name}</h3>

                        <div className="text-10 md:text-12 font-medium uppercase text-content-1 mt-1">
                            {position}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
