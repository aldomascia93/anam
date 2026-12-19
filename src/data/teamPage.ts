/** Testi della pagina "Compagnia". */

import { routes } from '@/lib/routes';

export const teamPage = {
    hero: {
        title: 'Compagnia',
        subtitle: 'Direzione artistica e danzatori',
        text: 'ANAM è guidata dalla direttrice artistica Alisia Ialicicco. Qui le persone che danno corpo ai progetti.',
    },
    bios: {
        subtitle: 'Chi sono',
        title: 'Le persone di ANAM.',
    },
    // da confermare: ANAM II come formazione giovane della compagnia (età, accesso, programma).
    anam2: {
        subtitle: 'La formazione giovane',
        title: 'ANAM II.',
        text: 'ANAM II è il percorso della compagnia dedicato alla formazione di giovani danzatori e danzatrici. Età, modalità di accesso e programma sono in fase di definizione.',
        button: {
            label: 'Scopri la formazione',
            href: routes.services,
        },
    },
    image: {
        src: 'misc/5.webp',
        alt: 'La compagnia in sala (immagine segnaposto)',
    },
    instagramLabel: 'Instagram',
} as const;
