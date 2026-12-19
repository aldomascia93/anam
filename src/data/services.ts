/**
 * Discipline dell'accademia. Testi, età, livelli e insegnanti sono segnaposto:
 * sostituirli con i dati reali. `servicesBig` alimenta l'elenco in home,
 * `servicesPage` le sezioni numerate di `/corsi`.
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
        alt: 'Lezione di hip hop in sala (immagine segnaposto)',
        title: 'Hip Hop',
        text: 'Groove, musicalità e libertà di stile: dalle basi della street dance alle coreografie più energiche.',
        tags: ['Dagli 8 anni', 'Tutti i livelli', 'Insegnante: Marco Valenti'],
    },
    {
        img: 'misc/5.webp',
        alt: 'Lezione di danza contemporanea (immagine segnaposto)',
        title: 'Contemporaneo',
        text: 'Peso, respiro e fluidità: una tecnica che unisce rigore e ricerca espressiva.',
        tags: ['Dai 12 anni', 'Intermedio e avanzato', 'Insegnante: Giulia Ferrante'],
    },
    {
        img: 'misc/7.webp',
        alt: 'Lezione di modern jazz (immagine segnaposto)',
        title: 'Modern Jazz',
        text: 'Tecnica solida, linee eleganti e interpretazione, con coreografie da palcoscenico.',
        tags: ['Dai 10 anni', 'Tutti i livelli', 'Insegnante: Elisa Moretti'],
    },
    {
        img: 'misc/3.webp',
        alt: 'Bambini in una lezione di propedeutica (immagine segnaposto)',
        title: 'Propedeutica',
        text: 'Il primo incontro con la danza per i più piccoli, tra musica, gioco e movimento.',
        tags: ['Da 4 a 6 anni', 'Primo approccio', 'Insegnante: Sara Bellini'],
    },
];

export type ServicePage = {
    img: string;
    alt: string;
    title: string;
    text: string;
    /** Scheda rapida: età, livelli, insegnante, durata. */
    list: string[];
    accordion: AccordionItemData[];
};

