/**
 * Quote e abbonamenti. Gli importi sono segnaposto: sostituirli con i prezzi reali.
 * I campi con prezzo mensile/annuale cambiano con il toggle "Mensile / Annuale".
 */

export type PricingPlan = {
    title: string;
    text: string;
    textSmall: string;
    price: string;
    toggleAddedPrice: string;
    toggleChecked: string;
    toggleName: string;
    priceDescription: string;
    addonTitle: string;
    addonText: string;
    included: string[];
    buttonTitle: string;
};

/** Pacchetti della pagina `/quote` (prezzo che cambia con il toggle). */
export type PricingSwitchPlan = {
    title: string;
    text: string;
    price: string;
    priceMonthly: string;
    priceYearly: string;
    priceDescription: string;
    descriptionMonthly: string;
    descriptionYearly: string;
    included: string[];
    buttonTitle: string;
};

export const pricingSwitch1: PricingSwitchPlan[] = [
    {
        title: '1 corso',
        text: 'Per iniziare o per dedicarsi a una sola disciplina, con una lezione a settimana.',
        price: '55 €',
        priceMonthly: '55 €',
        priceYearly: '550 €',
        priceDescription: '/mese',
        descriptionMonthly: '/mese',
        descriptionYearly: '/anno',
        included: [
            'Una lezione a settimana',
            'Disciplina a scelta',
            'Partecipazione al saggio',
            'Lezione di prova gratuita',
        ],
        buttonTitle: 'Prenota una prova',
    },
    {
        title: '2 corsi',
        text: 'Per chi vuole crescere più in fretta, abbinando due discipline diverse.',
        price: '95 €',
        priceMonthly: '95 €',
        priceYearly: '950 €',
        priceDescription: '/mese',
        descriptionMonthly: '/mese',
        descriptionYearly: '/anno',
        included: [
            'Due lezioni a settimana',
            'Due discipline a scelta',
            'Partecipazione al saggio',
            'Possibilità di cambiare corso nel primo mese',
        ],
        buttonTitle: 'Prenota una prova',
    },
    {
        title: 'Open',
        text: 'Accesso a tutti i corsi compatibili con la tua età e il tuo livello.',
        price: '130 €',
        priceMonthly: '130 €',
        priceYearly: '1.300 €',
        priceDescription: '/mese',
        descriptionMonthly: '/mese',
        descriptionYearly: '/anno',
        included: [
            'Lezioni illimitate',
            'Tutte le discipline del tuo livello',
            'Partecipazione al saggio e alle rassegne',
            'Priorità per i workshop con ospiti',
        ],
        buttonTitle: 'Prenota una prova',
    },
];

/** Schede della home: una per periodicità, con opzione "secondo corso". */
export const homePricing: PricingPlan[] = [
    {
        title: 'Corso singolo · Mensile',
        text: 'Una lezione a settimana nella disciplina che preferisci, con rinnovo mese per mese.',
        textSmall: 'Lezione di prova gratuita, senza impegno',
        price: '55 €',
        toggleAddedPrice: '40 €',
        toggleChecked: '95 €',
        toggleName: 'pricing',
        priceDescription: '/mese',
        addonTitle: 'Secondo corso',
        addonText: 'Aggiungi una seconda disciplina alla tua settimana con una quota agevolata.',
        included: [
            'Una lezione a settimana',
            'Disciplina a scelta',
            'Partecipazione al saggio di fine anno',
            'Prova gratuita prima di iscriverti',
        ],
        buttonTitle: 'Prenota una prova',
    },
    {
        title: 'Corso singolo · Annuale',
        text: 'Una lezione a settimana per tutto l’anno accademico, pagando in un’unica soluzione.',
        textSmall: 'Equivale a 10 mensilità: due mesi in regalo',
        price: '550 €',
        toggleAddedPrice: '400 €',
        toggleChecked: '950 €',
        toggleName: 'pricing2',
        priceDescription: '/anno',
        addonTitle: 'Secondo corso',
        addonText: 'Aggiungi una seconda disciplina per tutto l’anno a una quota agevolata.',
        included: [
            'Una lezione a settimana',
            'Disciplina a scelta',
            'Partecipazione al saggio di fine anno',
            'Quota bloccata per tutta la stagione',
        ],
        buttonTitle: 'Prenota una prova',
    },
];
