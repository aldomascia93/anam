/** Testi della pagina "Chi siamo". Contenuti segnaposto: sostituirli con quelli reali. */

import { routes } from '@/lib/routes';

export type AboutStat = {
    title: string;
    text: string;
};

export type AboutMilestone = {
    year: string;
    title: string;
    text: string;
    detail: string;
};

export const about = {
    hero: {
        title: 'Una scuola dove la danza è casa.',
        text: 'Siamo un’accademia di danza moderna: un luogo serio e accogliente dove si cresce ballando, a ogni età e a ogni livello.',
        images: {
            first: {
                src: 'misc/6.webp',
                alt: 'Allievi che provano una coreografia in sala (immagine segnaposto)',
            },
            second: {
                src: 'misc/3.webp',
                alt: 'Saggio di fine anno sul palco (immagine segnaposto)',
            },
        },
    },
    stats: [
        {
            title: '12',
            text: 'Anni di attività, dalla prima piccola sala all’accademia di oggi',
        },
        {
            title: '350+',
            text: 'Allievi tra bambini, ragazzi e adulti, divisi per età e livello',
        },
        {
            title: '18',
            text: 'Corsi a settimana: hip hop, contemporaneo, modern jazz, breaking e altro',
        },
        {
            title: '30+',
            text: 'Spettacoli e saggi portati in scena in teatri e rassegne del territorio',
        },
    ] satisfies AboutStat[],
    studio: {
        title: 'Tutto è nato da una sala, uno specchio e tanta voglia di ballare insieme. Oggi siamo una scuola dove ognuno trova il proprio ritmo.',
        text: 'Crediamo in una didattica rigorosa ma leggera: tecnica, musicalità e creatività crescono insieme. Le classi sono piccole, gli insegnanti sono professionisti e il palco, a fine anno, è per tutti.',
    },
    team: {
        subtitle: 'Le persone dietro i corsi',
        title: 'I nostri insegnanti',
        text: 'Professionisti della scena che amano insegnare.',
        button: {
            label: 'Scopri tutti gli insegnanti',
            href: routes.team,
        },
    },
    milestones: {
        subtitle: 'La nostra storia',
        title: 'Tappe.',
        years: '2012 – 2026',
        count: '(6)',
        items: [
            {
                year: '2012',
                title: 'L’apertura',
                text: 'Nasce l’accademia con due sale e i primi corsi di hip hop e modern jazz',
                detail: 'Prima sede',
            },
            {
                year: '2015',
                title: 'Il primo saggio in teatro',
                text: 'Oltre 120 allievi sul palco per il saggio di fine anno',
                detail: 'Teatro cittadino',
            },
            {
                year: '2018',
                title: 'Nasce la propedeutica',
                text: 'Un percorso dedicato ai bambini dai 4 ai 6 anni',
                detail: 'Nuovo corso',
            },
            {
                year: '2020',
                title: 'Lezioni online',
                text: 'Durante la pandemia le lezioni continuano in streaming, senza fermare nessuno',
                detail: 'Streaming',
            },
            {
                year: '2023',
                title: 'La nuova sede',
                text: 'Tre sale con pavimento danza, spogliatoi e area d’attesa per i genitori',
                detail: 'Sede attuale',
            },
            {
                year: '2026',
                title: 'Compagnia giovanile',
                text: 'Nasce il gruppo performativo per gli allievi dei livelli avanzati',
                detail: 'Nuovo progetto',
            },
        ] satisfies AboutMilestone[],
    },
} as const;
