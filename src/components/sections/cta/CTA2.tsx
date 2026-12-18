import { cn } from '@/lib/cn';
import { routes } from '@/lib/routes';
import type { DataAttributes } from '@/lib/types';

import { Button } from '@/components/ui/Button';
import { Plus } from '@/components/ui/Plus';
import { Subtitle } from '@/components/ui/Subtitle';
import { Video } from '@/components/ui/Video';

export type CTA2Props = DataAttributes & {
    /** Dark video backdrop behind the section. */
    isVideoBg?: boolean;
    className?: string;
};

/** Port of `sections/CTA2.astro`. */
export function CTA2({ isVideoBg = false, className, ...props }: CTA2Props) {
    return (
        <section className={cn('relative z-0', className)} {...props}>
            {isVideoBg ? (
                <div className="overflow-clip absolute inset-0 -z-1 lg:px-2">
                    <div className="size-full relative overflow-clip lg:rounded-32 bg-dark-2">
                        <Video
                            autoPlay
                            muted
                            playsInline
                            loop
                            src="videos/bg.mp4"
                            className="scale-110 contrast-140 grayscale-100 blur-[64px] size-full opacity-70 object-cover"
                        />

                        <div className="absolute inset-0 dark:bg-[radial-gradient(ellipse,transparent_0%,var(--color-dark-2)_70%)]" />
                    </div>
                </div>
            ) : null}

            <div data-anim-container className={cn('container', isVideoBg && 'dark')}>
                <div className="flex justify-between gap-5 mb-25 lg:mb-35 xl:mb-50">
                    <Plus size="xs" line="sm" color="text-title-1" />
                    <Plus size="xs" line="sm" color="text-title-1" />
                    <Plus size="xs" line="sm" color="text-title-1" />
                </div>

                <div className="flex flex-col items-center text-center">
                    <Subtitle data-anim="slide-up delay-1" className="mb-8 md:mb-10 lg:mb-15">
                        Is your big idea ready to go wild?
                    </Subtitle>

                    <h2
                        data-anim="split-text delay-2"
                        className="max-w-[10ch] text-60 sm:text-72 md:text-80 lg:text-100 xl:text-120 leading-95 -tracking-3"
                    >
                        Let&apos;s make it happen.
                    </h2>

                    <div data-anim="slide-up delay-4">
                        <Button
                            href={routes.contact}
                            className="-md -outline -button-type-1 mt-10 md:mt-15 lg:mt-18"
                        >
                            Get a Quote
                        </Button>
                    </div>

                    <div
                        data-anim="line delay-4"
                        className="w-full max-w-[420px] h-px mt-15 md:mt-20 lg:mt-30"
                    />

                    <p
                        data-anim="split-text delay-6"
                        className="max-w-[32ch] text-content-1 mt-6 lg:mt-8"
                    >
                        From concept to launch, we craft digital solutions that not only look
                        exceptional but connections that last.
                    </p>
                </div>
            </div>
        </section>
    );
}
