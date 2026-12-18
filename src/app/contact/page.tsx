import type { CSSProperties } from 'react';
import type { Metadata } from 'next';

import { ContactForm1, PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { FaqInner, VideoSection } from '@/components/sections';
import { Image } from '@/components/ui';
import { contactPage } from '@/data/contactPage';
import { general } from '@/data/general';
import { team } from '@/data/team';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: contactPage.intro,
    alternates: { canonical: siteUrl(`${routes.contact}/`) },
    openGraph: {
        title: general.name,
        description: contactPage.intro,
        url: siteUrl(routes.contact),
    },
};

/** Port of `plinth-html/src/pages/contact.astro`. */
export default function ContactPage() {
    const member = team[0];

    return (
        <PageLayout>
            <PageHero
                data={contactPage.hero}
                content={
                    <>
                        <div
                            data-anim="split-text delay-1"
                            className="max-w-[40ch] text-16 md:text-20 lg:text-24 leading-130 -tracking-2 font-medium"
                        >
                            <span className="inline-block w-[3ch] md:w-[4ch]" /> {contactPage.quote}
                        </div>

                        <div className="flex items-center gap-3 sm:gap-4 mt-6 lg:mt-10">
                            <div
                                data-anim="img-center delay-2"
                                style={{ '--rounded': '200px' } as CSSProperties}
                            >
                                <Image
                                    src={member.img.avatar}
                                    alt={member.alt}
                                    width={80}
                                    height={80}
                                    sizes="48px"
                                    className="size-12 rounded-full object-cover"
                                />
                            </div>

                            <div data-anim="split-text delay-4">
                                <div className="text-16 sm:text-18 leading-100 font-medium">
                                    {member.name}
                                </div>

                                <div className="text-12 leading-100 font-medium uppercase text-content-1 mt-2">
                                    {member.position}
                                </div>
                            </div>
                        </div>
                    </>
                }
            />

            <section className="pt-10 pb-section-lg">
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-6">
                            <p className="max-w-[32ch]">{contactPage.intro}</p>

                            <div className="flex flex-col gap-3 mt-10">
                                <div className="max-w-[20ch] text-14 leading-130 font-medium">
                                    {general.address}
                                </div>

                                <div className="text-14 leading-100 font-medium">
                                    {general.number}
                                </div>

                                <div className="text-14 leading-100 font-medium">
                                    {general.email}
                                </div>
                            </div>
                        </div>

                        <div className="col-span-full lg:col-span-6">
                            <ContactForm1 />
                        </div>
                    </div>
                </div>
            </section>

            <VideoSection
                img="misc/4.webp"
                alt="Still from the studio showreel"
                title={
                    <>
                        A quick look at
                        <br className="hidden md:block" /> what we do best
                    </>
                }
            />

            <FaqInner className="pt-section-lg pb-section-lg" />
        </PageLayout>
    );
}
