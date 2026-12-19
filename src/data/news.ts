/** Eventi (ex news): unica sorgente per elenco, pagine di dettaglio, navigazione e sitemap. Dati da confermare dove indicato. */

import { newsPath } from '@/lib/routes';

export type NewsSection = {
    heading?: string;
    paragraphs: string[];
};

type NewsSource = {
    /** Parte finale dell'URL: `/eventi/<slug>`. Solo minuscole, numeri e trattini. */
    slug: string;
    title: string;
    /** Sommario per elenco, apertura pagina e metadata (SEO). */
    text: string;
    date: string;
    time?: string;
    /** Data/ora di inizio ISO 8601 con fuso (solo se certa): usata per i dati strutturati `Event`. */
    startDate?: string;
    location?: string;
    img: string;
    alt: string;
    tags: string[];
    /** Link opzionale (biglietti o spettacolo collegato). */
    link?: { label: string; href: string };
    /** Corpo: sezioni con titolo opzionale e paragrafi. */
    body: NewsSection[];
};

export type NewsPost = NewsSource & { url: `/eventi/${string}` };

const sources: NewsSource[] = [
    {
        slug: 'a-lezione-di-storia-della-danza',
        title: 'A lezione di Storia della Danza',
        text: 'Un incontro dedicato alla storia della danza al Circolo Sannitico, nell’ambito di Welcome Home – Photo & Art Days.',
        date: '29 dicembre 2026', // da confermare: anno
        time: 'ore 19:00',
        location: 'Circolo Sannitico',
        img: 'blogPosts/1.webp',
        alt: 'Danzatrice in una posa di danza',
        tags: ['Incontro', 'Welcome Home'],
        body: [
            {
                paragraphs: [
                    'Un appuntamento serale per avvicinarsi alla storia della danza, ospitato al Circolo Sannitico.',
                    'L’incontro fa parte di Welcome Home – Photo & Art Days.',
                ],
            },
        ],
    },
    {
        slug: '1799-la-rivoluzione-napoletana',
        title: '1799 – La rivoluzione napoletana',
        text: 'Spettacolo di teatro-danza scritto e diretto da Giandomenico Sale, con Alisia Ialicicco, al festival Adriatika Winter 2026.',
        date: 'Giovedì 17 dicembre 2026',
        time: 'ore 18:30',
        startDate: '2026-12-17T18:30:00+01:00',
        location: 'Frentania Teatri, Termoli',
        img: 'blogPosts/2.webp',
        alt: 'Interprete in scena durante uno spettacolo di teatro-danza',
        tags: ['Teatro-danza', 'Adriatika Winter 2026'],
        body: [
            {
                paragraphs: [
                    '1799 – La rivoluzione napoletana va in scena a Termoli, a Frentania Teatri, all’interno del festival Adriatika Winter 2026.',
                    'Scritto e diretto da Giandomenico Sale, con Alisia Ialicicco. Spettacolo di teatro-danza.',
                ],
            },
        ],
    },
    {
        slug: 'origini-al-samnium-innovation-hub',
        title: 'Origini al Samnium Innovation Hub',
        text: 'Il 26 febbraio 2026 la compagnia presenta Origini, una serata di performance di danza contemporanea al Samnium Innovation Hub.',
        date: '26 febbraio 2026',
        time: 'ore 19:00',
        location: 'Samnium Innovation Hub',
        img: 'blogPosts/3.webp',
        alt: 'Danzatori durante una performance di danza contemporanea',
        tags: ['Spettacolo', 'Origini'],
        link: { label: 'Scopri lo spettacolo', href: '/spettacoli/origini' },
        body: [
            {
                paragraphs: [
                    'ANAM Dance Company presenta Origini, performances di danza contemporanea, al Samnium Innovation Hub.',
                    'I biglietti sono disponibili sulla pagina dello spettacolo.',
                ],
            },
        ],
    },
    {
        slug: 'sponsor-ufficiali',
        title: 'Sponsor ufficiali',
        text: 'dimensione e Samnium Innovation Hub sono gli sponsor ufficiali di ANAM Dance Company.',
        date: '2026', // da confermare: data dell’annuncio
        img: 'blogPosts/4.webp',
        alt: 'Danzatori della compagnia in scena',
        tags: ['Sponsor', 'Compagnia'],
        body: [
            {
                heading: 'Quando impresa e creatività si incontrano',
                paragraphs: [
                    'dimensione e Samnium Innovation Hub sono gli sponsor ufficiali di ANAM Dance Company.',
                    'Il loro sostegno accompagna le produzioni e gli eventi della compagnia.',
                ],
            },
        ],
    },
];

export const news: NewsPost[] = sources.map((post) => ({ ...post, url: newsPath(post.slug) }));

export const newsPage = {
    title: 'Eventi',
    subtitle: 'Appuntamenti, serate e collaborazioni di ANAM Dance Company',
};

export const newsLabels = {
    prev: 'Precedente',
    next: 'Successivo',
    date: 'Data',
    time: 'Orario',
    location: 'Luogo',
    allNews: 'Tutti gli eventi',
};

export function getNews(slug: string): NewsPost | undefined {
    return news.find((post) => post.slug === slug);
}

/** Evento precedente e successivo (circolare). */
export function getNewsNeighbours(slug: string): { prev: NewsPost; next: NewsPost } {
    const index = news.findIndex((post) => post.slug === slug);

    return {
        prev: news[(index - 1 + news.length) % news.length],
        next: news[(index + 1) % news.length],
    };
}

export type NewsCardData = NewsPost & { timeToRead?: string; gridClass?: string; imgClass?: string };

/** Layout delle card nella home (3 eventi). */
export const blogPosts2: NewsCardData[] = news.slice(0, 3).map((post, index) => ({
    ...post,
    /** Compat con la home: BlogCard mostra data + secondo campo (qui il luogo). */
    timeToRead: post.location,
    ...[
        { gridClass: 'col-span-6 lg:col-span-3', imgClass: 'aspect-2/3 lg:aspect-square' },
        { gridClass: 'col-span-6 lg:col-span-3', imgClass: 'aspect-2/3 lg:aspect-3/5' },
        { gridClass: 'col-span-6 lg:col-span-6', imgClass: 'aspect-2/3 lg:aspect-5/3' },
    ][index],
}));

/** Classi immagine per la griglia dell'elenco eventi. */
export const newsImgClasses = ['aspect-3/4 lg:aspect-3/5', 'aspect-3/4 lg:aspect-1/1', 'aspect-3/4', 'aspect-3/4 lg:aspect-3/5'];
