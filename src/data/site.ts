/**
 * Shared site chrome copy and links.
 *
 * Page-specific copy lives next to its page data (`home1.ts`, …). This module holds
 * strings that appear on every page: header, menu, footer and reusable section labels.
 */

import { routes } from '@/lib/routes';

export type SocialLink = {
    label: string;
    href: string;
};

export const socialLinks: SocialLink[] = [
    { label: 'X (Twitter)', href: 'https://x.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Dribbble', href: 'https://dribbble.com/' },
    { label: 'Behance', href: 'https://www.behance.net/' },
];

export type CopySegment = {
    text: string;
    medium?: boolean;
};

export const siteCopy = {
    a11y: {
        skipToContent: 'Vai al contenuto',
        mainMenu: 'Menu principale',
        themeToggle: 'Attiva/disattiva tema scuro',
        playVideo: 'Riproduci video',
    },
    header: {
        work: 'Spettacoli',
        contact: 'Contattaci',
        menu: 'Menu',
        localTime: 'Ora locale',
        localTimeInitial: '01:28 PM',
    },
    nav: {
        back: 'Indietro',
    },
    menu: {
        details: 'Info accademia',
        studio: 'Anam',
    },
    footer: {
        intro: [
            { text: 'We help businesses find their voice and shape how they’re seen. Through ' },
            { text: 'brand strategy', medium: true },
            { text: ', visual systems, and brand ' },
            { text: 'identity design', medium: true },
            { text: ', thoughtful and distinctive.' },
        ] as CopySegment[],
        copyright: '(19-26©)',
        handcrafted: 'Handcrafted by Michael Masterov',
        rights: '2026 © Plinth. all rights reserved.',
        wordmark: 'Plinth',
    },
    /** Port of `global/Footer2.astro` (home-5, home-7). */
    footer2: {
        title: ["Let's build something", 'people remember.'],
        text: 'From global tech companies to growing startups.',
        talk: "Let's talk",
        email: 'hello@vincent.com',
        handcrafted: ['Handcrafted by', 'Michael Masterov'],
        wordmark: 'V — H',
        rights: ['2026 © Plinth.', 'all rights reserved.'],
    },
    cta: {
        subtitle: 'What we believe',
        title: 'How can we help you innovate?',
        button: 'Get a quote',
        text: "Whether you're launching a new brand or redefining an existing one, we create thoughtful digital experiences designed to perform, inspire, and endure.",
        stats: [
            { stat: '+28%', title: 'Customer retention' },
            { stat: '+11%', title: 'Conversion rate' },
        ],
    },
    /**
     * `QuoteCta` in Astro ignores its `img`/`title` props and hardcodes `team[5]`.
     * The P5 decision keeps that output and moves the values here.
     */
    quoteCta: {
        img: 'team/avatars/6.webp',
        alt: 'Portrait of Amelia Roth',
        title: ['Got more questions?', 'Chat with Amelia.'],
        button: {
            label: 'Ask a question',
            href: routes.contact,
        },
    },
    /**
     * `HelpCta` hardcodes `team[5]` and its text in Astro (the `home-6` call
     * passes values the block ignores). The P5 decision keeps that output.
     */
    helpCta: {
        img: 'team/avatars/6.webp',
        alt: 'Portrait of Amelia Roth',
        text: 'Got more questions? Chat with Amelia.',
    },
    process: {
        subtitle: 'Our process',
        title: 'Turning transient ideas into unforgettable digital presence.',
    },
    pricing: {
        subtitle: 'simple pricing',
        title: 'Pricing.',
        brand: 'PLINTH®',
        toggleName: 'pricingOption',
        options: ['Per Project', 'Monthly'],
    },
    services: {
        subtitle: 'What we can help with',
        cta: 'All services',
        /** Shared by the `ServicesAccordion` section (home-5, home-8). */
        expertiseSubtitle: 'Areas of Expertise',
        expertiseLead: 'I combine ',
        expertiseHighlight: 'timeless design principles with cutting-edge technology',
        expertiseTail: ' to craft award-winning websites that resonate with a global audience.',
    },
    /** Copy of the reusable `sections/common/FaqInner` block (pricing, team, contact). */
    faqInner: {
        label: 'Ready to start?',
        title: "Have a project in mind? Let's talk about it.",
        text: "Timelines depend on the project's complexity.",
        button: 'Start a project',
        heading: 'Frequently Asked Questions',
    },
    testimonials: {
        title: 'Client testimonials',
        previous: 'Previous testimonial',
        next: 'Next testimonial',
    },
    statCounter: {
        previous: 'Previous statistic',
        next: 'Next statistic',
    },
    video: {
        brand: 'Plinth',
        duration: '9 min watch',
        playerLabel: 'Video player',
        close: 'Close',
    },
    marquee: ['Creative studio', 'Bleeding edge', 'Plinth'],
    simpleScroll: {
        lines: ['Let’s Create Something', 'That Matters.'],
        button: {
            label: 'Connect',
            href: routes.contact,
        },
    },
    contactForm: {
        servicesLabel: 'Services',
        services: [
            'Security',
            'Post launch support',
            'Motion design',
            'Development',
            'Positional branding',
            'interface design',
        ],
        name: 'Name',
        namePlaceholder: 'Gvendoline Pensilvania',
        email: 'Email',
        emailPlaceholder: 'gwenPens@gmail.com',
        details: 'Project details',
        detailsPlaceholder: 'Sup my man...',
        submit: 'Submit',
        privacy: {
            lead: 'By sending a message you agree',
            linkLabel: 'Privacy terms',
            tail: '.',
            href: '#',
        },
    },
    notFound: {
        label: 'Nothing here',
        title: 'Page not Found',
        text: 'The link you followed doesn’t lead anywhere. But we can help you find what you need.',
        button: 'Back to Homepage',
    },
    error: {
        label: 'Something went wrong',
        title: 'Unexpected error',
        text: 'The page could not be rendered. Try again, or return to the homepage.',
        retry: 'Try again',
        button: 'Back to home',
    },
    reviews: {
        score: '4.9',
        outOf: '/5',
        trustedBy: 'Trusted by',
        clients: '50+ clients',
    },
} as const;
