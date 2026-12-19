import { routes } from '@/lib/routes';
import type { RoutePath } from '@/lib/routes';

export type NavItem = {
    title: string;
    href?: RoutePath;
};

export const navigation: NavItem[] = [
    { title: 'Home', href: routes.home },
    { title: 'Chi siamo', href: routes.aboutUs },
    { title: 'Compagnia', href: routes.team },
    { title: 'Spettacoli', href: routes.shows },
    { title: 'Eventi', href: routes.news },
    { title: 'Formazione', href: routes.services },
    { title: 'Quote', href: routes.pricing },
    { title: 'Contatti', href: routes.contact },
];
