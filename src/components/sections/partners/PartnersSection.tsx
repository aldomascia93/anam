import { Image } from '@/components/ui/Image';
import { Subtitle } from '@/components/ui/Subtitle';
import { partners, partnersCopy, type Partner } from '@/data/partners';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type PartnersSectionProps = DataAttributes & {
    className?: string;
};

/** Marchio del partner: logo se presente, altrimenti wordmark testuale. */
function PartnerMark({ partner }: { partner: Partner }) {
    if (partner.logo) {
        return (
            <Image
                src={partner.logo}
                alt={partner.name}
                width={320}
                height={120}
                sizes="(min-width: 1024px) 240px, 50vw"
                className="h-12 md:h-16 w-auto object-contain"
            />
        );
    }

    return (
        <span className="text-24 md:text-32 leading-100 -tracking-2 font-medium">{partner.name}</span>
    );
}

/** Sponsor ufficiali e partner: wordmark testuali, pronti per i loghi (`logo` in `data/partners.ts`). */
export function PartnersSection({ className, ...props }: PartnersSectionProps) {
    return (
        <section className={cn(className)} aria-label={partnersCopy.listLabel} {...props}>
            <div data-anim-container className="container">
                <div className="grid-main">
                    <div className="col-span-full lg:col-span-3">
                        <Subtitle data-anim="slide-up delay-1">{partnersCopy.subtitle}</Subtitle>
                    </div>

                    <div className="col-span-full lg:col-span-9">
                        <h2
                            data-anim="slide-up delay-1"
                            className="max-w-[16ch] text-40 md:text-60 lg:text-80 max-lg:mt-6"
                        >
                            {partnersCopy.title}
                        </h2>

                        <p data-anim="slide-up delay-2" className="max-w-[44ch] mt-6">
                            {partnersCopy.text}
                        </p>

                        <ul className="mt-10 lg:mt-15">
                            {partners.map((partner, index) => (
                                <li
                                    key={partner.name}
                                    data-anim={`slide-up delay-${Math.min(index + 2, 6)}`}
                                    className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b first:border-t border-line-1 py-6 md:py-8"
                                >
                                    <div>
                                        {partner.url ? (
                                            <a
                                                href={partner.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block hover:underline"
                                            >
                                                <PartnerMark partner={partner} />
                                            </a>
                                        ) : (
                                            <PartnerMark partner={partner} />
                                        )}

                                        {partner.note ? (
                                            <p className="text-14 text-body-1 mt-2">{partner.note}</p>
                                        ) : null}
                                    </div>

                                    <p className="text-12 md:text-14 leading-100 uppercase tracking-2 font-medium text-content-1">
                                        {partner.role}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
