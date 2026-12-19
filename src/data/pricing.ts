/**
 * Quote dei laboratori: SEGNAPOSTO (importi e formule da confermare).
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
        title: 'Laboratorio singolo',
        text: 'Per partecipare a un laboratorio della compagnia. Formula da confermare.',
        price: '00 €',
        priceMonthly: '00 €',
        priceYearly: '000 €',
        priceDescription: '/mese',
        descriptionMonthly: '/mese',
        descriptionYearly: '/anno',
        included: ['Dettagli da confermare'],
        buttonTitle: 'Chiedi informazioni',
    },
    {
        title: 'Percorso ANAM II',
        text: 'Per il percorso di formazione giovane. Formula da confermare.',
        price: '00 €',
        priceMonthly: '00 €',
        priceYearly: '000 €',
        priceDescription: '/mese',
        descriptionMonthly: '/mese',
        descriptionYearly: '/anno',
        included: ['Dettagli da confermare'],
        buttonTitle: 'Chiedi informazioni',
    },
    {
        title: 'Mov.xTutti',
        text: 'Per il progetto di movimento aperto a tutti. Formula da confermare.',
        price: '00 €',
        priceMonthly: '00 €',
        priceYearly: '000 €',
        priceDescription: '/mese',
        descriptionMonthly: '/mese',
        descriptionYearly: '/anno',
        included: ['Dettagli da confermare'],
        buttonTitle: 'Chiedi informazioni',
    },
];

/** Schede di quote in home (non più mostrate in home: dati segnaposto). */
export const homePricing: PricingPlan[] = [
    {
        title: 'Laboratorio · Mensile',
        text: 'Quota da confermare.',
        textSmall: 'Importo segnaposto',
        price: '00 €',
        toggleAddedPrice: '00 €',
        toggleChecked: '00 €',
        toggleName: 'pricing',
        priceDescription: '/mese',
        addonTitle: 'Secondo laboratorio',
        addonText: 'Da confermare.',
        included: ['Dettagli da confermare'],
        buttonTitle: 'Chiedi informazioni',
    },
    {
        title: 'Laboratorio · Annuale',
        text: 'Quota da confermare.',
        textSmall: 'Importo segnaposto',
        price: '000 €',
        toggleAddedPrice: '000 €',
        toggleChecked: '000 €',
        toggleName: 'pricing2',
        priceDescription: '/anno',
        addonTitle: 'Secondo laboratorio',
        addonText: 'Da confermare.',
        included: ['Dettagli da confermare'],
        buttonTitle: 'Chiedi informazioni',
    },
];
