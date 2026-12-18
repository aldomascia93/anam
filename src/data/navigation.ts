import { routes } from '@/lib/routes';
import type { RoutePath } from '@/lib/routes';

export type NavItem = {
    title: string;
    href?: RoutePath;
    children?: NavItem[];
};

/** Port of the `localMenuItems` list in `NavList.astro`, with real routes. */
export const navigation: NavItem[] = [
    {
        title: 'Homepages',
        children: [
            { title: 'Aery Surge', href: routes.home1 },
            { title: 'Dark Visionary', href: routes.home2 },
            { title: 'Sharp Energy', href: routes.home3 },
            { title: 'Refined Authority', href: routes.home4 },
            { title: 'Human Focus', href: routes.home5 },
            { title: 'Kinetic Energy', href: routes.home6 },
            { title: 'Ambient Personal', href: routes.home7 },
            { title: 'Dark Matter', href: routes.home8 },
        ],
    },
    {
        title: 'Projects',
        children: [
            { title: 'Projects Sequence', href: routes.projectsSequence },
            { title: 'Asymmetric Grid', href: routes.projectsGridAsymmetric },
            { title: 'Grid Cols 2', href: routes.projectsGridCols2 },
            { title: 'Default List', href: routes.projectsGridList },
            { title: 'Marquee List', href: routes.projectsGridListMarquee },
            { title: 'Project Details 1', href: routes.projectsSingle1 },
            { title: 'Project Details 2', href: routes.projectsSingle2 },
        ],
    },
    {
        title: 'Inner Pages',
        children: [
            { title: 'About Us', href: routes.aboutUs },
            { title: 'Services', href: routes.services },
            { title: 'Our Team', href: routes.team },
            { title: 'Pricing', href: routes.pricing },
            { title: '404', href: routes.notFound },
        ],
    },
    {
        title: 'Insights',
        children: [
            { title: 'Blog List', href: routes.blogList },
            { title: 'Blog Grid 1', href: routes.blogGrid1 },
            { title: 'Blog Grid 2', href: routes.blogGrid2 },
            { title: 'Blog Single', href: routes.blogSingle },
        ],
    },
    {
        title: 'Contact',
        href: routes.contact,
    },
];
