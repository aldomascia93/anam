import Link from 'next/link';
import type { Route } from 'next';

import { navigation, type NavItem } from '@/data/navigation';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import { routes } from '@/lib/routes';

export type NavListProps = {
    items?: NavItem[];
    isSubmenu?: boolean;
};

/**
 * Port of `NavList.astro`.
 *
 * Astro used `<Astro.self>` for nested lists; here the component calls itself.
 */
export function NavList({ items = navigation, isSubmenu = false }: NavListProps) {
    if (!items.length) {
        return null;
    }

    return (
        <ul
            className={cn(
                isSubmenu ? 'menu__submenu pointer-events-none' : 'menu__list is-active',
            )}
            {...(isSubmenu ? { 'data-submenu-list': true } : { 'data-menu-list': true })}
        >
            {isSubmenu ? (
                <li>
                    <button type="button" data-count="(01)" className="text-left" data-submenu-back>
                        {siteCopy.nav.back}
                    </button>
                </li>
            ) : null}

            {items.map((item, index) => {
                const count = isSubmenu
                    ? `(${String(index + 2).padStart(2, '0')})`
                    : `(${String(index + 1).padStart(2, '0')})`;

                const hasChildren = Boolean(item.children?.length);

                return (
                    <li key={`${item.title}-${index}`} className={hasChildren ? 'has-children' : ''}>
                        {hasChildren ? (
                            <>
                                <button
                                    type="button"
                                    className="text-left"
                                    data-submenu-trigger
                                    data-count={count}
                                >
                                    {item.title}
                                </button>
                                <NavList items={item.children} isSubmenu />
                            </>
                        ) : (
                            <Link href={(item.href ?? routes.home) as Route} data-count={count} className="">
                                {item.title}
                            </Link>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}
