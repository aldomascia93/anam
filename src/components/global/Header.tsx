'use client';

import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import type { Route } from 'next';
import { usePathname } from 'next/navigation';
import { useRef, type ReactNode } from 'react';

import { useTheme } from '@/components/providers/ThemeProvider';
import { Switch } from '@/components/ui/forms/controls/Switch';
import { general } from '@/data/general';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import { ScrollTrigger, registerGsap } from '@/lib/gsap';
import { routes } from '@/lib/routes';
import type { DataAttributes } from '@/lib/types';

import { Menu } from './Menu';

export type HeaderProps = DataAttributes & {
    hasThemeSwitcher?: boolean;
    className?: string;
    /** Scroll offset after which the header collapses (Astro `data-toggle-offset`). */
    toggleOffset?: number;
    /** Overrides the logo label (Astro `slot="logo"`). */
    logo?: ReactNode;
    /** Equivalent of the Astro `slot="content"` — rendered between logo and actions. */
    children?: ReactNode;
};

const CONFIG = {
    toggleOffset: 140,
    collapseOffset: 10,
    mode: 'blend' as 'blend' | 'theme',
};

/** Port of `modules/Header.js` + `Header.astro`. */
export function Header({
    hasThemeSwitcher,
    className,
    toggleOffset = CONFIG.toggleOffset,
    logo,
    children,
    ...props
}: HeaderProps) {
    const headerRef = useRef<HTMLElement>(null);
    const pathname = usePathname();
    const { theme, setTheme } = useTheme();

    useGSAP(
        () => {
            registerGsap();

            const header = headerRef.current;

            if (!header) {
                return;
            }

            const cornerElements = Array.from(document.querySelectorAll('[data-corner]'));
            const scrollToggleElements = Array.from(
                header.querySelectorAll('[data-header-scroll-toggle]'),
            );
            const themeSections = Array.from(document.querySelectorAll('[data-header-theme]'));

            let lastDirection = 0;
            let lastScrollPosition = window.scrollY;
            let initialized = false;

            const setCornersVisible = (value: boolean) => {
                cornerElements.forEach((element) => {
                    element.classList.toggle('is-header-visible', value);
                });
            };

            const collapse = () => {
                header.classList.add('is-collapsed');
                setCornersVisible(false);
            };

            const expand = () => {
                header.classList.remove('is-collapsed');
                setCornersVisible(true);
            };

            const setScrolled = (value: boolean) => {
                header.classList.toggle('has-scrolled', value);
            };

            const scrollTrigger = ScrollTrigger.create({
                start: toggleOffset,
                end: 'max',
                onUpdate: (self) => {
                    if (!initialized) return;

                    const scroll = self.scroll();

                    if (scroll === lastScrollPosition) return;

                    lastScrollPosition = scroll;

                    const direction = self.direction;

                    if (direction === lastDirection) return;

                    lastDirection = direction;

                    if (direction === 1) {
                        collapse();
                    } else {
                        expand();
                    }
                },
            });

            let scrollToggleTrigger: ScrollTrigger | null = null;

            if (CONFIG.collapseOffset !== null && scrollToggleElements.length) {
                scrollToggleTrigger = ScrollTrigger.create({
                    start: 0,
                    end: 'max',
                    onUpdate: (self) => {
                        setScrolled(self.scroll() >= CONFIG.collapseOffset);
                    },
                });

                setScrolled(scrollToggleTrigger.scroll() >= CONFIG.collapseOffset);
            }

            const themeTriggers: ScrollTrigger[] = [];

            const setHeaderTheme = (value: string | undefined) => {
                header.classList.toggle('dark', value === 'dark');
            };

            if (CONFIG.mode === 'theme') {
                themeSections.forEach((section) => {
                    themeTriggers.push(
                        ScrollTrigger.create({
                            trigger: section,
                            start: 'top top+=60px',
                            end: 'bottom top',
                            onEnter: () => syncTheme(),
                            onLeave: () => syncTheme(),
                            onEnterBack: () => syncTheme(),
                            onLeaveBack: () => syncTheme(),
                        }),
                    );
                });

                syncTheme();
            }

            function syncTheme() {
                const activeTriggers = themeTriggers.filter((trigger) => trigger.isActive);
                const activeTrigger = activeTriggers.at(-1);
                const trigger = activeTrigger?.trigger as HTMLElement | undefined;

                setHeaderTheme(trigger?.dataset.headerTheme);
            }

            // Initial state, mirroring `sync()`.
            const scroll = scrollTrigger.scroll();

            lastScrollPosition = scroll;

            if (scroll > toggleOffset) {
                lastDirection = 1;
                collapse();
            } else {
                lastDirection = -1;
                expand();
            }

            initialized = true;

            return () => {
                scrollTrigger.kill();
                scrollToggleTrigger?.kill();
                themeTriggers.forEach((trigger) => trigger.kill());
            };
        },
        { dependencies: [pathname, toggleOffset], revertOnUpdate: true },
    );

    return (
        <>
            <header
                ref={headerRef}
                className={cn(
                    'dark header fixed top-0 left-0 z-50 w-full pointer-events-none',
                    className,
                )}
                data-module="header"
                data-header
                data-mode={CONFIG.mode}
                {...props}
            >
                <div className="header__container flex justify-between items-center h-(--header-height) px-(--header-x)">
                    <div className="header__el pointer-events-auto">
                        <Link
                            href={routes.home1 as Route}
                            className="hover-textSlide block text-14 lg:text-16 -tracking-1 font-medium"
                        >
                            <span className="hover-textSlide__wrap">
                                <span className="hover-textSlide__text">
                                    {logo ?? general.name}
                                </span>
                            </span>
                        </Link>
                    </div>

                    {children}

                    <div className="flex items-center gap-4 text-14 lg:text-16 -tracking-1 font-medium pointer-events-auto">
                        <div className="flex items-center gap-4 transition-opacity duration-300 delay-200 ease-(--ease-power4-out) in-[.is-menuOpened]:opacity-0 in-[.is-menuOpened]:pointer-events-none">
                            {hasThemeSwitcher ? (
                                <Switch
                                    className="-md"
                                    checked={theme === 'dark'}
                                    onChange={(event) => setTheme(event.target.checked ? 'dark' : 'light')}
                                    label={siteCopy.a11y.themeToggle}
                                    data-theme-toggle
                                />
                            ) : null}

                            <Link
                                href={routes.projectsGridCols2 as Route}
                                className="hidden lg:block hover-textSlide"
                            >
                                <span className="hover-textSlide__wrap">
                                    <span className="hover-textSlide__text">{siteCopy.header.work}</span>
                                </span>
                            </Link>

                            <Link
                                href={routes.contact as Route}
                                className="hidden lg:block hover-textSlide"
                            >
                                <span className="hover-textSlide__wrap">
                                    <span className="hover-textSlide__text">{siteCopy.header.contact}</span>
                                </span>
                            </Link>
                        </div>

                        <button
                            type="button"
                            className="hover-textSlide header__el menuToggle"
                            data-menu-toggle
                            aria-controls="site-menu"
                            aria-expanded="false"
                        >
                            <span className="hover-textSlide__wrap text-14 lg:text-16 -tracking-1 font-medium">
                                <span className="hover-textSlide__text">{siteCopy.header.menu}</span>
                            </span>
                        </button>
                    </div>
                </div>
            </header>

            <Menu />
        </>
    );
}