/** Sezioni numerate di `/corsi`, una per disciplina. */
export const servicesPage: ServicePage[] = [
    {
        img: 'misc/1.webp',
        alt: 'Allievi di hip hop in sala (immagine segnaposto)',
        title: 'Hip Hop',
        text: 'Un corso pieno di energia per imparare i fondamentali della street dance: ritmo, groove, isolamenti e freestyle. Si lavora sulla musicalità e sulla personalità di ciascun ballerino.',
        list: [
            'Età: dagli 8 anni (junior) e dai 14 anni (teen e adulti)',
            'Livelli: principianti, intermedio',
            'Insegnante: Marco Valenti',
            'Durata della lezione: 60 minuti',
        ],
        accordion: [
            {
                title: 'Cosa si impara',
                text: 'Basi dell’hip hop (bounce, rock, groove), isolamenti, coreografie su musica attuale e primi momenti di freestyle in cerchio.',
            },
            {
                title: 'A chi è adatto',
                text: 'A chi ama la musica urbana e vuole divertirsi muovendosi. Non serve alcuna esperienza: i gruppi sono divisi per età e livello.',
            },
            {
                title: 'Cosa portare',
                text: 'Abbigliamento comodo che permetta di muoversi liberamente, scarpe da ginnastica pulite da usare solo in sala e una bottiglia d’acqua.',
            },
        ],
    },
    {
        img: 'misc/2.webp',
        alt: 'Allievi di danza contemporanea (immagine segnaposto)',
        title: 'Contemporaneo',
        text: 'Una tecnica che lavora su peso, respiro e fluidità del movimento. Si alternano lavoro a terra, centro e traversate, fino a costruire sequenze e piccole composizioni.',
        list: [
            'Età: dai 12 anni, adulti compresi',
            'Livelli: intermedio, avanzato',
            'Insegnante: Giulia Ferrante',
            'Durata della lezione: 75 minuti',
        ],
        accordion: [
            {
                title: 'Cosa si impara',
                text: 'Tecnica contemporanea, uso del peso e del pavimento, improvvisazione guidata e interpretazione del movimento.',
            },
            {
                title: 'A chi è adatto',
                text: 'A chi ha già un’esperienza di danza o di movimento e desidera approfondire la ricerca espressiva. Per i principianti consigliamo una lezione di prova per valutare il gruppo giusto.',
            },
            {
                title: 'Cosa portare',
                text: 'Abbigliamento aderente e comodo (body o t-shirt, leggings o pantaloni elastici), calzini antiscivolo o piedi nudi.',
            },
        ],
    },
    {
        img: 'misc/3.webp',
        alt: 'Allieve di modern jazz in posa (immagine segnaposto)',
        title: 'Modern Jazz',
        text: 'Una tecnica solida fatta di linee, equilibrio e interpretazione. Le lezioni uniscono lavoro alla sbarra e al centro con coreografie dal gusto teatrale.',
        list: [
            'Età: dai 10 anni, adulti compresi',
            'Livelli: principianti, intermedio, avanzato',
            'Insegnante: Elisa Moretti',
            'Durata della lezione: 60 minuti',
        ],
        accordion: [
            {
                title: 'Cosa si impara',
                text: 'Postura, allungamento, coordinazione, piroette e salti, oltre a coreografie su musiche diverse, dal jazz al pop.',
            },
            {
                title: 'A chi è adatto',
                text: 'A chi vuole costruire una base tecnica completa e si diverte a interpretare un personaggio o una storia in scena.',
            },
            {
                title: 'Cosa portare',
                text: 'Body o t-shirt aderente, leggings o pantaloncini, mezze punte o calzini antiscivolo. I capelli raccolti.',
            },
        ],
    },
    {
        img: 'misc/4.webp',
        alt: 'Allievo di breaking durante un movimento a terra (immagine segnaposto)',
        title: 'Breaking',
        text: 'Il breaking è la danza dei movimenti a terra, dei power move e dei freeze. Un corso graduale che costruisce forza, equilibrio e coordinazione nel rispetto della cultura hip hop.',
        list: [
            'Età: dai 10 anni',
            'Livelli: principianti, intermedio',
            'Insegnante: Davide Conti',
            'Durata della lezione: 60 minuti',
        ],
        accordion: [
            {
                title: 'Cosa si impara',
                text: 'Toprock, footwork, primi freeze e transizioni, con un percorso di preparazione fisica per affrontare i movimenti in sicurezza.',
            },
            {
                title: 'A chi è adatto',
                text: 'A ragazzi e adulti con voglia di mettersi alla prova, in un ambiente collaborativo dove si impara dagli errori.',
            },
            {
                title: 'Cosa portare',
                text: 'Abbigliamento resistente e comodo, maniche e pantaloni lunghi consigliati, scarpe da ginnastica con suola piatta.',
            },
        ],
    },
    {
        img: 'misc/5.webp',
        alt: 'Allieve di heels e commercial durante una coreografia (immagine segnaposto)',
        title: 'Heels e Commercial',
        text: 'Coreografie ispirate ai videoclip e al mondo dello spettacolo, per sviluppare attitudine, sicurezza e presenza. Le lezioni di heels si svolgono con il tacco; il commercial anche con sneakers.',
        list: [
            'Età: dai 14 anni, adulti compresi',
            'Livelli: principianti, intermedio',
            'Insegnante: Chiara Rinaldi',
            'Durata della lezione: 60 minuti',
        ],
        accordion: [
            {
                title: 'Cosa si impara',
                text: 'Camminate, posture, isolamenti e coreografie in stile commercial, sempre con attenzione alla sicurezza e al lavoro su equilibrio e caviglie.',
            },
            {
                title: 'A chi è adatto',
                text: 'A chi desidera divertirsi, ritrovare fiducia nel proprio corpo e imparare coreografie accattivanti. Si può iniziare senza esperienza.',
            },
            {
                title: 'Cosa portare',
                text: 'Abbigliamento comodo e aderente. Per l’heels, scarpe con tacco stabile (anche alla prima lezione puoi iniziare con scarpe basse).',
            },
        ],
    },
    {
        img: 'misc/6.webp',
        alt: 'Bambini che giocano con la musica in sala (immagine segnaposto)',
        title: 'Propedeutica',
        text: 'Il primo passo nel mondo della danza per i più piccoli: ritmo, coordinazione e creatività attraverso il gioco, in un ambiente accogliente e pensato per loro.',
        list: [
            'Età: da 4 a 6 anni',
            'Livello: primo approccio',
            'Insegnante: Sara Bellini',
            'Durata della lezione: 45 minuti',
        ],
        accordion: [
            {
                title: 'Cosa si impara',
                text: 'Orientamento nello spazio, ritmo, equilibrio e coordinazione, attraverso giochi musicali, storie e piccole coreografie.',
            },
            {
                title: 'A chi è adatto',
                text: 'Ai bambini dai 4 ai 6 anni che si avvicinano per la prima volta alla danza. I genitori possono assistere alla prima lezione di prova.',
            },
            {
                title: 'Cosa portare',
                text: 'Tuta o body comodo, calzini antiscivolo o scarpette morbide. Una bottiglietta d’acqua con il nome del bambino.',
            },
        ],
    },
];
