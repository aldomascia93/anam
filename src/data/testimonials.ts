/** Port of `plinth-html/src/data/testimonialsData.js` (full list used by home-1). */

import { clients } from './clients';
import { projectsScroll2 } from './projects';

export type Testimonial = {
    text: string;
    img: { avatar: string; portrait: string };
    alt: string;
    name: string;
    position: string;
    project: (typeof projectsScroll2)[number];
};

const testimonials: Testimonial[] = [
    {
        text: 'Partnering with Plinth® was an exercise in clarity. Distinct concepts, flawless execution, and a completely seamless process. The final outcome speaks entirely for itself.',
        img: { avatar: 'testimonials/avatars/1.webp', portrait: 'testimonials/portraits/1.webp' },
        alt: 'Portrait of Alexander Voss',
        name: 'Alexander Voss',
        position: 'Aureline Studio, Founder',
        project: projectsScroll2[0],
    },
    {
        text: 'Plinth® transformed a complex vision into something remarkably simple. Every detail felt intentional, communication was effortless, and the result exceeded every expectation.',
        img: { avatar: 'testimonials/avatars/2.webp', portrait: 'testimonials/portraits/2.webp' },
        alt: 'Portrait of Matteo Keller',
        name: 'Matteo Keller',
        position: 'Forma Labs, CEO',
        project: projectsScroll2[1],
    },
    {
        text: 'Working with Plinth® felt more like collaborating with a strategic partner than hiring an agency. Thoughtful direction, refined design, and exceptional attention to every stage of the process.',
        img: { avatar: 'testimonials/avatars/3.webp', portrait: 'testimonials/portraits/3.webp' },
        alt: 'Portrait of Clara Moreau',
        name: 'Clara Moreau',
        position: 'NOVA Systems, Creative Director',
        project: projectsScroll2[2],
    },
    {
        text: 'From the initial conversation to the final delivery, Plinth® demonstrated an uncompromising commitment to quality. The experience was smooth, the craftsmanship outstanding, and the impact immediate.',
        img: { avatar: 'testimonials/avatars/4.webp', portrait: 'testimonials/portraits/4.webp' },
        alt: 'Portrait of Sofia Laurent',
        name: 'Sofia Laurent',
        position: 'Atelier North, Brand Director',
        project: projectsScroll2[3],
    },
];

export const testimonialsFull = testimonials;

export type TestimonialCardData = Testimonial & {
    clientImg: string;
    clientImgLight: string;
    clientAlt: string;
    clientWidth: number;
    clientHeight: number;
};

/** Port of `testimonialsCard2` — slider cards with dark/light client logos. */
export const testimonialsCard2: TestimonialCardData[] = testimonials.map((testimonial, index) => ({
    ...testimonial,
    clientImg: `clients/dark/${index + 1}.svg`,
    clientImgLight: `clients/light/${index + 1}.svg`,
    clientAlt: 'client logo',
    clientWidth: clients[index].width,
    clientHeight: clients[index].height,
}));

export type TestimonialCard1Data = TestimonialCardData & {
    isReversed?: boolean;
};

/** Port of `testimonialsCard1` — alternating cards on `/home-4/`. */
export const testimonialsCard1: TestimonialCard1Data[] = testimonialsCard2.map(
    (testimonial, index) => ({
        ...testimonial,
        isReversed: index % 2 === 1,
    }),
);
