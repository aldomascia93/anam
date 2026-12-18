import { siteCopy, socialLinks } from '@/data/site';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type Footer2Props = DataAttributes & {
    className?: string;
};

/** Compact footer with a contact call-to-action. Port of `Footer2.astro`. */
export function Footer2({ className, ...props }: Footer2Props) {
    const copy = siteCopy.footer2;

    return (
        <footer className={cn('pt-15 md:pt-30 xl:pt-40 relative z-0', className)} {...props}>
            <div className="container">
                <h2 className="md:text-center text-40 sm:text-60 lg:text-80 xl:text-100 md:leading-90 -tracking-3 font-medium">
                    {copy.title[0]}
                    <br className="hidden md:block" /> {copy.title[1]}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 mt-6 sm:mt-20 md:mt-35 xl:mt-50">
                    <p className="max-w-[22ch] text-16 md:text-18 leading-140">{copy.text}</p>

                    <div className="md:text-center">
                        <div className="text-24 sm:text-28 lg:text-32 leading-100 -tracking-2 font-medium">
                            {copy.talk}
                        </div>

                        <a
                            href={`mailto:${copy.email}`}
                            className="block text-18 lg:text-20 font-medium mt-2 md:mt-4"
                        >
                            {copy.email}
                        </a>
                    </div>

                    <div className="flex md:justify-end">
                        <div className="flex flex-col gap-3 sm:gap-4 md:text-right text-14 leading-100 font-medium">
                            {socialLinks.map((link) => (
                                <a key={link.href} href={link.href}>
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap justify-between gap-2 md:gap-4 py-6 sm:py-10 mt-6 md:mt-25">
                    <div className="text-10 md:text-12 uppercase leading-130 text-content-1">
                        {copy.handcrafted[0]}
                        <br /> {copy.handcrafted[1]}
                    </div>

                    <div className="text-center text-18 sm:text-20 font-medium max-md:mb-2">
                        {copy.wordmark}
                    </div>

                    <div className="text-right text-10 md:text-12 uppercase leading-130 text-content-1">
                        {copy.rights[0]}
                        <br /> {copy.rights[1]}
                    </div>
                </div>
            </div>
        </footer>
    );
}
