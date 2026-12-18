import { routes } from '@/lib/routes';
import type { RoutePath } from '@/lib/routes';

export type NavItem = {
    title: string;
    href?: RoutePath;
    children?: NavItem[];
};

export const navigation: NavItem[] = [
    { title: 'Home', href: routes.home },
    { title: 'Chi siamo', href: routes.aboutUs },
    { title: 'Corsi', href: routes.services },
    { title: 'Insegnanti', href: routes.team },
    { title: 'Quote', href: routes.pricing },
    { title: 'Spettacoli', href: routes.projectsGridList },
    { title: 'News', href: routes.blogGrid1 },
    { title: 'Contatti', href: routes.contact },
];
