import { siteCopy, socialLinks } from '@/data/site';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { FooterTitleReveal } from './FooterTitleReveal';

export type FooterProps = DataAttributes & {
    className?: string;
    bg?: string;
};

/** Port of `Footer.astro`. The big wordmark reveal is a client child. */
export function Footer({ className, bg = 'bg-section-1', ...props }: FooterProps) {
    return (
        <footer
            className={cn('overflow-clip relative z-0', bg, className)}
            data-module="footer-title-reveal"
            data-footer
            {...props}
        >
            <div className="container flex flex-col justify-between h-full pt-15 lg:pt-25">
                <div className="grid-main gap-x-10 md:gap-x-5 gap-y-10">
                    <div className="col-span-full sm:col-span-6">
                        <div className="max-w-[340px]">
                            <p>
                                {siteCopy.footer.intro.map((segment, index) =>
                                    segment.medium ? (
                                        <span key={index} className="font-medium">
                                            {segment.text}
                                        </span>
                                    ) : (
                                        <span key={index}>{segment.text}</span>
                                    ),
                                )}
                            </p>
                        </div>
                    </div>

                    <div className="col-span-full sm:col-span-6 md:col-span-3 lg:col-span-4">
                        <div className="flex flex-col gap-y-2 md:gap-y-4 text-14 leading-100 font-medium">
                            {socialLinks.map((link) => (
                                <a key={link.href} href={link.href}>
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="col-span-full md:col-[-2/-1]">
                        <div className="flex lg:justify-end">
                            <div className="text-14 md:text-16 lg:text-20 leading-100 font-medium -tracking-3">
                                {siteCopy.footer.copyright}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between flex-wrap gap-1.5 md:gap-4 text-10 md:text-12 leading-100 uppercase font-medium text-content-1 mt-15 md:mt-30 lg:mt-60 pb-8">
                    <div>{siteCopy.footer.handcrafted}</div>
                    <div>{siteCopy.footer.rights}</div>
                </div>

                <div className="mt-6 md:mt-20">
                    <div
                        className="text-[39vw] sm:text-[260px] md:text-[320px] lg:text-[430px] xl:text-[540px] 2xl:text-[690px] leading-70 -tracking-4 font-medium whitespace-nowrap text-black dark:text-white mb-[-0.1em] sm:mb-[-0.32em] ml-[-0.077em]"
                        data-title
                    >
                        {siteCopy.footer.wordmark}
                    </div>
                </div>
            </div>

            <FooterTitleReveal />
        </footer>
    );
}
