import Link from 'next/link';
import type { Route } from 'next';

import { navigation, type NavItem } from '@/data/navigation';
import { routes } from '@/lib/routes';

export type NavListProps = {
    items?: NavItem[];
};

/** Elenco piatto delle voci del menu principale. */
export function NavList({ items = navigation }: NavListProps) {
    if (!items.length) {
        return null;
    }

    return (
        <ul className="menu__list is-active" data-menu-list>
            {items.map((item, index) => (
                <li key={item.title}>
                    <Link
                        href={(item.href ?? routes.home) as Route}
                        data-count={`(${String(index + 1).padStart(2, '0')})`}
                    >
                        {item.title}
                    </Link>
                </li>
            ))}
        </ul>
    );
}
