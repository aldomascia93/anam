/** Port of `plinth-html/src/data/services.js` (home-1 + accordion variants). */

import type { AccordionItemData } from './accordion';
import { projectsBase, type Project } from './projects';

export type ServiceBig = {
    img: string;
    alt: string;
    title: string;
    text: string;
    tags: string[];
};

export const servicesBig: ServiceBig[] = [
    {
        img: 'misc/4.webp',
        alt: 'Brand Strategy',
        title: 'Brand Strategy',
        text: 'We define positioning, messaging, and strategic direction to build brands with clarity, purpose, and long-term impact.',
        tags: [
            'Brand Strategy',
            'Brand Positioning',
            'Market Research',
            'Brand Messaging',
            'Naming',
            'Creative Direction',
            'Visual Strategy',
            'Brand Guidelines',
        ],
    },
    {
        img: 'misc/5.webp',
        alt: 'Visual Identity',
        title: 'Visual Identity',
        text: 'We create distinctive visual identities that express your brand through thoughtful typography, color, and design systems.',
        tags: [
            'Logo Design',
            'Visual Identity',
            'Typography',
            'Color Systems',
            'Art Direction',
            'Brand Assets',
            'Editorial Design',
            'Design Systems',
        ],
    },
    {
        img: 'misc/7.webp',
        alt: 'Website Design',
        title: 'Website Design',
        text: 'We design intuitive digital experiences that balance bold aesthetics with usability across every screen and interaction.',
        tags: [
            'UI Design',
            'UX Design',
            'Wireframing',
            'Prototyping',
            'Responsive Design',
            'Interaction Design',
            'Information Architecture',
            'Design Systems',
        ],
    },
    {
        img: 'misc/3.webp',
        alt: 'Web Development',
        title: 'Web Development',
        text: 'We build fast, scalable websites with modern technologies, refined motion, and uncompromising attention to performance.',
        tags: [
            'Frontend Development',
            'Creative Development',
            'CMS Integration',
            'Animation & Interaction',
            'Performance Optimization',
            'Technical Architecture',
            'Accessibility',
            'Maintenance',
        ],
    },
];

export type ServiceAccordion = {
    img: string;
    alt: string;
    title: string;
    text: string;
    tags: string[];
    relatedProjects: Project[];
};

export type ServicePersonal = {
    title: string;
    text: string;
    tags: string[];
};

/** Port of `servicesPersonal` — the capabilities list on `/home-7/`. */
export const servicesPersonal: ServicePersonal[] = [
    {
        title: 'Web Design',
        text: 'I design clear, modern websites that balance strong visuals with a thoughtful user experience. From structure and UX to the final visual details, every part is designed with purpose.',
        tags: [
            'UX & UI Design',
            'Web Design',
            'Art Direction',
            'Prototyping',
            'Design Systems',
        ],
    },
    {
        title: 'Development',
        text: 'I build fast, responsive websites with clean code and smooth interactions. Every project is built to feel polished, perform well, and stay easy to maintain.',
        tags: [
            'Frontend Development',
            'Creative Development',
            'CMS Integration',
            'Animation',
            'Performance',
        ],
    },
    {
        title: 'Branding',
        text: 'I create simple, distinctive identities that give brands a clear visual direction. From typography and color to the details that make everything feel consistent.',
        tags: ['Visual Identity', 'Art Direction', 'Typography', 'Color Systems', 'Brand Guidelines'],
    },
];

export type ServicePage = {
    img: string;
    alt: string;
    title: string;
    text: string;
    list: string[];
    accordion: AccordionItemData[];
    /** Indices into `projectsBase`, exactly like the Astro data. */
    relatedProjects: number[];
};

