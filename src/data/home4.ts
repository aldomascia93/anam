import { routes } from '@/lib/routes';

import { general } from './general';

/** Copy for `/home-4/` (ported from `plinth-html/src/pages/home-4.astro`). */
export const home4 = {
    hero: {
        video: 'videos/1.mp4',
        list: ['Web design', 'Social media', 'Marketing', 'Development', 'Branding'],
        title: ['A Creative', 'Studio', 'Built to Shape', 'Distinction.'],
        text: 'We build bold brands, digital products and experiences with a clear point of view. Thoughtful in strategy, obsessive in craft, and always pushing for work that feels impossible to ignore.',
        button: 'Book a call',
        avatar: {
            src: 'team/avatars/1.webp',
            alt: 'Portrait of a team member',
        },
        info: ['Based in Amsterdam', 'Netherlands'],
    },
    clients: {
        subtitle: 'Our clients',
        years: '(2019-26©)',
    },
    values: {
        subtitle: 'Our Values',
        heading:
            'Combining experience with a constant desire to explore, we create brands, digital experiences, and visual systems designed to grow with the world around them.',
        quote:
            '“The strongest ideas are often the simplest ones, our job is knowing what to leave out.”',
        text: 'From concept to launch, we craft digital solutions that not only look exceptional but also drive results, building connections that last.',
    },
    projects: {
        title: 'View All Projects',
        count: '(12)',
        href: routes.projectsGridList,
        linkLabel: 'View all projects',
    },
    services: {
        subtitle: 'What we bring',
        title: 'Our Expertise',
        textLead: 'Built around your goals, shaped with intention, and made to work.',
        text: 'Each service comes with a clear scope and price from the start.',
        button: {
            label: 'All services',
            href: routes.services,
        },
    },
    testimonials: {
        subtitle: 'Testimonials',
        title: 'Clients.',
        button: {
            label: 'Get a Quote',
            href: routes.contact,
        },
    },
    process: {
        subtitle: 'Our process',
        title: 'The Process',
        textLead: 'No handoffs, no gaps, nothing lost along the way.',
        textHighlight: 'One team, one process, one direction.',
    },
    image: {
        first: { src: 'misc/3.webp', alt: 'alt' },
        second: { src: 'misc/2.webp', alt: 'alt' },
        third: { src: 'misc/5.webp', alt: 'alt' },
    },
    cta: {
        est: 'est. 2019',
        caption:
            'Reach out anytime. We’re happy to answer any questions before you commit to working together.',
        image: { src: 'misc/7.webp', alt: 'alt' },
        brand: general.nameFancy,
        title: [
            { text: 'Behind every successful launch is a' },
            { text: 'thousand deliberate decisions.', highlight: true },
            { text: 'We make sure those decisions' },
            {
                text: 'lead to stronger brands, better experiences, and measurable results.',
                highlight: true,
            },
        ],
    },
    pricing: {
        subtitle: 'Pricing',
        title: 'Simple Pricing',
        toggleName: 'pricing',
        options: ['Monthly', 'Per Project'],
        includedLabel: "What's included:",
    },
    faq: {
        subtitle: 'Frequently asked questions',
        title: ['Got Any', 'Questions?'],
        text: 'Here’s what you need to consider before partnering with us.',
        quote: '“Great work starts with clear communication, our job is keeping things moving.”',
        button: {
            label: 'Ask a Question',
            href: routes.contact,
        },
    },
    simpleScroll: {
        video: 'videos/4.mp4',
        button: {
            label: 'Connect',
            href: routes.contact,
        },
    },
    news: {
        subtitle: 'Latest news',
        title: 'Our News',
        text: 'Thoughts, insights, and stories from our studio and creative process.',
        button: {
            label: 'All Articles',
            href: routes.blogList,
        },
    },
    contact: {
        heading: 'Let’s make it happen',
        text: 'Tell us about your project, whether it’s a website, app or branding.',
        // The reference `QuoteCta` ignores its props and hardcodes team[5]
        // (Amelia Roth); the shared block reads from `siteCopy.quoteCta`.
        details: {
            email: 'hello@plinth.design',
            phone: '+31 20 555 0192',
            address: ['Keizersgracht 424,', '1016 EK Amsterdam, Netherlands'],
        },
    },
} as const;
