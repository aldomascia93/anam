import type { Metadata } from 'next';

import { PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { CTA2, FaqInner, PricingPlans } from '@/components/sections';
import { Subtitle } from '@/components/ui';
import { general } from '@/data/general';
import { pricingPageCopy } from '@/data/pricingPage';
import { routes } from '@/lib/routes';
import { ogDefaults } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Quote',
    description: pricingPageCopy.hero.text,
    alternates: { canonical: siteUrl(`${routes.pricing}/`) },
    openGraph: {
        ...ogDefaults,
        title: `Quote — ${general.fullName}`,
        description: pricingPageCopy.hero.text,
        url: siteUrl(routes.pricing),
    },
};

/** Pagina "Quote": quote dei laboratori (segnaposto), voci accessorie e certificato medico. */
export default function PricingPage() {
    const { fees } = pricingPageCopy;

    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }}>
            <PageHero variant="center" className="pb-section-sm" data={pricingPageCopy.hero}>
                <div data-anim-container className="container">
                    <PricingPlans className="pt-section-lg" />
                </div>
            </PageHero>

            <section className="pt-section-md pb-section-sm">
                <div data-anim-container className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <Subtitle data-anim="slide-up delay-1">{fees.subtitle}</Subtitle>
                        </div>

                        <div className="col-span-full lg:col-span-9">
                            <h2
                                data-anim="slide-up delay-1"
                                className="max-w-[18ch] text-40 md:text-60 lg:text-80 max-lg:mt-6"
                            >
                                {fees.title}
                            </h2>

                            <ul className="mt-10 lg:mt-15">
                                {fees.items.map((item, index) => (
                                    <li
                                        key={item.title}
                                        data-anim={`slide-up delay-${index + 2}`}
                                        className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-b first:border-t border-line-1 py-6 md:py-10"
                                    >
                                        <div className="max-w-[44ch]">
                                            <h3 className="text-18 md:text-24 leading-120 font-medium">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2">{item.text}</p>
                                        </div>

                                        <p className="text-24 md:text-32 leading-100 -tracking-2 font-medium tabular-nums">
                                            {item.price}
                                        </p>
                                    </li>
                                ))}
                            </ul>

                            <div
                                data-anim="slide-up delay-5"
                                className="max-w-[56ch] mt-10 lg:mt-15"
                            >
                                <h3 className="text-18 md:text-24 leading-120 font-medium">
                                    {fees.note.title}
                                </h3>

                                <p className="mt-3">{fees.note.text}</p>

                                <p className="text-12 md:text-14 text-content-1 mt-6">
                                    {fees.disclaimer}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <FaqInner className="pt-section-lg pb-section-lg" />

            <CTA2 isVideoBg className="pt-section-md pb-section-md" />
        </PageLayout>
    );
}
