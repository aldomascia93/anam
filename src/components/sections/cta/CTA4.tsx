import { Fragment } from 'react';

import { Image } from '@/components/ui/Image';
import { home4 } from '@/data/home4';
import { team } from '@/data/team';

/** Port of `sections/CTA4.astro`. */
export function CTA4() {
    const member = team[2];

    return (
        <div data-anim-container className="grid-main gap-y-12">
            <div className="col-span-full md:col-span-6 max-md:order-2">
                <div className="grid gap-y-3 lg:gap-y-5 md:max-w-[200px] lg:max-w-[280px]">
                    <div className="flex justify-between items-center">
                        <div className="size-1.5 rounded-full bg-surface-3" />

                        <div className="text-14 font-medium uppercase text-content-1">
                            {home4.cta.est}
                        </div>
                    </div>

                    <div className="overflow-clip relative w-full aspect-2/3 rounded-24">
                        <Image
                            src={home4.cta.image.src}
                            alt={home4.cta.image.alt}
                            sizes="(min-width: 1024px) 280px, (min-width: 768px) 200px, 100vw"
                            className="size-full object-cover"
                        />
                    </div>

                    <div className="mt-2 lg:mt-4">
                        <p className="max-w-[32ch] text-14 leading-130 font-medium">
                            <span className="inline-block w-[6ch]" />
                            {home4.cta.caption}
                        </p>
                    </div>
                </div>
            </div>

            <div className="col-span-full md:col-[7/-1]">
                <div className="text-10 sm:text-12 md:text-14 font-medium leading-100 tracking-2 uppercase mb-6 md:mb-10 xl:mb-18">
                    {home4.cta.brand}
                </div>

                <h2
                    data-anim="split-text delay-2"
                    className="max-w-[17ch] text-32 sm:text-40 lg:text-48 xl:text-60 2xl:text-80 md:leading-95 -tracking-3 text-content-1"
                >
                    {home4.cta.title.map((segment, index) => (
                        <Fragment key={segment.text}>
                            {index > 0 ? ' ' : null}
                            {'highlight' in segment && segment.highlight ? (
                                <span className="text-title-1">{segment.text}</span>
                            ) : (
                                segment.text
                            )}
                        </Fragment>
                    ))}
                </h2>

                <div
                    data-anim="slide-up delay-6"
                    className="flex items-center gap-3 mt-8 md:mt-10 xl:mt-15"
                >
                    <Image
                        src={member.img.avatar}
                        alt={member.alt}
                        width={48}
                        height={48}
                        sizes="48px"
                        className="size-12 rounded-full object-cover"
                    />

                    <div>
                        <div className="text-16 leading-100 font-medium">{member.name}</div>

                        <div className="text-12 leading-100 font-medium uppercase text-content-1 mt-2">
                            {member.position}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
