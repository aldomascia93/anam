/** News: unica sorgente per elenco, pagine articolo, navigazione e sitemap. Contenuti segnaposto. */

import { newsPath } from '@/lib/routes';

export type NewsSection = {
    heading?: string;
    paragraphs: string[];
};

type NewsSource = {
    /** Parte finale dell'URL: `/news/<slug>`. Solo minuscole, numeri e trattini. */
    slug: string;
    title: string;
    /** Sommario per elenco, apertura articolo e metadata (SEO). */
    text: string;
    date: string;
    timeToRead: string;
    author: string;
    img: string;
    alt: string;
    tags: string[];
    /** Corpo dell'articolo: sezioni con titolo opzionale e paragrafi. */
    body: NewsSection[];
};

export type NewsPost = NewsSource & { url: `/news/${string}` };

const sources: NewsSource[] = [
    {
        slug: 'iscrizioni-aperte',
        title: 'Iscrizioni aperte al nuovo anno accademico',
        text: 'Si aprono le iscrizioni ai corsi di danza moderna per bambini, ragazzi e adulti. Ecco come funzionano e cosa serve.',
        date: '1 settembre 2026',
        timeToRead: '3 min di lettura',
        author: 'Redazione Anam',
        img: 'blogPosts/1.webp',
        alt: 'Allievi in sala durante una lezione di danza moderna',
        tags: ['Iscrizioni', 'Corsi'],
        body: [
            {
                paragraphs: [
                    'Da oggi è possibile iscriversi ai corsi del nuovo anno accademico. Le proposte vanno dai corsi propedeutici per i più piccoli ai livelli intermedio e avanzato, fino ai corsi per adulti.',
                    'La prima lezione di prova è gratuita: basta un abbigliamento comodo e la voglia di muoversi.',
                ],
            },
            {
                heading: 'Come iscriversi',
                paragraphs: [
                    'Puoi iscriverti in segreteria negli orari di apertura o contattarci per fissare un appuntamento. Alla consegna del modulo ti spiegheremo quote, orari e modalità di pagamento.',
                    'I posti per ogni corso sono limitati, per garantire a tutti la giusta attenzione in sala.',
                ],
            },
        ],
    },
    {
        slug: 'stage-con-coreografo-ospite',
        title: 'Stage con un coreografo ospite',
        text: 'Un weekend di lavoro intensivo in sala con un coreografo ospite, aperto agli allievi dei corsi intermedio e avanzato.',
        date: '10 ottobre 2026',
        timeToRead: '4 min di lettura',
        author: 'Redazione Anam',
        img: 'blogPosts/2.webp',
        alt: 'Danzatori impegnati in uno stage di danza contemporanea',
        tags: ['Stage', 'Contemporaneo'],
        body: [
            {
                paragraphs: [
                    'A novembre l’accademia ospita uno stage di due giorni dedicato alla danza contemporanea, con un coreografo ospite e un programma di lezioni tecniche e sessioni di repertorio.',
                    'Lo stage è rivolto agli allievi dei corsi intermedio e avanzato e a danzatori esterni, fino a esaurimento posti.',
                ],
            },
            {
                heading: 'Programma',
                paragraphs: [
                    'Sabato: lezione tecnica al mattino e laboratorio coreografico al pomeriggio. Domenica: ripresa del materiale e restituzione finale aperta ai genitori.',
                    'Il programma dettagliato e le quote saranno comunicati in segreteria.',
                ],
            },
        ],
    },
    {
        slug: 'audizioni-compagnia-giovani',
        title: 'Audizioni per la compagnia giovani',
        text: 'Aperte le audizioni per entrare nella compagnia giovani dell’accademia: requisiti, date e come prepararsi.',
        date: '5 novembre 2026',
        timeToRead: '3 min di lettura',
        author: 'Redazione Anam',
        img: 'blogPosts/4.webp',
        alt: 'Giovane danzatrice durante un’audizione in sala',
        tags: ['Audizioni', 'Compagnia'],
        body: [
            {
                paragraphs: [
                    'La compagnia giovani è il gruppo dell’accademia pensato per chi vuole fare un passo in più: prove aggiuntive, repertorio originale e partecipazione a rassegne e concorsi.',
                    'Le audizioni sono aperte agli allievi dai 13 anni in su con almeno tre anni di studio.',
                ],
            },
            {
                heading: 'Come prepararsi',
                paragraphs: [
                    'L’audizione prevede una lezione guidata e una breve improvvisazione. Non serve portare una coreografia preparata.',
                    'Per iscriverti all’audizione contatta la segreteria entro la data indicata.',
                ],
            },
        ],
    },
    {
        slug: 'risultati-concorso-danza',
        title: 'Ottimi risultati al concorso di danza',
        text: 'I nostri gruppi tornano dal concorso con premi e riconoscimenti: il racconto di una giornata intensa.',
        date: '22 novembre 2026',
        timeToRead: '2 min di lettura',
        author: 'Redazione Anam',
        img: 'blogPosts/3.webp',
        alt: 'Gruppo di danzatori sul palco durante la premiazione di un concorso',
        tags: ['Concorsi', 'Risultati'],
        body: [
            {
                paragraphs: [
                    'Grande soddisfazione per i gruppi dell’accademia che hanno partecipato al concorso regionale di danza, tornando a casa con premi e menzioni speciali.',
                    'Un ringraziamento va agli allievi per l’impegno, agli insegnanti per la guida e alle famiglie per il sostegno.',
                ],
            },
            {
                heading: 'E ora?',
                paragraphs: [
                    'Il lavoro riparte subito in sala per i prossimi appuntamenti. Seguiteci per scoprire date e novità.',
                ],
            },
        ],
    },
];

export const news: NewsPost[] = sources.map((post) => ({ ...post, url: newsPath(post.slug) }));

export const newsPage = {
    title: 'News',
    subtitle: 'Novità dall’accademia',
};

export const newsLabels = {
    prev: 'Precedente',
    next: 'Successivo',
    by: 'A cura di',
    allNews: 'Tutte le news',
};

export function getNews(slug: string): NewsPost | undefined {
    return news.find((post) => post.slug === slug);
}

/** Articolo precedente e successivo (circolare). */
export function getNewsNeighbours(slug: string): { prev: NewsPost; next: NewsPost } {
    const index = news.findIndex((post) => post.slug === slug);

    return {
        prev: news[(index - 1 + news.length) % news.length],
        next: news[(index + 1) % news.length],
    };
}

export type NewsCardData = NewsPost & { gridClass?: string; imgClass?: string };

/** Layout delle card nella home (3 articoli). */
export const blogPosts2: NewsCardData[] = news.slice(0, 3).map((post, index) => ({
    ...post,
    ...[
        { gridClass: 'col-span-6 lg:col-span-3', imgClass: 'aspect-2/3 lg:aspect-square' },
        { gridClass: 'col-span-6 lg:col-span-3', imgClass: 'aspect-2/3 lg:aspect-3/5' },
        { gridClass: 'col-span-6 lg:col-span-6', imgClass: 'aspect-2/3 lg:aspect-5/3' },
    ][index],
}));

/** Classi immagine per la griglia dell'elenco news. */
export const newsImgClasses = ['aspect-3/4 lg:aspect-3/5', 'aspect-3/4 lg:aspect-1/1', 'aspect-3/4', 'aspect-3/4 lg:aspect-3/5'];
