import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { Reveal } from '@/components/global/Reveal';
import { CursorProvider } from '@/components/providers/CursorProvider';
import { PreloaderProvider } from '@/components/providers/PreloaderProvider';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { TransitionProvider } from '@/components/providers/TransitionProvider';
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

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl('/')),
    title: {
        default: 'Plinth — Next.js Creative Agency & Portfolio Template',
        template: '%s — Plinth',
    },
    description:
        'Plinth is a creative agency and portfolio template for Next.js: App Router, SSG, Tailwind v4 and GSAP animation.',
    icons: {
        icon: withBasePath('/favicon.svg'),
    },
    openGraph: {
        type: 'website',
        siteName: 'Plinth',
        title: 'Plinth — Next.js Creative Agency & Portfolio Template',
        description:
            'A creative agency and portfolio template for Next.js with App Router, SSG, Tailwind v4 and GSAP animation.',
        url: '/',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Plinth — Next.js Creative Agency & Portfolio Template',
        description:
            'A creative agency and portfolio template for Next.js with App Router, SSG, Tailwind v4 and GSAP animation.',
    },
};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    colorScheme: 'light dark',
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#ffffff' },
        { media: '(prefers-color-scheme: dark)', color: '#030B14' },
    ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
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
