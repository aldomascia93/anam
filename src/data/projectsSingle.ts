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
} as const;
