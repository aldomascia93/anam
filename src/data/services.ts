/**
 * Formazione di ANAM. Tutte le descrizioni sono provvisorie (da confermare):
 * destinatari, durate, docenti e modalità vanno inseriti con i dati reali.
 * `servicesBig` alimenta l'elenco in home, `servicesPage` le sezioni numerate di `/formazione`.
 */

import type { AccordionItemData } from './accordion';

export type ServiceBig = {
    img: string;
    alt: string;
    title: string;
    text: string;
    tags: string[];
};

export const servicesBig: ServiceBig[] = [
    {
        img: 'misc/4.webp',
        alt: 'Laboratorio di danza contemporanea (immagine segnaposto)',
        title: 'Lab',
        text: 'Laboratori di danza contemporanea: uno spazio di pratica e ricerca sul movimento.',
        tags: ['Laboratorio', 'Dettagli da confermare'],
    },
    {
        img: 'misc/5.webp',
        alt: 'Mov.xTutti: movimento per tutti (immagine segnaposto)',
        title: 'Mov.xTutti',
        text: 'Un progetto di movimento pensato per essere aperto a tutti.',
        tags: ['Aperto a tutti', 'Dettagli da confermare'],
    },
    {
        img: 'misc/7.webp',
        alt: 'ANAM II, formazione giovane (immagine segnaposto)',
        title: 'ANAM II',
        text: 'Il percorso di formazione giovane della compagnia.',
        tags: ['Giovani danzatori', 'Dettagli da confermare'],
    },
    {
        img: 'misc/3.webp',
        alt: 'Incontro di storia della danza (immagine segnaposto)',
        title: 'Storia della danza',
        text: 'Lezioni e incontri per leggere la danza attraverso la sua storia.',
        tags: ['Incontri', 'Dettagli da confermare'],
    },
    {
        img: 'misc/2.webp',
        alt: 'Workshop e residenze (immagine segnaposto)',
        title: 'Workshop e residenze',
        text: 'Appuntamenti intensivi e periodi di lavoro condiviso con artisti ospiti.',
        tags: ['Workshop', 'Dettagli da confermare'],
    },
];

export type ServicePage = {
    img: string;
    alt: string;
    title: string;
    text: string;
    /** Scheda rapida: destinatari, docenti, durata. */
    list: string[];
    accordion: AccordionItemData[];
};

const pending = (what: string) => `${what}: da confermare`;

/** Sezioni numerate di `/formazione`, una per percorso. */
export const servicesPage: ServicePage[] = [
    {
        img: 'misc/1.webp',
        alt: 'Laboratorio di danza contemporanea in sala (immagine segnaposto)',
        title: 'Lab di danza contemporanea',
        text: 'Laboratori condotti dalla compagnia per praticare la danza contemporanea e ricercare un proprio modo di muoversi.',
        list: [pending('Destinatari'), pending('Docenti'), pending('Calendario e durata')],
        accordion: [
            { title: 'Di cosa si tratta', text: 'Incontri di pratica del movimento, tecnica e composizione. Programma in fase di definizione.' },
            { title: 'A chi è rivolto', text: 'Destinatari e livelli sono da confermare.' },
            { title: 'Come partecipare', text: 'Le modalità di iscrizione verranno comunicate con il calendario. Nel frattempo scrivici.' },
        ],
    },
    {
        img: 'misc/2.webp',
        alt: 'Mov.xTutti in sala (immagine segnaposto)',
        title: 'Mov.xTutti',
        text: 'Movimento per tutti: un progetto che porta la pratica del movimento anche a chi non ha esperienza di danza.',
        list: [pending('Destinatari'), pending('Conduzione'), pending('Calendario e durata')],
        accordion: [
            { title: 'Di cosa si tratta', text: 'Un progetto di movimento aperto, pensato per includere. Descrizione ufficiale da inserire.' },
            { title: 'A chi è rivolto', text: 'Pensato per essere aperto a tutti; dettagli da confermare.' },
            { title: 'Come partecipare', text: 'Date e modalità da confermare: seguici su Instagram per gli aggiornamenti.' },
        ],
    },
    {
        img: 'misc/3.webp',
        alt: 'ANAM II, giovani danzatori (immagine segnaposto)',
        title: 'ANAM II',
        text: 'Il percorso di formazione giovane della compagnia: un ponte tra la pratica in sala e i progetti di ANAM.',
        list: [pending('Età e accesso'), pending('Docenti'), pending('Calendario e durata')],
        accordion: [
            { title: 'Di cosa si tratta', text: 'Un percorso strutturato per giovani danzatori e danzatrici. Programma da definire.' },
            { title: 'A chi è rivolto', text: 'Età, livello ed eventuali selezioni sono da confermare.' },
            { title: 'Come partecipare', text: 'Contattaci per informazioni sull’ammissione.' },
        ],
    },
    {
        img: 'misc/4.webp',
        alt: 'Incontro di storia della danza (immagine segnaposto)',
        title: 'Storia della danza',
        text: 'Lezioni e incontri dedicati alla storia della danza, per dare profondità alla pratica e allo sguardo di chi guarda.',
        list: [pending('Destinatari'), pending('Relatori'), pending('Calendario')],
        accordion: [
            { title: 'Di cosa si tratta', text: 'Cicli di incontri sulla danza e i suoi percorsi storici. Temi e date da definire.' },
            { title: 'A chi è rivolto', text: 'A danzatori, studenti e appassionati. Dettagli da confermare.' },
            { title: 'Come partecipare', text: 'Gli incontri vengono annunciati sul profilo Instagram.' },
        ],
    },
    {
        img: 'misc/5.webp',
        alt: 'Workshop con artisti ospiti (immagine segnaposto)',
        title: 'Workshop e residenze',
        text: 'Appuntamenti intensivi e periodi di lavoro condiviso con artisti ospiti, per ampliare lo sguardo e le esperienze.',
        list: [pending('Destinatari'), pending('Artisti ospiti'), pending('Date e sedi')],
        accordion: [
            { title: 'Di cosa si tratta', text: 'Workshop e residenze artistiche. Programma e ospiti da annunciare.' },
            { title: 'A chi è rivolto', text: 'Destinatari e requisiti sono da confermare.' },
            { title: 'Come partecipare', text: 'Segui gli annunci su Instagram o scrivici per essere avvisato.' },
        ],
    },
];
