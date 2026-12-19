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

/** Profili social: per ora solo Instagram. */
export const socialLinks: SocialLink[] = [{ label: 'Instagram', href: general.instagram.url }];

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
        contact: 'Contattaci',
        menu: 'Menu',
    },
    menu: {
        details: 'Seguici',
        studio: `${general.fullName} · Danza contemporanea`,
    },
    footer: {
        intro: [
            { text: 'Compagnia di danza contemporanea based in Molise. ' },
            { text: 'Create', medium: true },
            { text: ' · ' },
            { text: 'Education', medium: true },
            { text: ' · ' },
            { text: 'Dance Community', medium: true },
            { text: '.' },
        ] as CopySegment[],
        copyright: 'Molise · Italia',
        privacyLabel: 'Privacy',
        rights: `© 2026 ${general.fullName}. Tutti i diritti riservati.`,
        wordmark: general.name,
        ctaTitle: 'Facciamo danza insieme.',
        ctaText: 'Per spettacoli, collaborazioni, laboratori o semplici curiosità: scrivici.',
        ctaButton: 'Contattaci',
        instagramButton: 'Seguici su Instagram',
        contactsTitle: 'Contatti',
        /** Al posto degli orari di segreteria: una compagnia non ha uno sportello fisso. */
        venuesTitle: 'Luoghi ricorrenti',
        pagesTitle: 'Pagine',
        socialTitle: 'Seguici',
        pagesLabel: 'Pagine del sito',
    },
    cta: {
        subtitle: 'Scrivici',
        title: 'Entra nel nostro movimento.',
        button: 'Contattaci',
        text: 'Che tu voglia ospitare uno spettacolo, collaborare a un progetto o iniziare un percorso di formazione, raccontaci cosa hai in mente.',
    },
    cta2: {
        subtitle: 'Parliamone',
        title: 'Danza con ANAM.',
        button: 'Contattaci',
        text: 'Spettacoli, collaborazioni, laboratori e percorsi di formazione: scrivici e troviamo il modo giusto per incontrarci.',
    },
    process: {
        subtitle: 'Il percorso',
        title: 'Un possibile cammino, dalla prima lezione ai progetti della compagnia.',
    },
    pricing: {
        subtitle: 'Quote dei laboratori',
        title: 'Quote.',
        brand: general.name.toUpperCase(),
        toggleName: 'pricingOption',
        options: ['Mensile', 'Annuale'],
        optionsLabel: 'Periodicità della quota',
        includedLabel: 'Cosa include:',
        addLabel: 'Aggiungi',
    },
    services: {
        subtitle: 'La formazione',
        cta: 'Tutta la formazione',
    },
    /** Blocco riutilizzabile `sections/common/FaqInner` (quote, compagnia, contatti). */
    faqInner: {
        label: 'Hai ancora dubbi?',
        title: 'Scrivici o seguici su Instagram.',
        text: 'Ti rispondiamo appena possibile.',
        button: 'Contattaci',
        heading: 'Domande frequenti',
    },
    testimonials: {
        title: 'Dicono di noi',
        previous: 'Testimonianza precedente',
        next: 'Testimonianza successiva',
    },
    statCounter: {
        previous: 'Elemento precedente',
        next: 'Elemento successivo',
    },
    video: {
        brand: general.name,
        duration: '',
        playerLabel: 'Lettore video',
        close: 'Chiudi',
    },
    marquee: ['Danza contemporanea', 'Create', 'Education', 'Dance Community', general.name],
    simpleScroll: {
        lines: ['Danza', 'con ANAM.'],
        button: {
            label: 'Contattaci',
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
