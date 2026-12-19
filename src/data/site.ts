/**
 * Testi e link condivisi su tutte le pagine: header, menu, footer ed etichette
 * delle sezioni riutilizzabili.
 *
 * I testi specifici di una pagina stanno accanto ai suoi dati (`home1.ts`, …).
 */

import { routes } from '@/lib/routes';

import { general } from './general';

export type SocialLink = {
    label: string;
    href: string;
};

/** Profili social (URL segnaposto da sostituire con quelli veri). */
export const socialLinks: SocialLink[] = [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
];

export type CopySegment = {
    text: string;
    medium?: boolean;
};

export const siteCopy = {
    a11y: {
        skipToContent: 'Vai al contenuto',
        mainMenu: 'Menu principale',
        themeToggle: 'Attiva/disattiva tema scuro',
        playVideo: 'Riproduci video',
        socialLinks: 'Profili social',
    },
    header: {
        work: 'Spettacoli',
        contact: 'Prova gratuita',
        menu: 'Menu',
    },
    menu: {
        details: 'Seguici',
        studio: `${general.name} · Accademia di danza moderna`,
    },
    footer: {
        intro: [
            { text: 'Accademia di danza moderna per bambini, ragazzi e adulti. Corsi di ' },
            { text: 'hip hop', medium: true },
            { text: ', ' },
            { text: 'contemporaneo', medium: true },
            { text: ', modern jazz e molto altro, per tutti i livelli.' },
        ] as CopySegment[],
        copyright: 'Dal 2012',
        rights: `© 2026 ${general.name}. Tutti i diritti riservati.`,
        wordmark: general.name,
        ctaTitle: 'La prima lezione è in regalo.',
        ctaText: 'Scegli un corso e vieni a provarlo senza impegno.',
        ctaButton: 'Prenota una lezione di prova',
        whatsappButton: 'Scrivici su WhatsApp',
        contactsTitle: 'Contatti',
        hoursTitle: 'Segreteria',
        pagesTitle: 'Pagine',
        socialTitle: 'Seguici',
        pagesLabel: 'Pagine del sito',
    },
    cta: {
        subtitle: 'La prima lezione è in regalo',
        title: 'Pronto a ballare con noi?',
        button: 'Prenota una lezione di prova',
        text: 'Vieni in sala, scegli il corso che ti somiglia e provalo senza impegno. Ti aspettiamo con scarpe comode e tanta voglia di muoverti.',
        stats: [
            { stat: '0 €', title: 'Lezione di prova' },
            { stat: '4+', title: 'Anni, per iniziare' },
        ],
    },
    cta2: {
        subtitle: 'Hai voglia di metterti in gioco?',
        title: 'Vieni a ballare con noi.',
        button: 'Prenota una lezione di prova',
        text: 'Dalla propedeutica ai corsi per adulti, c’è un posto in sala anche per te. La prima lezione è gratuita.',
    },
    process: {
        subtitle: 'Come funziona',
        title: 'Dalla lezione di prova al saggio di fine anno, in quattro passi.',
    },
    pricing: {
        subtitle: 'Quote e abbonamenti',
        title: 'Quote.',
        brand: `${general.name.toUpperCase()}®`,
        toggleName: 'pricingOption',
        options: ['Mensile', 'Annuale'],
        optionsLabel: 'Periodicità della quota',
        includedLabel: 'Cosa include:',
        addLabel: 'Aggiungi',
    },
    services: {
        subtitle: 'Le nostre discipline',
        cta: 'Tutti i corsi',
    },
    /** Blocco riutilizzabile `sections/common/FaqInner` (quote, insegnanti, contatti). */
    faqInner: {
        label: 'Hai ancora dubbi?',
        title: 'Scrivici o passa a trovarci in segreteria.',
        text: 'Rispondiamo entro un giorno lavorativo.',
        button: 'Contattaci',
        heading: 'Domande frequenti',
    },
    testimonials: {
        title: 'Dicono di noi',
        previous: 'Testimonianza precedente',
        next: 'Testimonianza successiva',
    },
    statCounter: {
        previous: 'Numero precedente',
        next: 'Numero successivo',
    },
    video: {
        brand: general.name,
        duration: '2 min',
        playerLabel: 'Lettore video',
        close: 'Chiudi',
    },
    marquee: ['Danza moderna', 'Hip hop', 'Contemporaneo', general.name],
    simpleScroll: {
        lines: ['Vieni a ballare', 'con noi.'],
        button: {
            label: 'Prenota una prova',
            href: routes.contact,
        },
    },
    notFound: {
        label: 'Nessun passo qui',
        title: 'Pagina non trovata',
        text: 'Il link che hai seguito non porta da nessuna parte. Ma possiamo aiutarti a trovare quello che cerchi.',
        button: 'Torna alla home',
    },
    error: {
        label: 'Qualcosa è andato storto',
        title: 'Errore imprevisto',
        text: 'Non è stato possibile mostrare la pagina. Riprova oppure torna alla home.',
        retry: 'Riprova',
        button: 'Torna alla home',
    },
} as const;