/** Port of `servicesPage` — the numbered service blocks on `/home-8/`. */
export const servicesPage: ServicePage[] = [
    {
        img: 'misc/1.webp',
        alt: 'Design team working on a digital product',
        title: 'Positional Design & Strategy',
        text: 'We turn complex ideas into clear digital experiences. From research and UX to visual systems and interaction design, we create products that are purposeful, intuitive, and built to perform.',
        list: [
            'UX & UI Design',
            'Design Systems',
            'Art Direction',
            'Interaction Design',
            'Prototyping',
        ],
        accordion: [
            {
                title: 'Discover the opportunity',
                text: 'We start by understanding your business, audience, goals, and competitive landscape. This gives us the context needed to define the right direction before moving into design.',
            },
            {
                title: 'Shape the experience',
                text: 'We translate research and strategy into user flows, wireframes, and prototypes. Every decision is focused on making the experience clearer, more intuitive, and more engaging.',
            },
            {
                title: 'Build the visual system',
                text: 'Once the foundation is right, we develop the visual language, interaction patterns, and design system that bring the experience to life across every touchpoint.',
            },
            {
                title: 'Refine every detail',
                text: 'We test, iterate, and polish the experience until every interaction feels intentional. The final result is a system that is both visually distinctive and easy to scale.',
            },
        ],
        relatedProjects: [0, 2],
    },
    {
        img: 'misc/2.webp',
        alt: 'Developer working on a website',
        title: 'High-performance Development',
        text: 'We build fast, flexible digital experiences with clean code and thoughtful interactions. From marketing websites to complex platforms, every build is engineered for performance and long-term growth.',
        list: [
            'Frontend Development',
            'Creative Development',
            'CMS Integration',
            'Animation & Interaction',
            'Performance Optimization',
        ],
        accordion: [
            {
                title: 'Define the foundation',
                text: 'We translate the approved designs into a technical architecture that balances performance, flexibility, and maintainability. The goal is to create a solid foundation that can evolve with your business.',
            },
            {
                title: 'Bring the design to life',
                text: 'Our developers turn static designs into responsive, interactive experiences. We pay close attention to typography, motion, transitions, and the small details that make a digital product feel polished.',
            },
            {
                title: 'Optimize the experience',
                text: 'We test across devices, browsers, and connection speeds to remove unnecessary friction. Performance, accessibility, responsive behavior, and code quality are refined throughout the process.',
            },
            {
                title: 'Launch with confidence',
                text: 'Before launch, we run a final round of testing and quality checks. Once everything is ready, we deploy the experience and make sure the team has everything needed to manage it going forward.',
            },
        ],
        relatedProjects: [1, 3],
    },
    {
        img: 'misc/3.webp',
        alt: 'Brand identity presentation',
        title: 'Brand Identity',
        text: 'We create distinctive identities that give ambitious brands a clear point of view. From positioning and art direction to typography and visual systems, we build brands designed to be remembered.',
        list: [
            'Brand Strategy',
            'Visual Identity',
            'Art Direction',
            'Typography & Color',
            'Brand Guidelines',
        ],
        accordion: [
            {
                title: 'Find the point of view',
                text: 'We immerse ourselves in your business, audience, and category to understand what makes the brand meaningful. Together, we define the positioning and ideas that will guide the identity.',
            },
            {
                title: 'Create the visual language',
                text: 'We explore concepts through typography, color, imagery, composition, and art direction. The strongest idea becomes the foundation for a distinctive and recognizable identity.',
            },
            {
                title: 'Build the identity system',
                text: 'We turn the core idea into a flexible visual system that works across digital and physical touchpoints. Every element is designed to feel connected while remaining adaptable.',
            },
            {
                title: 'Prepare for what comes next',
                text: 'We document the identity in clear guidelines and practical assets so your team can confidently use and evolve the brand long after the project is complete.',
            },
        ],
        relatedProjects: [0, 4],
    },
];

/** Port of `services1` — the accordion list on `/home-2/`. */
export const services1: ServiceAccordion[] = [
    {
        img: 'misc/4.webp',
        alt: 'Abstract branding composition',
        title: 'Brand Strategy & Visual Identity',
        text: 'We translate your core concept into a distinctive visual language with uncompromising aesthetics.',
        tags: ['Brand Strategy', 'Creative Direction', 'Visual Identity', 'Brand Guidelines', 'Positioning'],
        relatedProjects: [projectsBase[0], projectsBase[1]],
    },
    {
        img: 'misc/3.webp',
        alt: 'Immersive digital interface',
        title: 'Immersive Digital Experience',
        text: 'We craft high-end web interfaces where bold creative vision meets seamless digital experience.',
        tags: ['UI Design', 'UX Design', 'Interaction Design', 'Prototyping'],
        relatedProjects: [projectsBase[2], projectsBase[3]],
    },
    {
        img: 'misc/5.webp',
        alt: 'Creative development interface',
        title: 'High-Performance Development',
        text: 'We turn creative concepts into lightning-fast digital realities optimized for flawless execution.',
        tags: ['Frontend Development', 'Creative Development', 'Performance', 'Technical Architecture'],
        relatedProjects: [projectsBase[0], projectsBase[2]],
    },
    {
        img: 'misc/6.webp',
        alt: 'Motion design interface',
        title: 'Creative Motion & Interaction',
        text: 'We bring static interfaces to life through seamless motion and responsive environments.',
        tags: ['Motion Design', 'Micro-Interactions', 'Transitions', 'Interaction Design'],
        relatedProjects: [projectsBase[3], projectsBase[1]],
    },
];
