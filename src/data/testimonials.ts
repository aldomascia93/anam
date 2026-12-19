/** Testimonianze di allievi e genitori. Nomi e testi inventati (segnaposto). */

export type Testimonial = {
    text: string;
    img: { avatar: string; portrait: string };
    alt: string;
    name: string;
    position: string;
};

const testimonials: Testimonial[] = [
    {
        text: 'Mia figlia ha iniziato con la propedeutica a quattro anni e oggi non vede l’ora di tornare in sala. Insegnanti pazienti e un ambiente davvero accogliente.',
        img: { avatar: 'testimonials/avatars/1.webp', portrait: 'testimonials/portraits/1.webp' },
        alt: 'Ritratto di Paola (immagine segnaposto)',
        name: 'Paola R.',
        position: 'Mamma di un’allieva di propedeutica',
    },
    {
        text: 'Ho cominciato l’hip hop a quarant’anni pensando di essere fuori tempo massimo. Invece mi sono ritrovata in un gruppo splendido e il saggio è stato un’emozione enorme.',
        img: { avatar: 'testimonials/avatars/2.webp', portrait: 'testimonials/portraits/2.webp' },
        alt: 'Ritratto di Francesca (immagine segnaposto)',
        name: 'Francesca M.',
        position: 'Allieva adulta, hip hop',
    },
    {
        text: 'Con il contemporaneo ho imparato ad ascoltare il mio corpo. Le lezioni sono esigenti ma sempre rispettose, e sul palco ci si sente una vera compagnia.',
        img: { avatar: 'testimonials/avatars/3.webp', portrait: 'testimonials/portraits/3.webp' },
        alt: 'Ritratto di Luca (immagine segnaposto)',
        name: 'Luca B.',
        position: 'Allievo, contemporaneo',
    },
    {
        text: 'Mio figlio faceva fatica a trovare uno sport che gli piacesse. Con il breaking ha trovato amici, disciplina e tanta fiducia in sé. Grazie a tutti i suoi insegnanti.',
        img: { avatar: 'testimonials/avatars/4.webp', portrait: 'testimonials/portraits/4.webp' },
        alt: 'Ritratto di Andrea (immagine segnaposto)',
        name: 'Andrea S.',
        position: 'Papà di un allievo di breaking',
    },
];

export const testimonialsFull = testimonials;
