/** Percorso dell'allievo: dalla prova al saggio. */

export type Step = {
    number: string;
    title: string;
    text: string;
};

export const steps: Step[] = [
    {
        number: '01.',
        title: 'Lezione di prova gratuita',
        text: 'Vieni in sala e prova una lezione senza impegno. Nessuna esperienza richiesta, solo abiti comodi e voglia di muoverti.',
    },
    {
        number: '02.',
        title: 'Scegli corso e livello',
        text: 'Con gli insegnanti individui la disciplina, il gruppo d’età e il livello più adatti a te o a tuo figlio.',
    },
    {
        number: '03.',
        title: 'Iscrizione',
        text: 'Passi in segreteria, scegli la formula (mensile o annuale), consegni il certificato medico e sei dei nostri.',
    },
    {
        number: '04.',
        title: 'Il saggio di fine anno',
        text: 'Dopo mesi di lavoro in sala, tutti insieme sul palco: il momento in cui si raccolgono i frutti del percorso.',
    },
];
