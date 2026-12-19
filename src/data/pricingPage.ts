/** Testi della pagina "Quote". Importi e condizioni sono SEGNAPOSTO (da confermare). */

export const pricingPageCopy = {
    hero: {
        title: 'Quote',
        text: 'Le quote dei laboratori e dei percorsi di formazione sono in fase di definizione. Scrivici per ricevere informazioni aggiornate.',
    },
    fees: {
        subtitle: 'Da sapere',
        title: 'Altre voci',
        items: [
            {
                title: 'Quota associativa',
                price: '00 €',
                text: 'Eventuale tessera associativa annuale. Da confermare.',
            },
            {
                title: 'Assicurazione',
                price: '00 €',
                text: 'Eventuale copertura infortuni. Da confermare.',
            },
            {
                title: 'Workshop e residenze',
                price: 'Da definire',
                text: 'Le quote variano in base all’appuntamento e vengono comunicate con l’annuncio.',
            },
        ],
        note: {
            title: 'Certificato medico',
            text: 'Per la pratica della danza potrebbe essere richiesto un certificato medico: indicazioni da confermare.',
        },
        disclaimer: 'Importi segnaposto: da confermare con le quote reali di ANAM.',
    },
} as const;
