import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type HelpCtaProps = DataAttributes & {
    className?: string;
    button: {
        label: string;
        href: string;
    };
};

/**
 * Help CTA card. Port of `blocks/HelpCta.astro`.
 *
 * Like `QuoteCta`, the reference ignores its `img`/`title` props and hardcodes
 * `team[5]` (Amelia Roth); the P5 decision keeps that output and stores the
 * values in `siteCopy.helpCta`. Only the button is provided by the page.
 */
export function HelpCta({ className, button, ...props }: HelpCtaProps) {
    const data = siteCopy.helpCta;

    return (
        <div
            className={cn(
                'flex items-center w-full sm:w-max h-[140px] rounded-24 bg-card-2 p-1',
                className,
            )}
            {...props}
        >
            <Image
                src={data.img}
                alt={data.alt}
                width={100}
                height={132}
                sizes="(min-width: 640px) 90px, 100px"
                className="shrink-0 w-[100px] sm:w-[90px] h-full rounded-24 object-cover"
            />

            <div className="sm:max-w-[210px] p-5">
                <div className="text-18 leading-130 -tracking-2 font-medium">{data.text}</div>

                <Button href={button.href} className="mt-4">
                    {button.label}
                </Button>
            </div>
        </div>
    );
}
