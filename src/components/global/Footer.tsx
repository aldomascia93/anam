import Link from 'next/link';

import { Button } from '@/components/ui';
import { general } from '@/data/general';
import { navigation } from '@/data/navigation';
import { siteCopy, socialLinks } from '@/data/site';
import { cn } from '@/lib/cn';
import { routes } from '@/lib/routes';
import type { DataAttributes } from '@/lib/types';

import { FooterTitleReveal } from './FooterTitleReveal';

export type FooterProps = DataAttributes & {
    className?: string;
    bg?: string;
};

const copy = siteCopy.footer;
const telHref = `tel:${general.number.replace(/\s+/g, '')}`;

/** Column heading: small uppercase label. */
function ColumnTitle({ children }: { children: string }) {
    return (
        <h2 className="text-10 md:text-12 leading-100 tracking-2 uppercase font-medium text-content-1 mb-5">
            {children}
        </h2>
    );
}

/**
 * Footer informativo: invito alla lezione di prova, contatti, orari di
 * segreteria, pagine, social, dati legali e wordmark animato (figlio client).
 */
export function Footer({ className, bg = 'bg-section-1', ...props }: FooterProps) {
    return (
        <footer
            className={cn('overflow-clip relative z-0', bg, className)}
            data-module="footer-title-reveal"
            data-footer
            {...props}
        >
            <div className="container pt-15 lg:pt-25">
                {/* Invito alla lezione di prova */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 lg:pb-16 border-b border-line-1">
                    <div>
                        <p className="text-32 md:text-48 lg:text-64 leading-100 -tracking-3 font-medium text-title-1 max-w-[16ch]">
                            {copy.ctaTitle}
                        </p>
                        <p className="text-body-1 mt-4">{copy.ctaText}</p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Button href={routes.contact} className="-md -solid -button-type-1">
                            {copy.ctaButton}
                        </Button>
                        <Button
                            href={general.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="-md -outline -button-type-1"
                        >
                            {copy.whatsappButton}
                        </Button>
                    </div>
                </div>

                {/* Informazioni */}
                <div className="grid-main gap-x-5 gap-y-12 pt-12 lg:pt-16 text-14 md:text-16 leading-140">
                    <div className="col-span-full md:col-span-6 lg:col-span-4">
                        <p className="max-w-[340px] text-body-1">
                            {copy.intro.map((segment, index) =>
                                segment.medium ? (
                                    <span key={index} className="font-medium text-title-1">
                                        {segment.text}
                                    </span>
                                ) : (
                                    <span key={index}>{segment.text}</span>
                                ),
                            )}
                        </p>
                        <p className="font-medium mt-5">{copy.copyright}</p>
                    </div>

                    <div className="col-span-full sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <ColumnTitle>{copy.contactsTitle}</ColumnTitle>
                        <address className="not-italic flex flex-col items-start">
                            <a
                                href={general.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block py-1.5 hover:underline"
                            >
                                {general.address}
                            </a>
                            <a href={telHref} className="block py-1.5 hover:underline">
                                {general.number}
                            </a>
                            <a
                                href={general.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block py-1.5 hover:underline"
                            >
                                WhatsApp
                            </a>
                            <a href={`mailto:${general.email}`} className="block py-1.5 hover:underline">
                                {general.email}
                            </a>
                        </address>
                    </div>

                    <div className="col-span-full sm:col-span-6 md:col-span-4 lg:col-span-2">
                        <ColumnTitle>{copy.hoursTitle}</ColumnTitle>
                        <dl className="flex flex-col gap-3">
                            {general.secretariatHours.map((slot) => (
                                <div key={slot.days}>
                                    <dt className="text-body-1">{slot.days}</dt>
                                    <dd className="font-medium tabular-nums">{slot.hours}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="col-span-6 md:col-span-4 lg:col-span-2">
                        <ColumnTitle>{copy.pagesTitle}</ColumnTitle>
                        <nav aria-label={copy.pagesLabel}>
                            <ul className="flex flex-col">
                                {navigation
                                    .filter((item) => item.href)
                                    .map((item) => (
                                        <li key={item.title}>
                                            <Link
                                                href={item.href!}
                                                className="block w-fit py-1.5 hover:underline"
                                            >
                                                {item.title}
                                            </Link>
                                        </li>
                                    ))}
                            </ul>
                        </nav>
                    </div>

                    <div className="col-span-6 md:col-span-4 lg:col-span-1">
                        <ColumnTitle>{copy.socialTitle}</ColumnTitle>
                        <nav aria-label={siteCopy.a11y.socialLinks}>
                            <ul className="flex flex-col">
                                {socialLinks.map((link) => (
                                    <li key={link.href}>
                                        <a
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block w-fit py-1.5 hover:underline"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>

                {/* Dati legali */}
                <div className="flex justify-between flex-wrap gap-x-4 gap-y-2 text-10 md:text-12 leading-140 uppercase font-medium text-content-1 mt-15 lg:mt-20 pt-6 border-t border-line-1">
                    <div>
                        {general.legal.denomination} · {general.legal.taxCode} · {general.legal.vatNumber}
                    </div>
                    <div>{copy.rights}</div>
                </div>

                {/* Wordmark: intero, proporzionato alla larghezza */}
                <div className="mt-10 md:mt-16" aria-hidden="true">
                    <div
                        className="text-[24vw] lg:text-[280px] xl:text-[340px] leading-80 -tracking-4 font-medium whitespace-nowrap text-black dark:text-white mb-[-0.08em] ml-[-0.05em]"
                        data-title
                    >
                        {copy.wordmark}
                    </div>
                </div>
            </div>

            <FooterTitleReveal />
        </footer>
    );
}
