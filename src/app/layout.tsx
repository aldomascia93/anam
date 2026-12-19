import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';

import { Reveal } from '@/components/global/Reveal';
import { CursorProvider } from '@/components/providers/CursorProvider';
import { PreloaderProvider } from '@/components/providers/PreloaderProvider';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { TransitionProvider } from '@/components/providers/TransitionProvider';
import { JsonLd } from '@/components/seo';
import { general } from '@/data/general';
import { withBasePath } from '@/lib/routes';
import { ogDefaults, ogImage } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

import './globals.css';

/** General Sans (Fontshare, ITF Free Font License) ospitato sul sito: variabile 200-700, gestito da next/font. */
const generalSans = localFont({
    src: './fonts/GeneralSans-Variable.woff2',
    weight: '200 700',
    style: 'normal',
    display: 'swap',
    variable: '--font-general-sans',
});

const siteDescription =
    'ANAM Dance Company: compagnia di danza contemporanea based in Molise. Create, Education, Dance Community: spettacoli, eventi, formazione.';

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl('/')),
    title: {
        default: general.fullName,
        template: `%s — ${general.fullName}`,
    },
    description: siteDescription,
    // PRIMA DEL LANCIO: togliere `robots` quando i contenuti sono veri, così Google indicizza il sito.
    robots: { index: false, follow: false },
    icons: {
        icon: withBasePath('/favicon.svg'),
    },
    openGraph: {
        ...ogDefaults,
        title: general.fullName,
        description: siteDescription,
        url: '/',
    },
    twitter: {
        card: 'summary_large_image',
        title: general.fullName,
        description: siteDescription,
        images: [ogImage.url],
    },
};

/** Dati strutturati della compagnia (solo dati noti). */
const companyJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'DanceGroup',
    '@id': `${siteUrl('/')}#organization`,
    name: general.fullName,
    alternateName: general.name,
    description: general.tagline,
    url: siteUrl('/'),
    logo: siteUrl('/assets/img/logo/anam.svg'),
    image: ogImage.url,
    sameAs: [general.instagram.url],
    areaServed: { '@type': 'AdministrativeArea', name: 'Molise' },
    location: {
        '@type': 'Place',
        address: { '@type': 'PostalAddress', addressRegion: 'Molise', addressCountry: 'IT' },
    },
    member: {
        '@type': 'Person',
        name: general.artisticDirector.name,
        jobTitle: 'Direzione artistica',
        sameAs: [general.artisticDirector.url],
    },
};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    colorScheme: 'dark light',
    // Tema scuro predefinito (dark-2): vale a prescindere dalle preferenze del sistema.
    themeColor: '#141210',
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="it" className={`dark ${generalSans.variable}`}>
            <body className="bg-dark-2">
                <JsonLd data={companyJsonLd} />
                <SmoothScrollProvider>
                    <ThemeProvider>
                        <PreloaderProvider>
                            <CursorProvider>
                                <TransitionProvider>
                                    {children}
                                    <Reveal />
                                </TransitionProvider>
                            </CursorProvider>
                        </PreloaderProvider>
                    </ThemeProvider>
                </SmoothScrollProvider>
            </body>
        </html>
    );
}
