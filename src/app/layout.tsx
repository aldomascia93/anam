import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { Reveal } from '@/components/global/Reveal';
import { CursorProvider } from '@/components/providers/CursorProvider';
import { PreloaderProvider } from '@/components/providers/PreloaderProvider';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { TransitionProvider } from '@/components/providers/TransitionProvider';
import { general } from '@/data/general';
import { withBasePath } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

import './globals.css';

/**
 * General Sans is loaded from the Fontshare CDN, exactly as in the Astro
 * reference. The Fontshare licence allows the hosted build only, so the static
 * font files must never be shipped with the template.
 */
const fontshareCss =
    'https://api.fontshare.com/v2/css?f%5B%5D=general-sans@1&display=swap';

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
        type: 'website',
        locale: 'it_IT',
        siteName: general.fullName,
        title: general.fullName,
        description: siteDescription,
        url: '/',
    },
    twitter: {
        card: 'summary_large_image',
        title: general.fullName,
        description: siteDescription,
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
        <html lang="it" className="dark">
            <head>
                <link rel="preconnect" href="https://api.fontshare.com" />
                <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
                <link rel="stylesheet" href={fontshareCss} />
            </head>
            <body className="bg-dark-2">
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
