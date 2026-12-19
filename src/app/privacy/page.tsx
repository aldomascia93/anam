import type { Metadata } from 'next';

import { PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { general } from '@/data/general';
import { privacyPage, privacyUpdatedAt } from '@/data/privacy';
import { routes } from '@/lib/routes';
import { ogDefaults } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Privacy',
    description: privacyPage.intro,
    alternates: { canonical: siteUrl(`${routes.privacy}/`) },
    openGraph: {
        ...ogDefaults,
        title: `Privacy — ${general.fullName}`,
        description: privacyPage.intro,
        url: siteUrl(routes.privacy),
    },
};

/** Informativa privacy. Testo in `src/data/privacy.ts` (da far verificare prima del lancio). */
export default function PrivacyPage() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }}>
            <PageHero data={privacyPage.hero} />

            <section className="pt-10 pb-section-lg">
                <div data-anim-container className="container">
                    <div className="grid-main">
                        <div
                            data-anim="slide-up delay-1"
                            className="col-span-full md:col-[3/span_8] xl:col-[4/span_6] text-16 md:text-18 leading-150 text-body-1 [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-opacity [&_a:hover]:opacity-70"
                            data-privacy
                        >
                            <p className="md:text-20">{privacyPage.intro}</p>
                            <p data-privacy-updated className="mt-4 text-13 md:text-14 text-content-1">
                                {privacyPage.updatedLabel}: {privacyUpdatedAt}
                            </p>

                            {privacyPage.sections.map((section) => (
                                <section
                                    key={section.id}
                                    aria-labelledby={`privacy-${section.id}`}
                                    data-privacy-section
                                    className="mt-12 lg:mt-16 pt-8 border-t border-line-1"
                                >
                                    <h2
                                        id={`privacy-${section.id}`}
                                        data-privacy-title
                                        className="text-28 md:text-32 leading-110 font-medium text-title-1"
                                    >
                                        {section.title}
                                    </h2>
                                    {section.paragraphs?.map((text) => (
                                        <p key={text} className="mt-4 max-w-[68ch]">
                                            {text}
                                        </p>
                                    ))}
                                    {section.list ? (
                                        <ul data-privacy-list className="mt-4 list-disc marker:text-content-1 pl-6 max-w-[68ch]">
                                            {section.list.map((item) => (
                                                <li key={item} className="mt-2 pl-1">
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : null}
                                </section>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
