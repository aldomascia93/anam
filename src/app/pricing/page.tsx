import type { Metadata } from 'next';

import { ClientCard, MarqueeLayout, PageHero, PricingCard2 } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { CTA2, FaqInner } from '@/components/sections';
import { clients } from '@/data/clients';
import { general } from '@/data/general';
import { pricingSwitch1 } from '@/data/pricing';
import { pricingPageCopy } from '@/data/pricingPage';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: pricingPageCopy.hero.text,
    alternates: { canonical: siteUrl(`${routes.pricing}/`) },
    openGraph: {
        title: general.name,
        description: pricingPageCopy.hero.text,
        url: siteUrl(routes.pricing),
    },
};

/**
 * Port of `plinth-html/src/pages/pricing.astro`. The page reuses `pricing1`
 * (ported as `pricingSwitch1`) and the shared `PricingCard2`.
 */
export default function PricingPage() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }}>
            <PageHero variant="center" className="pb-section-sm" data={pricingPageCopy.hero}>
                <div data-anim-container className="container">
                    <div className="grid-main max-lg:gap-1 lg:gap-20 xl:gap-24 2xl:gap-1 drop-shadow-card-1 pt-section-lg">
                        {pricingSwitch1.map((plan, index) => (
                            <div
                                key={plan.title}
                                className="col-span-full sm:col-span-6 lg:col-span-4"
                            >
                                <PricingCard2
                                    data={plan}
                                    index={index + 1}
                                    className="bg-card-1"
                                    padding="py-8 px-7 sm:p-8 lg:p-10"
                                    data-anim="slide-up delay-4"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </PageHero>

            <div className="pt-section-md pb-section-sm">
                <MarqueeLayout data-speed="60" wrapperClass="flex items-center gap-x-1">
                    {clients.map((client, index) => (
                        <div key={`${client.img}-${index}`} className="w-[220px] md:w-[400px]">
                            <ClientCard
                                index={index + 1}
                                {...client}
                                className="aspect-5/3 bg-card-2"
                            />
                        </div>
                    ))}
                </MarqueeLayout>

                <MarqueeLayout
                    data-speed="60"
                    data-direction="right"
                    className="pt-1"
                    wrapperClass="flex items-center gap-x-1"
                >
                    {clients.map((client, index) => (
                        <div key={`${client.img}-${index}`} className="w-[220px] md:w-[400px]">
                            <ClientCard
                                index={index + 1}
                                {...client}
                                className="aspect-5/3 bg-card-2"
                            />
                        </div>
                    ))}
                </MarqueeLayout>
            </div>

            <FaqInner className="pt-section-lg pb-section-lg" />

            <CTA2 isVideoBg className="pt-section-md pb-section-md" />
        </PageLayout>
    );
}
