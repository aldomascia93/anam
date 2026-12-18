import { routes } from '@/lib/routes';

/** Copy for `/home-6/` (ported from `plinth-html/src/pages/home-6.astro`). */
export const home6 = {
    hero: {
        location: ['Based in Amsterdam', 'Netherlands'],
        years: '19-26©',
        titleMain: ['Plinth®', 'Studio'],
        titleLines: ['Building', 'brands', 'with', 'clear', 'meaning & strategy', 'for growth.'],
    },
    process: {
        label: 'Our process',
        heading: 'Turning transient ideas into unforgettable digital presence.',
    },
    values: {
        label: 'Our Values',
        caption: 'Few words from our team',
        quote: '“The strongest ideas are often the simplest ones, our job is knowing what to leave out.”',
    },
    squad: {
        label: 'The squad',
        title: 'Meet the Team',
        text: 'See how our team combines creativity, technology, and strategy to build powerful digital solutions.',
    },
    connect: {
        title: ["Let's make it", 'happen'],
        text: 'Tell us about your project, whether it’s a website, app or branding.',
        button: {
            label: 'Ask a Question',
            href: routes.contact,
        },
    },
} as const;
