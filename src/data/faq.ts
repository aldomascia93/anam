/** Domande frequenti (segnaposto: adattare alle regole reali dell'accademia). */

export type FaqQuestion = {
    title: string;
    text: string;
};

export const faqQuestions: FaqQuestion[] = [
    {
        title: 'Da che età si può iniziare?',
        text: 'Si può iniziare dai 4 anni con la propedeutica. Per gli altri corsi ci sono gruppi divisi per fascia d’età, fino agli adulti: non c’è un’età massima per iniziare a ballare.',
    },
    {
        title: 'Posso provare una lezione prima di iscrivermi?',
        text: 'Sì, la prima lezione di prova è gratuita e senza impegno. Contattaci per scegliere il corso e l’orario più adatti: ti consigliamo anche il livello giusto.',
    },
    {
        title: 'Cosa devo indossare e portare in sala?',
        text: 'Abbigliamento comodo che permetta di muoversi liberamente, scarpe pulite da usare solo in sala (o calzini antiscivolo, a seconda della disciplina) e una bottiglia d’acqua. Capelli raccolti per le lezioni di jazz e contemporaneo.',
    },
    {
        title: 'Serve il certificato medico?',
        text: 'Sì, per frequentare i corsi è richiesto un certificato di idoneità alla pratica sportiva non agonistica, da consegnare in segreteria entro il primo mese. Per la lezione di prova non è necessario.',
    },
    {
        title: 'Come funziona il saggio di fine anno?',
        text: 'A fine anno accademico tutti i corsi portano in scena le loro coreografie in un teatro. La partecipazione è compresa nella quota; è facoltativa e non richiede prove aggiuntive fuori dall’orario, tranne qualche prova generale.',
    },
    {
        title: 'Posso cambiare corso o recuperare una lezione?',
        text: 'Nel primo mese puoi cambiare corso se ti accorgi che il livello non è quello giusto. Le lezioni perse possono essere recuperate in un altro gruppo dello stesso livello, previo accordo con la segreteria.',
    },
];
