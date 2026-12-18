/** Port of `plinth-html/src/data/projects.js` (base list; layout variants live in pages). */

import { routes } from '@/lib/routes';
import type { RoutePath } from '@/lib/routes';

export type Project = {
    url: RoutePath;
    img: { wide: string; portrait: string };
    alt: string;
    title: string;
    year: number;
    date: string;
    timeline: string;
    client: string;
    text: string;
    shortText: string;
    tags: string[];
};

export const projectsBase: Project[] = [
    {
        url: routes.projectsSingle1,
        img: { wide: 'projects/wide/1.webp', portrait: 'projects/portraits/1.webp' },
        alt: 'Gallige Show — architecture portfolio preview',
        title: 'Gallige Show',
        year: 2026,
        date: 'August 2026',
        timeline: '3 weeks',
        client: 'Gridline inc.',
        text: 'A digital identity and exhibition platform created for a contemporary architecture studio. We developed a visual system that balances precision, simplicity, and bold storytelling.',
        shortText: 'Digital identity for modern architecture.',
        tags: ['Architecture', 'Digital Identity', 'Art Direction', 'Web Design'],
    },
    {
        url: routes.projectsSingle2,
        img: { wide: 'projects/wide/2.webp', portrait: 'projects/portraits/2.webp' },
        alt: 'Zinut Lekler — fashion identity preview',
        title: 'Zinut Lekler',
        year: 2026,
        date: 'August 2026',
        timeline: '4 weeks',
        client: 'Maison Veyra',
        text: 'A bold visual identity and campaign website built for a forward-thinking fashion label. The experience blends editorial layouts with dynamic motion design.',
        shortText: 'Fashion identity with editorial direction.',
        tags: ['Fashion', 'Brand Identity', 'Campaign', 'Digital Experience'],
    },
    {
        url: routes.projectsSingle2,
        img: { wide: 'projects/wide/3.webp', portrait: 'projects/portraits/3.webp' },
        alt: 'Simplific — SaaS interface preview',
        title: 'Simplific',
        year: 2026,
        date: 'May 2026',
        timeline: '2 weeks',
        client: 'Novera Systems',
        text: 'A clean and intuitive SaaS interface designed to simplify complex workflows. We created a scalable product system with usability at its core.',
        shortText: 'Intuitive SaaS interface built for simplicity.',
        tags: ['SaaS', 'Product Design', 'UI/UX', 'Digital Product'],
    },
    {
        url: routes.projectsSingle1,
        img: { wide: 'projects/wide/4.webp', portrait: 'projects/portraits/4.webp' },
        alt: 'Jaddame Plith — creative portfolio preview',
        title: 'Jaddame Plith',
        year: 2025,
        date: 'March 2025',
        timeline: '3 weeks',
        client: 'Atelier North',
        text: 'A modern portfolio platform designed for a creative studio. We focused on expressive typography, smooth interactions, and a seamless browsing experience.',
        shortText: 'Creative portfolio with immersive interactions.',
        tags: ['Creative Studio', 'Portfolio', 'Web Design', 'Interactive'],
    },
    {
        url: routes.projectsSingle1,
        img: { wide: 'projects/wide/5.webp', portrait: 'projects/portraits/5.webp' },
        alt: 'Aquatic Sandstorm — experimental digital experience preview',
        title: 'Aquatic Sandstorm',
        year: 2025,
        date: 'February 2025',
        timeline: '2 weeks',
        client: 'Tidal Works',
        text: 'An experimental digital experience exploring the connection between nature and technology through immersive visuals and interactive storytelling.',
        shortText: 'Experimental experience blending nature and technology.',
        tags: ['Experimental', 'Digital Experience', 'Interactive', 'Technology'],
    },
    {
        url: routes.projectsSingle2,
        img: { wide: 'projects/wide/6.webp', portrait: 'projects/portraits/6.webp' },
        alt: 'Zane Gallery — cinematic digital art preview',
        title: 'Zane Gallery',
        year: 2025,
        date: 'February 2025',
        timeline: '4 weeks',
        client: 'Lucent Arts',
        text: 'A cinematic web experience created for a digital art project. The interface combines atmospheric visuals, motion, and unconventional navigation patterns.',
        shortText: 'Cinematic digital experience for creative storytelling.',
        tags: ['Digital Art', 'Creative Direction', 'Web Experience', 'Motion'],
    },
];

export type AsymmetricProject = Project & {
    /** Grid placement for the asymmetric section. */
    grid: string;
    /** Aspect-ratio class for the image parallax wrapper. */
    imgClass: string;
    /** Client logo and video preview shown on hover. */
    logo?: string;
    logoAlt?: string;
    /** Intrinsic size of the SVG logo, used by `next/image`. */
    logoWidth?: number;
    logoHeight?: number;
    videoPreview?: string;
};

