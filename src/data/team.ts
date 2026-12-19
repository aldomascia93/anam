/** Insegnanti. Nomi e biografie sono inventati (segnaposto): sostituirli con quelli reali. */

export type TeamMember = {
    grid: string;
    img: { avatar: string; portrait: string };
    alt: string;
    /** Breve frase mostrata sulla card. */
    text: string;
    name: string;
    /** Disciplina insegnata. */
    position: string;
    /** Biografia breve. */
    bio: string;
};

const GRID_FIRST = 'col-span-6 sm:col-span-6 lg:col-[4/span_3]';
const GRID = 'col-span-6 sm:col-span-6 lg:col-span-3';

export const team: TeamMember[] = [
    {
        grid: GRID_FIRST,
        img: { avatar: 'team/avatars/1.webp', portrait: 'team/portraits/1.webp' },
        alt: 'Ritratto di Giulia Ferrante (immagine segnaposto)',
        text: 'Direttrice artistica e coreografa.',
        name: 'Giulia Ferrante',
        position: 'Contemporaneo · Direzione artistica',
        bio: 'Danzatrice e coreografa, ha lavorato in compagnie italiane ed europee prima di fondare l’accademia. Cura la direzione artistica e i corsi di contemporaneo.',
    },
    {
        grid: GRID,
        img: { avatar: 'team/avatars/2.webp', portrait: 'team/portraits/2.webp' },
        alt: 'Ritratto di Marco Valenti (immagine segnaposto)',
        text: 'Ritmo, groove e tanta energia.',
        name: 'Marco Valenti',
        position: 'Hip hop',
        bio: 'Ballerino e battle-man da oltre quindici anni, insegna hip hop a tutte le età con un occhio di riguardo a musicalità e libertà di stile.',
    },
    {
        grid: GRID,
        img: { avatar: 'team/avatars/3.webp', portrait: 'team/portraits/3.webp' },
        alt: 'Ritratto di Elisa Moretti (immagine segnaposto)',
        text: 'Tecnica, linee e interpretazione.',
        name: 'Elisa Moretti',
        position: 'Modern jazz',
        bio: 'Formata tra Milano e Londra, ha danzato in musical e produzioni televisive. Nei suoi corsi lavora su tecnica, espressività e presenza scenica.',
    },
    {
        grid: GRID,
        img: { avatar: 'team/avatars/4.webp', portrait: 'team/portraits/4.webp' },
        alt: 'Ritratto di Sara Bellini (immagine segnaposto)',
        text: 'Si impara giocando, si gioca imparando.',
        name: 'Sara Bellini',
        position: 'Propedeutica',
        bio: 'Insegnante di danza per l’infanzia, guida i bambini dai 4 ai 6 anni alla scoperta del movimento attraverso musica, gioco e creatività.',
    },
    {
        grid: GRID,
        img: { avatar: 'team/avatars/5.webp', portrait: 'team/portraits/5.webp' },
        alt: 'Ritratto di Davide Conti (immagine segnaposto)',
        text: 'Dal pavimento al volo: il breaking.',
        name: 'Davide Conti',
        position: 'Breaking',
        bio: 'Breaker con esperienza in competizioni nazionali, insegna le basi del breaking con attenzione alla sicurezza, alla forza e alla cultura hip hop.',
    },
    {
        grid: GRID,
        img: { avatar: 'team/avatars/6.webp', portrait: 'team/portraits/6.webp' },
        alt: 'Ritratto di Chiara Rinaldi (immagine segnaposto)',
        text: 'Stile, attitudine e coreografia.',
        name: 'Chiara Rinaldi',
        position: 'Heels e commercial',
        bio: 'Coreografa per eventi e videoclip, porta in sala l’energia del commercial e dell’heels dance, per ballare con sicurezza e divertimento.',
    },
];
