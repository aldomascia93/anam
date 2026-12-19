import type { OpenGraph } from 'next/dist/lib/metadata/types/opengraph-types';

import { general } from '@/data/general';

import { siteUrl } from './site';

/** Immagine di anteprima di default (1200×630, `public/og.jpg`), URL assoluto con basePath. */
export const ogImage = {
    url: siteUrl('/og.jpg'),
    width: 1200,
    height: 630,
    alt: `${general.fullName}: compagnia di danza contemporanea in Molise`,
} as const;

/**
 * Campi Open Graph comuni. Next sostituisce (non fonde) `openGraph` della pagina con quello del layout:
 * ogni pagina deve quindi spalmare questo oggetto nel proprio `openGraph`.
 */
export const ogDefaults: OpenGraph = {
    type: 'website',
    locale: 'it_IT',
    siteName: general.fullName,
    images: [{ ...ogImage }],
};

/**
 * `Event` schema.org per una produzione o un evento della compagnia.
 * Restituisce `null` se manca la data ISO certa (`startDate`): senza data non si emette l'evento.
 * `offers` è omesso di proposito: i link biglietti sono ancora segnaposto.
 */
export function eventJsonLd(input: {
    name: string;
    description: string;
    startDate?: string;
    location?: string;
    url: string;
}): Record<string, unknown> | null {
    if (!input.startDate) return null;

    const company = { '@type': 'DanceGroup', name: general.fullName, url: siteUrl('/') };

    return {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: input.name,
        description: input.description,
        startDate: input.startDate,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        url: siteUrl(`${input.url}/`),
        image: ogImage.url,
        ...(input.location
            ? {
                  location: {
                      '@type': 'Place',
                      name: input.location,
                      address: {
                          '@type': 'PostalAddress',
                          addressRegion: 'Molise',
                          addressCountry: 'IT',
                      },
                  },
              }
            : {}),
        performer: company,
        organizer: company,
    };
}
