/** Testi della pagina "Quote". Importi e condizioni sono segnaposto. */

export const pricingPageCopy = {
    hero: {
        title: 'Quote',
        text: 'Scegli quanti corsi frequentare e se pagare ogni mese o in un’unica soluzione per tutto l’anno. La prima lezione di prova è gratuita.',
    },
    fees: {
        subtitle: 'Da sapere',
        title: 'Iscrizione e assicurazione',
        items: [
            {
                title: 'Quota di iscrizione annuale',
                price: '30 €',
                text: 'Una sola volta all’anno, valida per tutti i corsi. Comprende la tessera associativa.',
            },
            {
                title: 'Assicurazione',
                price: '10 €',
                text: 'Copertura infortuni per tutta la stagione, da versare all’iscrizione.',
            },
            {
                title: 'Saggio di fine anno',
                price: 'Incluso',
                text: 'La partecipazione al saggio è compresa nella quota. Il costume può avere un contributo separato.',
            },
        ],
        note: {
            title: 'Certificato medico',
            text: 'Per frequentare i corsi è richiesto un certificato medico di idoneità alla pratica sportiva non agonistica, da consegnare in segreteria entro il primo mese di lezione.',
        },
        disclaimer: 'Importi indicativi: da confermare con i prezzi reali dell’accademia.',
    },
} as const;
