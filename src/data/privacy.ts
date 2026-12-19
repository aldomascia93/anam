/**
 * Informativa privacy (sito vetrina statico).
 *
 * ATTENZIONE: testo redatto in forma sobria sulla base di cosa fa davvero il sito; NON è una
 * consulenza legale. Va fatto verificare da un professionista e completato con i dati reali del
 * titolare (denominazione, sede, contatti: oggi segnaposto "da confermare" in `general.ts`).
 */
import { general } from './general';

export type PrivacySection = {
    id: string;
    title: string;
    paragraphs?: string[];
    list?: string[];
};

export const privacyUpdatedAt = '19 dicembre 2026';

export const privacyPage = {
    hero: {
        title: 'Privacy',
        subtitle: 'Informativa',
    },
    intro: `Questa informativa spiega come il sito di ${general.fullName} tratta i dati personali di chi lo visita, ai sensi del Regolamento (UE) 2016/679 (GDPR).`,
    updatedLabel: 'Ultimo aggiornamento',
    sections: [
        {
            id: 'titolare',
            title: 'Titolare del trattamento',
            paragraphs: [
                `Il titolare del trattamento è ${general.legal.denomination}, ${general.legal.taxCode}, ${general.legal.vatNumber}. Sede: ${general.address}.`,
                `Per qualsiasi richiesta sul trattamento dei dati puoi scrivere a ${general.email} oppure telefonare al ${general.number}.`,
            ],
        },
        {
            id: 'dati',
            title: 'Quali dati trattiamo',
            paragraphs: [
                'Il sito è una vetrina statica: non ha moduli, aree riservate, commenti né iscrizioni, e non ti chiede di inserire dati personali. Non usiamo cookie di profilazione, strumenti di analisi statistica o pubblicità.',
                'Se ci scrivi via email, telefono o Instagram, usiamo i dati che ci comunichi (ad esempio nome e recapito) solo per risponderti. La base giuridica è l’esecuzione di una tua richiesta e il nostro legittimo interesse a rispondere. Conserviamo i messaggi per il tempo necessario a gestire la richiesta.',
            ],
        },
        {
            id: 'storage',
            title: 'Archiviazione locale sul tuo dispositivo',
            paragraphs: [
                'Il sito salva nel browser un solo dato tecnico: un’informazione in sessionStorage, che serve a ricordare che l’animazione di apertura è già stata mostrata durante la visita, così da non ripeterla a ogni pagina. Il dato non contiene informazioni personali, non viene inviato a nessuno e si cancella quando chiudi la scheda del browser.',
                'Trattandosi di archiviazione strettamente tecnica, per cui non serve il consenso, non mostriamo alcun banner cookie.',
            ],
        },
        {
            id: 'hosting',
            title: 'Hosting e log tecnici',
            paragraphs: [
                'Il sito è ospitato su GitHub Pages, servizio di GitHub, Inc. (gruppo Microsoft). Come ogni server web, il fornitore può registrare dati tecnici di navigazione (ad esempio indirizzo IP, data e ora, pagina richiesta, browser) per garantire sicurezza e funzionamento del servizio. Noi non abbiamo accesso a questi log.',
                'Il fornitore ha sede fuori dall’Unione europea: i dati possono quindi essere trasferiti verso paesi terzi, con le garanzie previste dal GDPR (ad esempio clausole contrattuali standard o decisioni di adeguatezza). Per i dettagli si veda l’informativa di GitHub.',
            ],
        },
        {
            id: 'terzi',
            title: 'Contenuti e link di terze parti',
            paragraphs: ['Alcune parti del sito rimandano a servizi esterni, che trattano i dati secondo le proprie informative:'],
            list: [
                'Mappa OpenStreetMap, nella pagina Contatti: viene caricata solo se premi il pulsante per mostrarla; da quel momento il tuo browser si collega ai server di OpenStreetMap (OpenStreetMap Foundation), che possono vedere il tuo indirizzo IP.',
                'Instagram (Meta Platforms): i link ai nostri profili ti portano fuori dal sito.',
                'Eventbrite: i link per i biglietti, dove presenti, ti portano sulla piattaforma di vendita.',
                'Google Maps: il link “Apri in Google Maps” ti porta sul servizio di Google.',
            ],
        },
        {
            id: 'diritti',
            title: 'I tuoi diritti',
            paragraphs: [
                'Puoi esercitare in ogni momento i diritti previsti dagli articoli 15-22 del GDPR: accesso ai tuoi dati, rettifica, cancellazione, limitazione del trattamento, portabilità e opposizione. Scrivici ai recapiti indicati sopra.',
                'Se ritieni che il trattamento violi la normativa, hai diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
            ],
        },
        {
            id: 'modifiche',
            title: 'Modifiche a questa informativa',
            paragraphs: ['Se il sito cambierà (ad esempio con nuovi servizi o strumenti), aggiorneremo questa pagina e la data di aggiornamento.'],
        },
    ] as PrivacySection[],
} as const;
