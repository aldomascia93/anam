/** Spettacoli: unica sorgente per elenco, pagine di dettaglio, navigazione e sitemap. Contenuti segnaposto. */

import { showPath } from '@/lib/routes';

export type ShowCredit = { label: string; value: string };

type ShowSource = {
    /** Parte finale dell'URL: `/spettacoli/<slug>`. Solo minuscole, numeri e trattini. */
    slug: string;
    title: string;
    /** Frase breve sotto il titolo e nelle anteprime. */
    shortText: string;
    /** Descrizione per l'elenco e per i metadata (SEO). */
    text: string;
    /** Data in formato leggibile. */
    date: string;
    year: number;
    location: string;
    tags: string[];
    img: { wide: string; portrait: string };
    alt: string;
    overviewTitle: string;
    overviewText: string[];
    highlight: string;
    credits: ShowCredit[];
    gallery: {
        base: string;
        wide: string;
        grid1: string[];
        grid2: string[];
        video: string;
    };
};

export type Show = ShowSource & { url: `/spettacoli/${string}` };

const gallery = {
    base: 'projectsSingle/gallige-show/',
    wide: 'wide-1.webp',
    grid1: ['grid-1-1.webp', 'grid-1-2.webp'],
    grid2: ['grid-2-1.webp', 'grid-2-2.webp', 'grid-2-3.webp', 'grid-2-4.webp'],
    video: 'videos/8.mp4',
};

