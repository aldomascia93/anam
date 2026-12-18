import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type QuoteCtaProps = DataAttributes & {
    className?: string;
};

/**
 * Quote CTA. Port of `blocks/QuoteCta.astro`.
 *
 * The reference ignores its `img`/`title` props and hardcodes `team[5]`
 * (Amelia Roth); the P5 decision keeps the same output and stores the values in
 * `siteCopy.quoteCta`.
 */
export function QuoteCta({ className, ...props }: QuoteCtaProps) {
    const data = siteCopy.quoteCta;

    return (
        <div className={cn(className)} {...props}>
            <div className="flex lg:flex-col items-center lg:items-start gap-5 md:gap-6">
                <Image
                    src={data.img}
                    alt={data.alt}
                    width={100}
                    height={100}
                    sizes="(min-width: 1024px) 100px, (min-width: 768px) 80px, 48px"
                    className="size-12 md:size-20 lg:size-25 object-cover rounded-full md:rounded-16"
                />

                <div className="text-16 md:text-20 leading-130 -tracking-2 font-medium">
                    {data.title[0]}
                    <br />
                    {data.title[1]}
                </div>
            </div>

            <div className="flex mt-5 md:mt-6">
                <Button href={data.button.href} className="-sm -solid -button-type-1">
                    {data.button.label}
                </Button>
            </div>
        </div>
    );
}
