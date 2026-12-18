/** Port of `plinth-html/src/pages/about-us.astro` (page copy and inline lists). */

export type AboutStat = {
    title: string;
    text: string;
};

export type AboutAward = {
    year: number;
    organization: string;
    award: string;
    project: string;
};

export const about = {
    hero: {
        title: 'The Studio Behind the Momentum.',
        text: "We are not vendors. We're an extension of your team, across brand and web.",
        images: {
            first: { src: 'misc/6.webp', alt: 'alt' },
            second: { src: 'misc/3.webp', alt: 'alt' },
        },
    },
    stats: [
        {
            title: '28+',
            text: 'Digital projects for founder-led brands, creative teams, and ambitious companies',
        },
        {
            title: '7',
            text: 'Years of experience across independent studios, startups, and global brands',
        },
        {
            title: '14',
            text: 'Brands shaped through strategy, identity, digital design, and development',
        },
    ] satisfies AboutStat[],
    studio: {
        title: 'It started with a simple idea: make things better than they need to be. A few projects, a lot of experiments, and a growing obsession with the details eventually turned into an independent creative studio.',
        text: 'Today, we work with ambitious brands across design, branding, and digital — keeping the team small, the ideas sharp, and the work worth remembering.',
    },
    team: {
        subtitle: 'The people behind',
        title: 'Meet the Team',
        text: 'Check out our job openings or just say hi.',
        button: 'Get in Touch',
    },
    awards: {
        subtitle: 'Recognition',
        title: 'Awards.',
        years: '19-26',
        count: '(7)',
        /** The reference renders only the first seven rows. */
        items: [
            {
                year: 2026,
                organization: 'Awwwards',
                award: 'Site of the Day',
                project: 'Gallige Show',
            },
            {
                year: 2026,
                organization: 'CSS Design Awards',
                award: 'Special Kudos',
                project: 'Zinut Lekler',
            },
            {
                year: 2026,
                organization: 'Awwwards',
                award: 'Honorable Mention',
                project: 'Simplific',
            },
            {
                year: 2025,
                organization: 'Awwwards',
                award: 'Site of the Day',
                project: 'Jaddame Plith',
            },
            {
                year: 2025,
                organization: 'CSS Design Awards',
                award: 'Website of the Day',
                project: 'Barrowed Reality',
            },
            {
                year: 2025,
                organization: 'Awwwards',
                award: 'Honorable Mention',
                project: 'Senegal Onyx',
            },
            {
                year: 2024,
                organization: 'CSS Design Awards',
                award: 'Special Kudos',
                project: 'Aquatic Sandstorm',
            },
            {
                year: 2024,
                organization: 'Awwwards',
                award: 'Honorable Mention',
                project: 'Enediyne Quebec',
            },
        ] satisfies AboutAward[],
    },
} as const;
