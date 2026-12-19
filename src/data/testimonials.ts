/**
 * Testimonianze: rimosse (erano segnaposto inventati). Il componente
 * `TestimonialFull` non è usato in nessuna pagina; aggiungere qui voci reali
 * (con consenso delle persone) solo se si vuole riattivarlo.
 */

export type Testimonial = {
    text: string;
    img: { avatar: string; portrait: string };
    alt: string;
    name: string;
    position: string;
};

export const testimonialsFull: Testimonial[] = [];
