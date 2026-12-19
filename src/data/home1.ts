import { routes } from '@/lib/routes';

import { general } from './general';

/** Testi della home. Testi derivati dal profilo Instagram: da confermare con l'utente. */
export const home1 = {
    hero: {
        /** Video di sfondo dell'hero (esempio: Mixkit, licenza gratuita: da sostituire). */
        bgVideo: 'videos/hero.mp4',
        bgPoster: 'videos/hero-poster.jpg',
        location: 'Molise · Italia',
        text: 'Compagnia di danza contemporanea based in Molise: produzioni, eventi, comunità e formazione.',
        cta: 'Scopri gli spettacoli',
        ctaHref: routes.shows,
        secondaryCta: 'La formazione',
        secondaryHref: routes.services,
        title: {
            sr: `${general.fullName}: compagnia di danza contemporanea in Molise`,
            first: general.name,
            second: 'Dance Company',
            mark: '',
        },
    },
    shows: {
        subtitle: 'In scena',
        title: 'Spettacoli',
        button: {
            label: 'Tutti gli spettacoli',
            href: routes.shows,
        },
    },
    about: {
        years: 'Create · Education · Dance Community',
        title: `${general.fullName} crea, forma e costruisce comunità attraverso la danza contemporanea.`,
        text: 'Produzioni e performance, laboratori, incontri e percorsi di formazione: la danza come linguaggio artistico e come spazio condiviso, in Molise. Direzione artistica di Alisia Ialicicco.',
        button: {
            label: 'Scopri chi siamo',
            href: routes.aboutUs,
        },
    },
    image: {
        src: 'misc/5.webp',
        alt: 'Danzatori della compagnia in sala (immagine segnaposto)',
    },
    values: {
        subtitle: 'La nostra visione',
        title: 'Create · Education · Dance Community',
    },
    insights: {
        subtitle: 'Appuntamenti',
        title: 'Eventi',
        button: {
            label: 'Tutti gli eventi',
            href: routes.news,
        },
    },
} as const;
