import type { ReactNode } from 'react';

import { siteCopy } from '@/data/site';

import { Footer, type FooterProps } from '../global/Footer';
import { Header, type HeaderProps } from '../global/Header';
import { CTA2, type CTA2Props } from '../sections/cta/CTA2';

export type PageLayoutProps = {
    children: ReactNode;
    /** Page background/root classes; becomes the `<main>` class. */
    mainClassName?: string;
    /** Rendered between the logo and the header actions (home-1, home-2, contact). */
    headerContent?: ReactNode;
    headerProps?: Omit<HeaderProps, 'children'>;
    /** Renders the shared CTA2 section before the footer (former `LayoutInner` pages). */
    showCta?: boolean;
    ctaProps?: CTA2Props;
    /** Defaults to `<Footer />`; pass a custom footer, or `null` to omit it (404). */
    footer?: ReactNode;
    footerProps?: Omit<FooterProps, 'children'>;
};

/**
 * Server chrome for every page: Header + `<main>` (+ optional CTA2) + Footer.
 *
 * Mirrors `layouts/pages/Layout.astro` and `LayoutInner.astro`: the header, menu,
 * footer and CTA live in this component so pages only render their sections.
 */
export function PageLayout({
    children,
    mainClassName = 'bg-section-1',
    headerContent,
    headerProps,
    showCta = false,
    ctaProps,
    footer,
    footerProps,
}: PageLayoutProps) {
    return (
        <>
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-14 focus:font-medium focus:text-black focus:shadow-lg"
            >
                {siteCopy.a11y.skipToContent}
            </a>

            <Header {...headerProps}>{headerContent}</Header>

            <main id="main-content" className={mainClassName}>
                {children}

                {showCta ? <CTA2 className="pt-section-md pb-section-md" isVideoBg {...ctaProps} /> : null}
            </main>

            {footer === undefined ? <Footer {...footerProps} /> : footer}
        </>
    );
}