const sources: ShowSource[] = [
    {
        slug: 'saggio-di-fine-anno',
        title: 'Saggio di fine anno',
        shortText: 'Tutti i corsi sul palco, dai più piccoli agli adulti.',
        text: 'Il grande appuntamento di giugno: ogni corso presenta una coreografia del percorso dell’anno davanti a famiglie e amici.',
        date: '20 giugno 2026',
        year: 2026,
        location: 'Teatro comunale',
        tags: ['Moderno', 'Contemporaneo', 'Tutti i corsi'],
        img: { wide: 'projects/wide/1.webp', portrait: 'projects/portraits/1.webp' },
        alt: 'Allievi dell’accademia in scena durante il saggio di fine anno',
        overviewTitle: 'Un anno di lavoro in una serata.',
        overviewText: [
            'Il saggio di fine anno raccoglie il lavoro svolto in sala: ogni gruppo porta in scena una coreografia pensata sulle sue capacità e sul suo percorso.',
            'Dai corsi propedeutici ai gruppi avanzati, è l’occasione per condividere con le famiglie la crescita di ciascun allievo.',
        ],
        highlight:
            'Una serata in cui ogni allievo, a qualsiasi livello, vive l’emozione del palco e si sente parte di una comunità.',
        credits: [
            { label: 'Coreografie', value: 'Insegnanti dell’accademia' },
            { label: 'In scena', value: 'Allievi di tutti i corsi' },
            { label: 'Durata', value: '2 ore con intervallo' },
        ],
        gallery,
    },
    {
        slug: 'spettacolo-di-natale',
        title: 'Spettacolo di Natale',
        shortText: 'Una serata di danza per aprire le feste insieme.',
        text: 'Un racconto a più voci tra danza moderna e contemporanea, con i gruppi giovani e la compagnia dell’accademia.',
        date: '20 dicembre 2026',
        year: 2026,
        location: 'Auditorium cittadino',
        tags: ['Contemporaneo', 'Gruppi giovani', 'Compagnia'],
        img: { wide: 'projects/wide/2.webp', portrait: 'projects/portraits/2.webp' },
        alt: 'Danzatori in scena in una coreografia di gruppo sotto luci calde',
        overviewTitle: 'La danza racconta il Natale.',
        overviewText: [
            'Quadri coreografici originali, ispirati alle atmosfere delle feste, firmati dagli insegnanti e interpretati dagli allievi.',
            'Lo spettacolo è aperto a tutti e si conclude con un momento di auguri con l’intera scuola.',
        ],
        highlight:
            'Musica, luci e movimento per condividere con la città un momento di festa fatto di danza.',
        credits: [
            { label: 'Coreografie', value: 'Insegnanti dell’accademia' },
            { label: 'In scena', value: 'Gruppi giovani e compagnia' },
            { label: 'Ingresso', value: 'Libero fino a esaurimento posti' },
        ],
        gallery,
    },
    {
        slug: 'rassegna-giovani-coreografi',
        title: 'Rassegna giovani coreografi',
        shortText: 'Gli allievi più grandi presentano le proprie creazioni.',
        text: 'Una rassegna dedicata alla creatività: allievi avanzati e giovani danzatori mostrano brevi coreografie da loro ideate.',
        date: '14 marzo 2027',
        year: 2027,
        location: 'Sala teatro dell’accademia',
        tags: ['Coreografia', 'Giovani', 'Rassegna'],
        img: { wide: 'projects/wide/3.webp', portrait: 'projects/portraits/3.webp' },
        alt: 'Giovane danzatrice in una posa di danza moderna sul palco',
        overviewTitle: 'Dalla sala al palco, con la propria voce.',
        overviewText: [
            'Per un pomeriggio il palco è degli allievi: ognuno presenta un breve lavoro coreografico, seguito da un insegnante tutor.',
            'Al termine della rassegna è previsto un confronto aperto con il pubblico.',
        ],
        highlight:
            'Un’occasione per imparare a ideare, costruire e presentare una coreografia propria.',
        credits: [
            { label: 'Coreografie', value: 'Allievi dei corsi avanzati' },
            { label: 'Tutor', value: 'Insegnanti dell’accademia' },
            { label: 'Ingresso', value: 'Libero' },
        ],
        gallery,
    },
    {
        slug: 'open-day-performance',
        title: 'Open day e performance',
        shortText: 'Lezioni di prova e una breve esibizione aperta a tutti.',
        text: 'Una giornata per conoscere l’accademia: lezioni di prova, visita degli spazi e una performance finale degli allievi.',
        date: '12 settembre 2026',
        year: 2026,
        location: 'Sede dell’accademia',
        tags: ['Open day', 'Lezioni di prova', 'Famiglie'],
        img: { wide: 'projects/wide/4.webp', portrait: 'projects/portraits/4.webp' },
        alt: 'Gruppo di allievi che si esibisce in sala durante l’open day',
        overviewTitle: 'Vieni a provare, ti aspettiamo.',
        overviewText: [
            'Durante la giornata si alternano lezioni di prova per fascia d’età, incontri con gli insegnanti e visite alle sale.',
            'Alle 18 una breve performance degli allievi chiude l’open day.',
        ],
        highlight: 'Un primo passo semplice per scoprire il corso più adatto a te o ai tuoi figli.',
        credits: [
            { label: 'Coreografie', value: 'Insegnanti dell’accademia' },
            { label: 'In scena', value: 'Allievi e compagnia' },
            { label: 'Partecipazione', value: 'Gratuita, con prenotazione' },
        ],
        gallery,
    },
];

export const shows: Show[] = sources.map((show) => ({ ...show, url: showPath(show.slug) }));

export const showsPage = {
    title: 'Spettacoli',
    text: 'Saggi, rassegne e serate in scena con i nostri allievi',
};

export const showLabels = {
    date: 'Data',
    location: 'Luogo',
    year: 'Anno',
    overview: ['Lo', 'spettacolo'],
    highlight: 'In scena',
    credits: 'Crediti',
    nextShow: 'Prossimo spettacolo',
    viewShow: 'Vai allo spettacolo',
};

export function getShow(slug: string): Show | undefined {
    return shows.find((show) => show.slug === slug);
}

/** Spettacolo successivo nell'elenco (circolare). */
export function getNextShow(slug: string): Show {
    const index = shows.findIndex((show) => show.slug === slug);

    return shows[(index + 1) % shows.length];
}
