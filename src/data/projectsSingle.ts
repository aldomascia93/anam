/** Port of the inline copy in `plinth-html/src/pages/projects-single-1/2.astro`. */

export const projectSingleLabels = {
    timeline: 'Timeline',
    client: 'Client',
    year: 'Year',
    date: 'Date',
    overview: ['Project', 'Overview'],
    solution: 'The Solution',
    nextProject: 'Next Project',
} as const;

export const projectsSingleCopy = {
    one: {
        timeline: '4 weeks',
        overviewTitle: 'Where architecture meets visual expression.',
        overviewText: [
            'Gallige Show is a contemporary architecture studio with a strong focus on precision, materiality, and visual expression. They needed a digital identity that could communicate the character of their work while giving their projects enough space to speak for themselves.',
            'We developed a complete visual direction and exhibition platform built around a restrained identity, bold typography, and an editorial approach to presenting architectural work.',
        ],
        solution: 'A visual system built to give every project room to breathe, combining architectural precision with an expressive digital language that feels considered, distinctive, and unmistakably contemporary.',
        quote: {
            text: '“We wanted a digital presence as considered as the spaces we design. They understood that from the beginning and translated it into something truly representative of our work.”',
            author: 'Elena Hart',
            role: 'Gridline Inc, Creative Director',
        },
        assets: {
            base: 'projectsSingle/gallige-show/',
            wide: 'wide-1.webp',
            grid1: ['grid-1-1.webp', 'grid-1-2.webp'],
            grid2: ['grid-2-1.webp', 'grid-2-2.webp', 'grid-2-3.webp', 'grid-2-4.webp'],
            video: 'videos/8.mp4',
        },
    },
    two: {
        timeline: '2 weeks',
        overviewTitle: 'Turning complexity into a product people can understand.',
        overviewText: [
            'Simplific came to us with a product built around complex workflows, dense information, and multiple user journeys. While the platform was powerful, its interface made everyday tasks feel harder than they needed to be. Our goal was to create a clearer product experience without stripping away the depth that made the platform valuable.',
            'We rethought the interface from the ground up, creating a scalable design system that brings structure to complex workflows and gives every part of the product a consistent visual language.',
        ],
        solution: 'We redesigned Simplific around a clear hierarchy of information, intuitive navigation, and flexible interface patterns. Instead of treating each workflow as a separate experience, we built a unified system of components and interactions that could scale across the entire platform.',
        quote: {
            text: '“They took the time to understand where we were going, then built a visual language that felt unmistakably ours.”',
            author: 'Daniel Mercer',
            role: 'Novera Systems, Head of Product',
        },
        assets: {
            base: 'projectsSingle/simplific/',
            wide: 'wide-1.webp',
            grid1: ['grid-1-1.webp', 'grid-1-2.webp'],
            phones: ['phone-1-1.webp', 'phone-1-2.webp'],
            bg1: 'bg-1.webp',
            bg2: 'bg-2.webp',
            video1: 'videos/6.mp4',
            video2: 'videos/8.mp4',
        },
    },
} as const;
