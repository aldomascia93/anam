/** Copy for `/home-7/` (ported from `plinth-html/src/pages/home-7.astro`). */
export const home7 = {
    hero: {
        titleFirst: 'V',
        titleSecond: 'H',
        years: '19-26©',
        location: 'New York, US',
        timezone: 'America/New_York',
        localTimeInitial: '01:28 PM',
        availability: 'Available October 2026',
        video: 'videos/bg.mp4',
    },
    intro: {
        lead: 'Creative developer crafting digital experiences through design, motion, and code.',
        second: 'Focused on building expressive websites that connect brands with people.',
    },
    about: {
        text: 'My goal is to create digital experiences that feel simple, considered, and memorable. I help ambitious brands turn ideas into work that people remember.',
        experienceTitle: 'Experience',
    },
    image: { src: 'misc/5.webp', alt: 'alt' },
    experience: [
        {
            company: 'Northstar Studio',
            role: 'Senior Product Designer',
            year: '2024 - Present',
        },
        {
            company: 'Lumen Digital',
            role: 'Design Engineer',
            year: '2023 - 2024',
        },
        {
            company: 'Fieldwork',
            role: 'Frontend Developer',
            year: '2021 - 2023',
        },
        {
            company: 'Studio North',
            role: 'Web Designer',
            year: '2019 - 2021',
        },
    ],
    testimonial: {
        title: ['Featured', 'Testimonial'],
        text: '“Vincent did an amazing job bringing our website to life. He turned our initial mockups into a polished, modern site and made the whole process feel clear and effortless.”',
        author: 'Henry Walsh',
    },
    capabilities: {
        title: 'Capabilities.',
        label: 'Subservices',
    },
    process: {
        title: ['Collaboration', 'Process.'],
        items: [
            {
                title: 'Discover',
                text: 'Understanding the project, its goals, audience, and the direction needed to move forward.',
            },
            {
                title: 'Design',
                text: 'Exploring layouts, visual ideas, and interactions to shape a clear and engaging experience.',
            },
            {
                title: 'Build',
                text: 'Bringing the design to life with clean code, responsive layouts, and thoughtful details.',
            },
            {
                title: 'Refine',
                text: 'Polishing the details, improving interactions, and making sure everything feels right across devices.',
            },
            {
                title: 'Launch',
                text: 'Preparing the final project for launch and making sure everything is ready to perform in the real world.',
            },
        ],
    },
} as const;
