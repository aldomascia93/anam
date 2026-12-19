/** Percorso per chi vuole entrare in ANAM. // da confermare: tappe e requisiti */

export type Step = {
    number: string;
    title: string;
    text: string;
};

export const steps: Step[] = [
    {
        number: '01.',
        title: 'Lezione aperta',
        text: 'Un primo incontro con la compagnia e con il suo modo di lavorare sul movimento. Modalità e date da confermare.',
    },
    {
        number: '02.',
        title: 'Laboratorio',
        text: 'Un percorso di pratica e ricerca nella danza contemporanea, con gruppi e livelli da definire.',
    },
    {
        number: '03.',
        title: 'ANAM II',
        text: 'Il percorso di formazione giovane della compagnia, per chi vuole approfondire il linguaggio e salire sul palco.',
    },
    {
        number: '04.',
        title: 'La compagnia',
        text: 'Progetti, residenze e produzioni: il momento in cui la formazione incontra la scena.',
    },
];
