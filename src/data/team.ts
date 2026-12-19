/**
 * La compagnia. Solo la direzione artistica è nota: i danzatori hanno nomi
 * segnaposto (da inserire) e le biografie vanno completate.
 */

export type TeamMember = {
    grid: string;
    img: { avatar: string; portrait: string };
    alt: string;
    /** Breve frase mostrata sulla card. */
    text: string;
    name: string;
    /** Ruolo. */
    position: string;
    /** Biografia breve. */
    bio: string;
    /** Profilo Instagram (opzionale). */
    instagram?: { handle: string; url: string };
};

const GRID = 'col-span-6 sm:col-span-6 lg:col-span-3';

export const team: TeamMember[] = [
    {
        grid: GRID,
        img: { avatar: 'team/avatars/1.webp', portrait: 'team/portraits/1.webp' },
        alt: 'Ritratto di Alisia Ialicicco (immagine segnaposto)',
        text: 'Direzione artistica.',
        name: 'Alisia Ialicicco',
        position: 'Direttrice artistica',
        // da confermare: biografia completa
        bio: 'Alisia Ialicicco è la direttrice artistica di ANAM Dance Company. Biografia completa da inserire.',
        instagram: { handle: '@alisia_ialicicco', url: 'https://www.instagram.com/alisia_ialicicco/' },
    },
    {
        grid: GRID,
        img: { avatar: 'team/avatars/2.webp', portrait: 'team/portraits/2.webp' },
        alt: 'Ritratto di un danzatore della compagnia (immagine segnaposto)',
        text: 'Danza e ricerca.',
        name: 'Danzatrice (nome da inserire)',
        position: 'Danzatrice',
        bio: 'Scheda in preparazione: nome e biografia da inserire.',
    },
    {
        grid: GRID,
        img: { avatar: 'team/avatars/3.webp', portrait: 'team/portraits/3.webp' },
        alt: 'Ritratto di un danzatore della compagnia (immagine segnaposto)',
        text: 'Danza e ricerca.',
        name: 'Danzatore (nome da inserire)',
        position: 'Danzatore',
        bio: 'Scheda in preparazione: nome e biografia da inserire.',
    },
    {
        grid: GRID,
        img: { avatar: 'team/avatars/4.webp', portrait: 'team/portraits/4.webp' },
        alt: 'Ritratto di un danzatore della compagnia (immagine segnaposto)',
        text: 'Danza e ricerca.',
        name: 'Danzatrice (nome da inserire) 2',
        position: 'Danzatrice',
        bio: 'Scheda in preparazione: nome e biografia da inserire.',
    },
];