/** Port of `projectsAsymetricGrid` from the Astro data layer. */
export const projectsAsymetricGrid: AsymmetricProject[] = [
    {
        ...projectsBase[0],
        grid: 'col-span-full md:col-span-6 lg:col-[4/span_7]',
        imgClass: 'aspect-2/3 lg:aspect-3/2',
        logo: 'clients/flat/1.svg',
        logoAlt: 'Client logo',
        logoWidth: 182,
        logoHeight: 40,
        videoPreview: 'videos/5.mp4',
    },
    {
        ...projectsBase[1],
        grid: 'col-span-full md:col-span-6 lg:col-[1/span_4] lg:pr-10 self-center',
        imgClass: 'aspect-2/3 lg:aspect-5/6',
        logo: 'clients/flat/2.svg',
        logoAlt: 'Client logo',
        logoWidth: 149,
        logoHeight: 40,
        videoPreview: 'videos/2.mp4',
    },
    {
        ...projectsBase[2],
        grid: 'col-span-full md:col-span-6 lg:col-[7/-1] lg:mt-50',
        imgClass: 'aspect-2/3 lg:aspect-8/10',
        logo: 'clients/flat/3.svg',
        logoAlt: 'Client logo',
        logoWidth: 242,
        logoHeight: 48,
        videoPreview: 'videos/7.mp4',
    },
    {
        ...projectsBase[3],
        grid: 'col-span-full md:col-span-6 lg:col-[3/span_7] lg:mt-50',
        imgClass: 'aspect-2/3 lg:aspect-3/2',
        logo: 'clients/flat/4.svg',
        logoAlt: 'Client logo',
        logoWidth: 213,
        logoHeight: 40,
        videoPreview: 'videos/4.mp4',
    },
    {
        ...projectsBase[4],
        grid: 'col-span-full md:col-span-6 lg:col-[1/span_6] lg:mt-50',
        imgClass: 'aspect-2/3 lg:aspect-5/6',
        logo: 'clients/flat/5.svg',
        logoAlt: 'Client logo',
        logoWidth: 151,
        logoHeight: 48,
        videoPreview: 'videos/1.mp4',
    },
    {
        ...projectsBase[5],
        grid: 'col-span-full md:col-span-6 lg:col-[9/-1] self-center lg:pl-10',
        imgClass: 'aspect-2/3 lg:aspect-8/10',
        logo: 'clients/flat/6.svg',
        logoAlt: 'Client logo',
        logoWidth: 210,
        logoHeight: 48,
        videoPreview: 'videos/6.mp4',
    },
];

export const projectsScroll1 = projectsBase;
export const projectsScroll2 = projectsBase;
export const projectsFullScreen = projectsBase;

/** Port of `projects1` — the asymmetric placement map (the list page ignores it). */
export const projects1: AsymmetricProject[] = projectsBase.slice(0, 6).map((project, index) => ({
    ...project,
    grid: [
        'md:col-5 xl:pr-26 lg:pr-15 md:pr-8',
        'md:col-3 xl:pt-75 xl:pl-40 lg:pt-50 lg:pl-20 md:pt-30 md:pl-15',
        'md:col-3 md:col-start-3',
        'md:col-3 md:col-start-1 xl:mt-40 lg:mt-20 md:mt-20 xl:pt-75 xl:pr-40 lg:pt-50 lg:pr-20 md:pt-30 md:pr-15',
        'md:col-5 xl:mt-40 lg:mt-20 md:mt-20 xl:pl-26 lg:pl-15 md:pl-8',
        'md:col-3 md:col-start-4',
    ][index] ?? '',
    imgClass: [
        'aspect-3/4 md:aspect-4/3',
        'aspect-3/4 md:aspect-3/4',
        'aspect-3/4 md:aspect-2/3',
        'aspect-3/4 md:aspect-3/4',
        'aspect-3/4 md:aspect-4/3',
        'aspect-3/4 md:aspect-2/3',
    ][index] ?? 'aspect-3/4',
}));

export type VideoPreviewProject = Project & {
    videoPreview: string;
};

/** Port of `projects4` — the two-column video grid on `/home-4/`. */
export const projects4: VideoPreviewProject[] = projectsBase.slice(0, 6).map((project, index) => ({
    ...project,
    videoPreview: [
        'videos/5.mp4',
        'videos/2.mp4',
        'videos/7.mp4',
        'videos/4.mp4',
        'videos/1.mp4',
        'videos/6.mp4',
    ][index] ?? 'videos/1.mp4',
}));
