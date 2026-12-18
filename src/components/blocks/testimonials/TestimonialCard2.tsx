import { StarRating } from '@/components/blocks/StarRating';
import { Image } from '@/components/ui/Image';
import type { TestimonialCard1Data } from '@/data/testimonials';
import { dataAttributes } from '@/lib/attrs';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type TestimonialCard2Props = DataAttributes &
    TestimonialCard1Data & {
        className?: string;
        bg?: string;
    };

/** Port of `testimonials/TestimonialCard2.astro`. */
export function TestimonialCard2({
    className,
    bg = 'bg-card-1',
    isReversed,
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
}: TestimonialCard2Props) {
    return (
        <div
            className={cn(
                'flex flex-col h-full rounded-20 md:rounded-24',
                bg,
                className,
                isReversed && 'lg:flex-col-reverse',
            )}
            {...dataAttributes(props)}
        >
            <div className="flex items-center justify-between p-6 md:py-7 md:px-9">
                <div className="relative flex justify-center items-center h-5 md:h-6 lg:h-7">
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
                    <StarRating rating={4.5} />
                </div>
            </div>

            <div className="h-px w-full bg-title-1/10" />

            <div
                className={cn(
                    'flex flex-col justify-between gap-y-15 md:gap-y-20 h-full aspect -1/1 2xl:aspect-10/11 p-6 md:py-8 md:px-9',
                    isReversed && 'lg:flex-col-reverse',
                )}
            >
                <p className="text-14 md:text-18 leading-140 text-title-1">{text}</p>

                <div className="flex items-center gap-3 md:gap-4">
                    <Image
                        className="size-10 md:size-13 rounded-full object-cover"
                        src={img.avatar}
                        alt={alt}
                        width={52}
                        height={52}
                        sizes="(min-width: 768px) 52px, 40px"
                    />

                    <div className="leading-100">
                        <h3 className="text-14 md:text-16 font-medium">{name}</h3>

                        <div className="text-12 md:text-14 text-body-1 mt-1">{position}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
