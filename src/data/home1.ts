import { routes } from '@/lib/routes';

import { general } from './general';

/** Testi della home. Contenuti segnaposto: sostituirli con quelli reali. */
export const home1 = {
    hero: {
        bgVideo: 'videos/bg.mp4',
        video: 'videos/1.mp4',
        location: 'Città · dal 2012',
        years: 'Dal 2012',
        text: 'Accademia di danza moderna per bambini, ragazzi e adulti. Hip hop, contemporaneo, modern jazz e tanto altro: si impara con rigore, ci si diverte in sala e si sale insieme sul palco.',
        cta: 'Prenota una lezione di prova',
        ctaHref: routes.contact,
        playLabel: 'Guarda il video dell’accademia',
        avatar: {
            src: 'team/avatars/1.webp',
            alt: 'Ritratto di un’insegnante dell’accademia',
        },
        title: {
            sr: `${general.name} — Accademia di danza moderna`,
            first: general.name,
            second: 'Danza',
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
        years: 'Dal 2012',
        title: `${general.nameFancy} è un’accademia di danza moderna dove si impara a ballare, a stare in scena e a stare bene insieme.`,
        text: 'Offriamo corsi per ogni età e livello, con insegnanti qualificati e sale attrezzate. Dalla prima lezione di prova al saggio di fine anno, ti accompagniamo passo dopo passo.',
        button: {
            label: 'Scopri chi siamo',
            href: routes.aboutUs,
        },
    },
    image: {
        src: 'misc/5.webp',
        alt: 'Allievi in sala durante una lezione di danza (immagine segnaposto)',
    },
    video: {
        img: 'misc/6.webp',
        alt: 'Anteprima del video dell’accademia (immagine segnaposto)',
        title: ['Uno sguardo alla sala', 'prima di entrare'],
    },
    values: {
        subtitle: 'La nostra filosofia',
        title: 'Due parole dai nostri insegnanti',
    },
    insights: {
        subtitle: 'Ultime notizie',
        title: 'News',
        button: {
            label: 'Tutte le news',
            href: routes.news,
        },
    },
    simpleScroll: {
        video: 'videos/4.mp4',
        title: ['Vieni a ballare', 'con noi.'],
        button: {
            label: 'Prenota una prova',
            href: routes.contact,
        },
    },
} as const;
