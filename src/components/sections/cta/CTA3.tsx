import { Button } from '@/components/ui/Button';
import { Plus } from '@/components/ui/Plus';
import { Subtitle } from '@/components/ui/Subtitle';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type CTA3Props = DataAttributes & {
    className?: string;
    subtitle: string;
    title: string;
    button: { label: string; href: string };
};

/** Closing call to action without media. Port of `sections/CTA3.astro`. */
export function CTA3({ className, subtitle, title, button, ...props }: CTA3Props) {
    return (
        <section className={cn('relative z-0', className)} {...props}>
            <div className="container">
                <div className="flex justify-between gap-5 mb-25 lg:mb-30 xl:mb-45">
                    <Plus size="xs" line="sm" />
                    <Plus size="xs" line="sm" />
                    <Plus size="xs" line="sm" />
                </div>

                <div className="flex flex-col items-center text-center mx-auto">
                    <Subtitle className="mb-8 md:mb-10 lg:mb-12">{subtitle}</Subtitle>

                    <h2 className="max-w-[14ch] text-40 sm:text-60 md:text-72 lg:text-80 xl:text-120 leading-95 -tracking-3">
                        {title}
                    </h2>

                    <Button
                        href={button.href}
                        className="-lg -outline -button-type-1 mt-8 md:mt-10 lg:mt-15"
                    >
                        {button.label}
                    </Button>
                </div>
            </div>
        </section>
    );
}
