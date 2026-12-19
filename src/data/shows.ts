/** Spettacoli: unica sorgente per elenco, pagine di dettaglio, navigazione e sitemap. Produzioni di ANAM Dance Company (dati da confermare dove indicato). */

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
    /** Data in formato leggibile (assente per le produzioni di repertorio). */
    date?: string;
    time?: string;
    /** Data/ora di inizio ISO 8601 con fuso (solo se certa): usata per i dati strutturati `Event`. */
    startDate?: string;
    year?: number;
    location?: string;
    /** Link biglietti (opzionale). */
    ticketUrl?: string;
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

const TBC = 'Da confermare';

const sources: ShowSource[] = [
    {
        slug: 'movimento-notturno',
        title: 'Movimento notturno',
        shortText: 'Spettacolo di danza contemporanea nella natura.',
        text: 'Uno spettacolo di danza contemporanea all’aperto, tra gli alberi della Pinetina di Campitello Matese, nelle ore serali.',
        date: '3 agosto 2026', // da confermare: anno
        time: 'ore 20:00',
        year: 2026, // da confermare
        location: 'La Pinetina, Campitello Matese',
        tags: ['Danza contemporanea', 'Natura', 'ANAM Dance Company'],
        img: { wide: 'projects/wide/1.webp', portrait: 'projects/portraits/1.webp' },
        alt: 'Danzatori in scena in una coreografia di danza contemporanea',
        overviewTitle: 'La danza incontra il paesaggio.',
        overviewText: [
            'Movimento notturno porta la danza contemporanea fuori dal teatro, in un bosco, al calare della sera.',
            'Il pubblico è invitato a seguire il lavoro dei danzatori in dialogo con lo spazio naturale che li accoglie.', // da confermare
        ],
        highlight: 'Il corpo, la luce della sera e la natura come scena.',
        ticketUrl: 'https://www.eventbrite.it/', // da confermare: link reale (ticket acquistabile online)
        credits: [
            { label: 'Direzione artistica', value: 'Alisia Ialicicco' },
            { label: 'Interpreti', value: 'ANAM Dance Company' },
            { label: 'Partner', value: 'La Pinetina' },
            { label: 'Musiche', value: TBC },
        ],
        gallery,
    },
    {
        slug: 'maritaci',
        title: 'Maritaci',
        shortText: 'Performance di danza contemporanea di ANAM II.',
        text: 'Una performance di danza contemporanea di ANAM II, presentata al Circolo Sannitico nell’ambito di Welcome Home – Photo & Art Days.',
        date: '3 giugno 2026', // da confermare: anno
        year: 2026, // da confermare
        location: 'Circolo Sannitico, Piazza Pepe',
        tags: ['Danza contemporanea', 'ANAM II', 'Welcome Home'],
        img: { wide: 'projects/wide/2.webp', portrait: 'projects/portraits/2.webp' },
        alt: 'Danzatrici in scena in una performance di gruppo',
        overviewTitle: 'Una performance dentro Welcome Home.',
        overviewText: [
            'Maritaci è una performance di danza contemporanea di ANAM II, la formazione giovane della compagnia.', // da confermare: ruolo di ANAM II
            'Va in scena al Circolo Sannitico nell’ambito di Welcome Home – Photo & Art Days.',
        ],
        highlight: 'La danza in dialogo con la fotografia e le arti visive.',
        credits: [
            { label: 'Direzione artistica', value: 'Alisia Ialicicco' },
            { label: 'Interpreti', value: 'ANAM II' },
            { label: 'Rassegna', value: 'Welcome Home – Photo & Art Days' },
            { label: 'Musiche', value: TBC },
        ],
        gallery,
    },
    {
        slug: 'origini',
        title: 'Origini',
        shortText: 'Performances di danza contemporanea.',
        text: 'Una serata di performance di danza contemporanea di ANAM Dance Company al Samnium Innovation Hub.',
        date: '26 febbraio 2026',
        time: 'ore 19:00',
        startDate: '2026-02-26T19:00:00+01:00',
        year: 2026,
        location: 'Samnium Innovation Hub',
        tags: ['Danza contemporanea', 'Performance', 'ANAM Dance Company'],
        img: { wide: 'projects/wide/3.webp', portrait: 'projects/portraits/3.webp' },
        alt: 'Danzatore in una posa di danza contemporanea sul palco',
        overviewTitle: 'Performance per tornare alle radici.',
        overviewText: [
            'Origini è una serata di performance di danza contemporanea della compagnia, ospitata al Samnium Innovation Hub.',
            'La serata è realizzata con il sostegno di dimensione e Samnium Innovation Hub, sponsor ufficiali di ANAM Dance Company.',
        ],
        highlight: 'Quando impresa e creatività si incontrano.',
        ticketUrl: 'https://www.eventbrite.it/', // da confermare: link Eventbrite reale
        credits: [
            { label: 'Direzione artistica', value: 'Alisia Ialicicco' },
            { label: 'Interpreti', value: 'ANAM Dance Company' },
            { label: 'Con il sostegno di', value: 'dimensione, Samnium Innovation Hub' },
            { label: 'Musiche', value: TBC },
        ],
        gallery,
    },
    {
        slug: 'nenia',
        title: 'Nenia',
        shortText: 'Produzione del repertorio della compagnia.',
        text: 'Nenia è una produzione di ANAM Dance Company. Le informazioni sul lavoro saranno presto disponibili.', // da confermare
        tags: ['Repertorio', 'ANAM Dance Company'],
        img: { wide: 'projects/wide/4.webp', portrait: 'projects/portraits/4.webp' },
        alt: 'Danzatori in scena durante una produzione della compagnia',
        overviewTitle: 'Dal repertorio della compagnia.',
        overviewText: [
            'Nenia fa parte del repertorio di ANAM Dance Company.', // da confermare
            'Date, luoghi e approfondimenti saranno pubblicati appena disponibili.',
        ],
        highlight: 'Un lavoro del repertorio ANAM.', // da confermare
        credits: [
            { label: 'Direzione artistica', value: 'Alisia Ialicicco' },
            { label: 'Interpreti', value: 'ANAM Dance Company' },
            { label: 'Coreografia', value: TBC },
            { label: 'Musiche', value: TBC },
        ],
        gallery,
    },
    {
        slug: 'perlapelle',
        title: 'Perlapelle',
        shortText: 'Produzione del repertorio della compagnia.',
        text: 'Perlapelle è una produzione di ANAM Dance Company. Le informazioni sul lavoro saranno presto disponibili.', // da confermare
        tags: ['Repertorio', 'ANAM Dance Company'],
        img: { wide: 'projects/wide/1.webp', portrait: 'projects/portraits/1.webp' },
        alt: 'Danzatori in scena durante una produzione della compagnia',
        overviewTitle: 'Dal repertorio della compagnia.',
        overviewText: [
            'Perlapelle fa parte del repertorio di ANAM Dance Company.', // da confermare
            'Date, luoghi e approfondimenti saranno pubblicati appena disponibili.',
        ],
        highlight: 'Un lavoro del repertorio ANAM.', // da confermare
        credits: [
            { label: 'Direzione artistica', value: 'Alisia Ialicicco' },
            { label: 'Interpreti', value: 'ANAM Dance Company' },
            { label: 'Coreografia', value: TBC },
            { label: 'Musiche', value: TBC },
        ],
        gallery,
    },
];

export const shows: Show[] = sources.map((show) => ({ ...show, url: showPath(show.slug) }));

export const showsPage = {
    title: 'Spettacoli',
    text: 'Le produzioni e le serate di ANAM Dance Company',
};

export const showLabels = {
    date: 'Data',
    location: 'Luogo',
    year: 'Anno',
    overview: ['Lo', 'spettacolo'],
    highlight: 'In scena',
    credits: 'Crediti',
    time: 'Orario',
    tickets: 'Biglietti',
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
