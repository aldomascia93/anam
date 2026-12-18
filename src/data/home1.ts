import { routes } from '@/lib/routes';

import { general } from './general';

/** Copy for `/home-1/` (ported from `plinth-html/src/pages/home-1.astro`). */
export const home1 = {
    hero: {
        bgVideo: 'videos/bg.mp4',
        video: 'videos/1.mp4',
        location: 'Amsterdam, EST 2019©',
        years: '19-26©',
        text: 'We craft brands, products and experiences that hit harder, work smarter and connect deeper. With heart, with craft, and with a team that’s all in or not at all.',
        cta: 'Book a call',
        playLabel: 'Play showreel',
        avatar: {
            src: 'team/avatars/1.webp',
            alt: 'Portrait of a team member',
        },
        title: {
            sr: 'Studio Plinth',
            first: 'Studio',
            second: 'Plinth',
            mark: '®',
        },
    },
    projects: {
        count: '(12)',
        title: 'View All Projects',
        href: routes.projectsGridCols2,
        linkLabel: 'View all projects',
    },
    about: {
        years: '19-26©',
        title: `${general.nameFancy} helps ambitious brands grow through thoughtful design, strategic thinking, and memorable digital experiences.`,
        text: 'We partner with ambitious companies to create distinctive brands, digital products, and experiences that resonate with modern audiences.',
        button: {
            label: 'Learn more about us',
            href: routes.aboutUs,
        },
    },
    image: {
        src: 'misc/5.webp',
        alt: 'Plinth studio workspace',
    },
    clients: {
        subtitle: 'Our clients',
        name: 'PLINTH®',
        text: 'Every project we take on is designed for long-term success.',
        years: '(2019-26©)',
    },
    video: {
        img: 'misc/6.webp',
        alt: 'Plinth showreel preview',
        title: ['A quick look at', 'what we do best'],
    },
    values: {
        subtitle: 'Our Values',
        title: 'Few words from our team',
    },
    insights: {
        subtitle: 'Latest Insights',
        title: 'Our News',
        button: {
            label: 'All Articles',
            href: routes.blogGrid1,
        },
    },
    simpleScroll: {
        video: 'videos/4.mp4',
        title: ['Let’s Create Something', 'That Matters.'],
        button: {
            label: 'Connect',
            href: routes.contact,
        },
    },
} as const;
