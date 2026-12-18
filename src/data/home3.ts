import { routes } from '@/lib/routes';

/** Copy for `/home-3/` (ported from `plinth-html/src/pages/home-3.astro`). */
export const home3 = {
    hero: {
        info: ['Based in Amsterdam', 'Netherlands'],
        list: ['Web design', 'Social media', 'Marketing', 'Development', 'Branding'],
        years: '19-26©',
        text: 'An independent creative agency for all your branding, advertising that and film needs. Style of ness we create that is entertaining that as it’s effective. Team up with us to.',
        button: 'Book a call',
        avatar: 'team/avatars/1.webp',
        title: ['Plinth®', 'Studio'],
    },
    about: {
        subtitle: 'About the Studio',
        title: [
            { text: 'Behind every successful launch is a', muted: true },
            { text: 'thousand deliberate decisions.' },
            { text: 'We make sure those decisions', muted: true },
            { text: 'lead to stronger brands, better experiences, and measurable results.' },
        ],
        text: 'Today, we work with ambitious brands across design, branding, and digital — keeping the team small, the ideas sharp, and the work worth remembering.',
        images: {
            first: { src: 'misc/4.webp', alt: '' },
            second: { src: 'misc/6.webp', alt: '' },
        },
    },
    services: {
        title: ['Things We', 'Good At'],
        count: '(5)',
        text: {
            lead: 'We turn ideas into',
            highlight: 'clear, distinctive digital experiences',
            tail: 'through strategy, design, and technology.',
        },
    },
    works: {
        title: 'How It Works',
        text: 'A clear, collaborative process that turns early ideas into purposeful work built to make an impact.',
        steps: [
            'Start with curiosity',
            'Turn thoughts into form',
            'Create energy in every frame',
            'Make it matter',
        ],
    },
    image: { src: 'misc/5.webp', alt: 'alt' },
    news: {
        years: '19-26©',
        title: 'Our News',
        text: 'Thoughts, insights, and stories from our studio.',
        button: {
            label: 'All Articles',
            href: routes.blogGrid2,
        },
    },
    cta: {
        subtitle: 'Is your big idea ready to go wild?',
        title: 'Make something that matters.',
        button: {
            label: 'Get in touch',
            href: routes.contact,
        },
    },
} as const;
