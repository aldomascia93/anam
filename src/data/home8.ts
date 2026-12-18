/** Copy for `/home-8/` (ported from `plinth-html/src/pages/home-8.astro` and `sections/hero/Hero8.astro`). */

import { routes } from '@/lib/routes';

export const home8 = {
    hero: {
        title: ['We Build Bold Identities', 'for Modern Brands.'],
        text: 'An independent creative agency for all your branding, advertising that and film needs. Style of ness we create that is entertaining that as it’s effective. Team up with us to.',
        buttons: [
            { label: 'Our projects', href: routes.projectsGridList },
            { label: 'Get in Touch', href: routes.contact },
        ],
        location: ['Based in Amsterdam', 'Netherlands'],
        years: '19-26©',
        video: 'videos/bg.mp4',
    },
    intro: {
        title: 'Building brands with clear meaning & strategy',
        counter: '(24)',
    },
    projects: {
        count: '12',
        all: 'View All Projects',
        href: routes.projectsGridListMarquee,
    },
    services: {
        /** The reference prints the same label above every service block. */
        label: 'Software Development',
        related: 'Related Projects',
    },
    values: {
        subtitle: 'Our Values',
        title: 'Every project we take on is designed for long-term success.',
    },
    news: {
        subtitle: 'Latest Insights',
        title: 'Our News',
        button: {
            label: 'All Articles',
            href: routes.blogGrid1,
        },
    },
} as const;
