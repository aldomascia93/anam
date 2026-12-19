/**
 * Sponsor ufficiali e partner. URL e loghi sono segnaposto: quando i loghi
 * arrivano, aggiungere `logo` (percorso in `public/assets/img/`) e la sezione li usa.
 */

export type Partner = {
    name: string;
    role: 'Sponsor ufficiale' | 'Partner';
    /** Sito del partner (da confermare). */
    url?: string;
    /** Percorso del logo, es. `partners/dimensione.svg`. */
    logo?: string;
    /** Breve descrizione o slogan. */
    note?: string;
};

export const partners: Partner[] = [
    { name: 'dimensione', role: 'Sponsor ufficiale' }, // da confermare: url, logo
    {
        name: 'Samnium Innovation Hub',
        role: 'Sponsor ufficiale',
        note: 'Quando impresa e creatività si incontrano',
    }, // da confermare: url, logo
    { name: 'La Pinetina', role: 'Partner' }, // da confermare
    { name: 'Frentania Teatri', role: 'Partner' }, // da confermare
    { name: 'Welcome Home – Photo & Art Days', role: 'Partner' }, // da confermare
];

export const partnersCopy = {
    subtitle: 'Sostenitori e partner',
    title: 'Con chi costruiamo.',
    text: 'ANAM cresce insieme a chi crede nella danza e nella creatività come bene condiviso.',
    listLabel: 'Sponsor e partner di ANAM',
} as const;
