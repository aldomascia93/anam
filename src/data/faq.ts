/** Domande frequenti. // da confermare: tutte le risposte che rimandano a dettagli ancora ignoti */

export type FaqQuestion = {
    title: string;
    text: string;
};

export const faqQuestions: FaqQuestion[] = [
    {
        title: 'Chi è ANAM Dance Company?',
        text: 'ANAM è una compagnia di danza contemporanea based in Molise. Si muove su tre direzioni: creare (spettacoli e performance), formare (laboratori e percorsi) e costruire comunità attorno alla danza.',
    },
    {
        title: 'Dove si svolgono le attività?',
        text: 'In Molise, in luoghi come il Circolo Sannitico, il Samnium Innovation Hub e La Pinetina – Campitello Matese; gli spettacoli anche in teatri come Frentania Teatri a Termoli. La sede varia in base al progetto e verrà precisata di volta in volta.',
    },
    {
        title: 'Posso partecipare anche senza esperienza?',
        text: 'Alcuni progetti, come Mov.xTutti, sono pensati per un movimento aperto a tutti. Per i laboratori e per ANAM II requisiti e livelli sono in fase di definizione: scrivici per saperne di più.',
    },
    {
        title: 'Come mi iscrivo a un laboratorio?',
        text: 'Le modalità di iscrizione verranno comunicate con il calendario. Per ora il modo più rapido è scriverci via email o su Instagram.',
    },
    {
        title: 'Come posso proporre una collaborazione o ospitare uno spettacolo?',
        text: 'Scrivici dalla pagina Contatti raccontandoci luogo, periodo e idea: valuteremo insieme formato e possibilità.',
    },
    {
        title: 'Dove trovo gli aggiornamenti?',
        text: 'Sul profilo Instagram @anamdancecompany, dove pubblichiamo date, eventi e novità dei progetti.',
    },
];
