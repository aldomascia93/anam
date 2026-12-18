import { routes } from '@/lib/routes';

import { general } from './general';

/** Copy for `/home-2/` (ported from `plinth-html/src/pages/home-2.astro`). */
export const home2 = {
    hero: {
        text: 'An independent creative agency for all your branding, advertising that and film needs. Style of ness we create that is entertaining that as it’s effective. Team up with us to.',
        years: '19-26©',
        linkLabel: 'View selected projects',
    },
    values: {
        subtitle: 'Our Values',
        title: `${general.nameFancy} is an independent creative agency delivering high-end branding, advertising, and film production. Driven by our signature bold style, we craft commercial campaigns that are as entertaining as they are effective.`,
        text: 'From concept to launch, we craft digital solutions that not only look exceptional but also drive results, building connections that last.',
        stats: [
            { stat: '+28%', title: 'Customer retention' },
            { stat: '+11%', title: 'Conversion rate' },
        ],
        button: {
            label: 'Ask a question',
            href: routes.contact,
        },
    },
    projects: {
        marquee: ['Selected Cases', 'Selected Cases', 'Selected Cases'],
    },
    services: {
        subtitle: 'what we do',
        title: ['Built by Solving', 'Problems,', 'Not Chasing', 'Trends.'],
        caption: ["Didn't find anything specific?", 'Learn more about our services'],
        button: {
            label: 'What We Do',
            href: routes.services,
        },
    },
    clients: {
        subtitle: 'Our clients',
        name: general.nameFancy,
        text: 'Every project we take on is designed for long-tem success.',
        years: '(2019-26©)',
    },
    video: {
        img: 'misc/7.webp',
        alt: 'alt',
        title: ['A quick look at', 'what we do best'],
    },
    about: {
        name: general.nameFancy,
        tagline: ['Designed for what', 'comes next.'],
        titleLead: 'Our work is guided by clarity:',
        titleRest: 'every interaction, animation, and detail serves a purpose, shaping digital products that feel natural, engaging, and built to last.',
        text: 'We turn ambitious ideas into thoughtful digital products. Every project is shaped through research, design, motion, and development, creating experiences that feel intuitive, communicate with clarity, and stand the test of time.',
    },
    testimonials: {
        subtitle: 'testimonials',
        title: 'Every project we take on is designed for long-term success.',
        score: '4.9',
        button: {
            label: 'Get in Touch',
            href: routes.contact,
        },
    },
    simpleScroll: {
        img: 'misc/3.webp',
        alt: 'alt',
    },
    questions: {
        subtitle: 'questions',
        year: '19-26©',
        title: "Here's what you need to consider before partnering with us.",
    },
    news: {
        subtitle: 'Latest news',
        title: 'Our News',
        text: 'Thoughts, insights, and stories from our studio and creative process.',
        button: {
            label: 'All Articles',
            href: routes.blogGrid2,
        },
    },
} as const;
