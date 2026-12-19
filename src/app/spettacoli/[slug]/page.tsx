import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ProjectsNav } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { PortfolioHero1, ImageSection } from '@/components/sections';
import { Button, Image, Subtitle, Video } from '@/components/ui';
import { general } from '@/data/general';
import { getNextShow, getShow, showLabels, shows } from '@/data/shows';
import { JsonLd } from '@/components/seo';
import { eventJsonLd, ogDefaults } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

export const dynamicParams = false;

type ShowPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return shows.map((show) => ({ slug: show.slug }));
}

export async function generateMetadata({ params }: ShowPageProps): Promise<Metadata> {
    const { slug } = await params;
    const show = getShow(slug);

    if (!show) return {};

    return {
        title: show.title,
        description: show.text,
        alternates: { canonical: siteUrl(`${show.url}/`) },
        openGraph: {
            ...ogDefaults,
            title: `${show.title} — ${general.name}`,
            description: show.text,
            url: siteUrl(show.url),
        },
    };
}

export default async function ShowPage({ params }: ShowPageProps) {
    const { slug } = await params;
    const show = getShow(slug);

    if (!show) notFound();

    const nextShow = getNextShow(slug);
    const { gallery } = show;
    const asset = (file: string) => `${gallery.base}${file}`;

    const fields: { label: string; value: string | number }[] = [
        { label: showLabels.date, value: show.date },
        { label: showLabels.time, value: show.time },
        { label: showLabels.location, value: show.location },
        { label: showLabels.year, value: show.date ? undefined : show.year },
    ].filter((field) => Boolean(field.value)) as { label: string; value: string | number }[];

    const eventData = eventJsonLd({
        name: show.title,
        description: show.text,
        startDate: show.startDate,
        location: show.location,
        url: show.url,
    });

    return (
        <PageLayout
            mainClassName="bg-section-1"
            headerProps={{ hasThemeSwitcher: true }}
            footer={null}
        >
            {eventData ? <JsonLd data={eventData} /> : null}
            <PortfolioHero1 project={show} fields={fields} />

            <div className="grid gap-y-18 sm:gap-y-20 lg:gap-y-40 pt-section-lg">
                <section>
                    <div data-anim-container className="container">
                        <div className="grid-main gap-y-10">
                            <div className="col-span-full md:col-span-3 max-md:order-2">
                                <div
                                    data-anim="split-text delay-1"
                                    className="text-10 md:text-12 leading-130 tracking-2 font-medium uppercase text-content-1"
                                >
                                    {showLabels.overview[0]}
                                    <br />
                                    {showLabels.overview[1]}
                                </div>

                                <div
                                    data-anim="split-text delay-1"
                                    className="space-y-2 mt-8 md:mt-10"
                                >
                                    {show.tags.map((tag) => (
                                        <div key={tag} className="text-14 leading-100 font-medium">
                                            {tag}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="col-span-full md:col-span-9 xl:col-span-6">
                                <h2
                                    data-anim="split-text delay-1"
                                    className="text-40 sm:text-48 md:text-60 font-medium leading-110"
                                >
                                    {show.overviewTitle}
                                </h2>

                                <div
                                    data-anim="split-text delay-3"
                                    className="space-y-6 text-16 md:text-24 leading-160 mt-8 md:mt-15"
                                >
                                    {show.overviewText.map((paragraph) => (
                                        <p key={paragraph}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="container">
                    <div className="grid-main gap-1">
                        {['col-span-full md:col-[2/span_5]', 'col-span-full md:col-[7/span_5]'].map(
                            (placement, index) => (
                                <div key={placement} className={placement}>
                                    <div className="overflow-clip relative aspect-4/5 rounded-24">
                                        <Image
                                            src={asset(gallery.grid1[index] ?? '')}
                                            alt={`${show.title}: momento dello spettacolo`}
                                            sizes="(min-width: 768px) 42vw, 100vw"
                                            className="size-full object-cover"
                                        />
                                    </div>
                                </div>
                            ),
                        )}
                    </div>
                </div>

                <ImageSection data={{ src: asset(gallery.wide), alt: show.alt }} />

                <section>
                    <div data-anim-container className="container">
                        <div className="grid-main">
                            <div className="col-span-full md:col-[3/span_8] xl:col-[4/span_6]">
                                <Subtitle data-anim="fade delay-1" className="mb-6 md:mb-8">
                                    {showLabels.highlight}
                                </Subtitle>

                                <h2
                                    data-anim="split-text delay-1"
                                    className="text-28 md:text-48 font-medium leading-110"
                                >
                                    {show.highlight}
                                </h2>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="grid grid-cols-1 gap-y-1 px-2">
                    <div className="grid md:grid-cols-2 gap-1">
                        {gallery.grid2.slice(0, 2).map((file) => (
                            <div key={file}>
                                <div className="overflow-clip relative aspect-1/1 rounded-32">
                                    <Image
                                        src={asset(file)}
                                        alt={`${show.title}: scena della coreografia`}
                                        sizes="(min-width: 768px) 50vw, 100vw"
                                        className="size-full object-cover"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="overflow-clip relative w-full aspect-1/1 md:aspect-16/9 rounded-32">
                        <Video
                            src={gallery.video}
                            autoPlay
                            muted
                            playsInline
                            loop
                            className="size-full object-cover"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                        {gallery.grid2.slice(2, 4).map((file) => (
                            <div key={file}>
                                <div className="overflow-clip relative aspect-1/1 rounded-24">
                                    <Image
                                        src={asset(file)}
                                        alt={`${show.title}: i danzatori in scena`}
                                        sizes="(min-width: 768px) 50vw, 100vw"
                                        className="size-full object-cover"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <section>
                    <div data-anim-container className="container">
                        <div className="grid-main">
                            <div className="col-span-full md:col-[3/span_8] xl:col-[4/span_6]">
                                <Subtitle data-anim="fade delay-1" className="mb-6 md:mb-8">
                                    {showLabels.credits}
                                </Subtitle>

                                <dl data-anim="split-text delay-2" className="border-t border-line-1">
                                    {show.credits.map((credit) => (
                                        <div
                                            key={credit.label}
                                            className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line-1 py-5"
                                        >
                                            <dt className="text-12 leading-100 uppercase tracking-2 font-medium text-content-1">
                                                {credit.label}
                                            </dt>
                                            <dd className="text-16 md:text-20 leading-120 font-medium text-right">
                                                {credit.value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                                {show.ticketUrl ? (
                                    <div className="mt-10">
                                        <Button
                                            href={show.ticketUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="-solid -button-type-1"
                                        >
                                            {showLabels.tickets}
                                        </Button>
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <ProjectsNav
                href={nextShow.url}
                img={nextShow.img.portrait}
                alt={nextShow.alt}
                title={showLabels.nextShow}
            />
        </PageLayout>
    );
}
