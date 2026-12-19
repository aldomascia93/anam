import type { Metadata } from 'next';

import { PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { FaqInner } from '@/components/sections';
import { Button, Subtitle } from '@/components/ui';
import { contactPage } from '@/data/contactPage';
import { general } from '@/data/general';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Contatti',
    description: contactPage.intro,
    alternates: { canonical: siteUrl(`${routes.contact}/`) },
    openGraph: {
        title: `Contatti — ${general.fullName}`,
        description: contactPage.intro,
        url: siteUrl(routes.contact),
    },
};

/** Pagina "Contatti" (nessun modulo): recapiti, Instagram, luoghi e mappa. */
export default function ContactPage() {
    const { info, map, trial } = contactPage;
    const telHref = `tel:${general.number.replace(/\s+/g, '')}`;

    return (
        <PageLayout>
            <PageHero
                data={contactPage.hero}
                content={
                    <div
                        data-anim="split-text delay-1"
                        className="max-w-[40ch] text-16 md:text-20 lg:text-24 leading-130 -tracking-2 font-medium"
                    >
                        <span className="inline-block w-[3ch] md:w-[4ch]" /> {contactPage.quote}
                    </div>
                }
            />

            <section className="pt-10 pb-section-lg">
                <div data-anim-container className="container">
                    <div className="grid-main gap-y-12">
                        <div
                            data-anim="slide-up delay-1"
                            className="col-span-full lg:col-span-5"
                            data-contact-info
                        >
                            <p className="max-w-[40ch]">{contactPage.intro}</p>

                            <dl className="flex flex-col gap-5 mt-10 lg:mt-12 text-16 md:text-18 leading-130 font-medium">
                                <div data-contact-item className="border-t border-line-1 pt-5">
                                    <dt className="text-12 leading-100 tracking-2 uppercase font-medium text-content-1">
                                        {info.addressLabel}
                                    </dt>
                                    <dd className="mt-2">
                                        <address className="not-italic max-w-[24ch]">
                                            {general.address}
                                        </address>
                                    </dd>
                                </div>

                                <div data-contact-item className="border-t border-line-1 pt-5">
                                    <dt className="text-12 leading-100 tracking-2 uppercase font-medium text-content-1">
                                        {info.phoneLabel}
                                    </dt>
                                    <dd className="mt-2">
                                        <a href={telHref} className="inline-block py-2 -my-2">
                                            {general.number}
                                        </a>
                                    </dd>
                                </div>

                                <div data-contact-item className="border-t border-line-1 pt-5">
                                    <dt className="text-12 leading-100 tracking-2 uppercase font-medium text-content-1">
                                        {info.emailLabel}
                                    </dt>
                                    <dd className="mt-2">
                                        <a
                                            href={`mailto:${general.email}`}
                                            className="inline-block py-2 -my-2"
                                        >
                                            {general.email}
                                        </a>
                                    </dd>
                                </div>

                                <div data-contact-item className="border-t border-line-1 pt-5">
                                    <dt className="text-12 leading-100 tracking-2 uppercase font-medium text-content-1">
                                        {info.instagramLabel}
                                    </dt>
                                    <dd className="mt-2">
                                        <a
                                            href={general.instagram.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-block py-2 -my-2"
                                        >
                                            {general.instagram.handle}
                                        </a>
                                    </dd>
                                </div>

                                <div data-contact-item className="border-t border-line-1 pt-5">
                                    <dt className="text-12 leading-100 tracking-2 uppercase font-medium text-content-1">
                                        {info.venuesLabel}
                                    </dt>
                                    <dd className="mt-2">
                                        <ul className="flex flex-col gap-1">
                                            {general.venues.map((venue) => (
                                                <li key={venue}>{venue}</li>
                                            ))}
                                        </ul>
                                    </dd>
                                </div>
                            </dl>

                            <div className="mt-10 lg:mt-12">
                                <Button
                                    href={general.instagram.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="-md -solid -button-type-1"
                                >
                                    {info.instagramCta}
                                </Button>
                            </div>
                        </div>

                        <div
                            data-anim="slide-up delay-2"
                            className="col-span-full lg:col-[7/-1]"
                            data-contact-map
                        >
                            <Subtitle className="mb-5 lg:mb-6">{map.title}</Subtitle>

                            <div className="overflow-clip relative w-full aspect-4/3 lg:aspect-1/1 rounded-16 md:rounded-24 bg-card-1">
                                <iframe
                                    title={map.iframeTitle}
                                    src={general.mapEmbedUrl}
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                    className="absolute inset-0 size-full border-0"
                                />
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 mt-5">
                                <a
                                    href={general.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block py-2 text-16 font-medium underline underline-offset-4"
                                >
                                    {map.link}
                                </a>

                                <p className="max-w-[44ch] text-12 md:text-14 leading-130 text-content-1">{map.note}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <FaqInner
                className="pt-section-lg pb-section-lg"
                title={trial.title}
                text={trial.text}
                buttonHref={general.instagram.url}
                buttonLabel={info.instagramCta}
            />
        </PageLayout>
    );
}
