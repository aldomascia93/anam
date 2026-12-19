/** Testi della pagina "Chi siamo". Testi derivati dal profilo Instagram: da confermare. */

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
        title: 'Una compagnia, una comunità.',
        text: 'ANAM Dance Company è una compagnia di danza contemporanea based in Molise. Creiamo, formiamo e costruiamo comunità attraverso la danza.',
        images: {
            first: {
                src: 'misc/6.webp',
                alt: 'Danzatori della compagnia in sala (immagine segnaposto)',
            },
            second: {
                src: 'misc/3.webp',
                alt: 'Performance della compagnia (immagine segnaposto)',
            },
        },
    },
    stats: [
        {
            title: 'Create',
            text: 'Produzioni, spettacoli e performance: la ricerca coreografica è il cuore della compagnia.',
        },
        {
            title: 'Education',
            text: 'Laboratori, percorsi per giovani, workshop e incontri di storia della danza.',
        },
        {
            title: 'Dance Community',
            text: 'Eventi e progetti aperti, per far incontrare artisti, pubblico e territorio.',
        },
        {
            title: 'Molise',
            text: 'Il territorio in cui lavoriamo, tra sale, teatri e luoghi della cultura.',
        },
    ] satisfies AboutStat[],
    studio: {
        title: 'La danza come linguaggio artistico e come spazio condiviso.',
        text: 'ANAM opera su due piani che si alimentano a vicenda: la produzione artistica, con spettacoli, performance ed eventi, e la formazione, con laboratori, percorsi per giovani e incontri. La direzione artistica è di Alisia Ialicicco.',
    },
    team: {
        subtitle: 'Le persone della compagnia',
        title: 'La compagnia',
        text: 'Direzione artistica e danzatori.',
        button: {
            label: 'Scopri la compagnia',
            href: routes.team,
        },
    },
    // da confermare: descrizioni, anni e ruoli di ogni progetto (nomi dagli highlight Instagram).
    milestones: {
        subtitle: 'I nostri progetti',
        title: 'Progetti.',
        years: 'Dagli highlight di ANAM',
        count: '(6)',
        items: [
            { year: '01', title: 'ORIGINI', text: 'Progetto della compagnia', detail: 'Descrizione da confermare' },
            { year: '02', title: 'MOV.XTUTTI', text: 'Movimento per tutti', detail: 'Descrizione da confermare' },
            { year: '03', title: 'NENIA', text: 'Progetto della compagnia', detail: 'Descrizione da confermare' },
            { year: '04', title: 'PERFORMANCE', text: 'Performance e interventi dal vivo', detail: 'Descrizione da confermare' },
            { year: '05', title: 'LAB', text: 'Laboratori di danza contemporanea', detail: 'Descrizione da confermare' },
            { year: '06', title: 'PERLAPELLE', text: 'Progetto della compagnia', detail: 'Descrizione da confermare' },
        ] satisfies AboutMilestone[],
    },
} as const;
