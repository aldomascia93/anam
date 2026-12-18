'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';
import { general } from '@/data/general';
import { siteCopy, socialLinks } from '@/data/site';
import { gsap, registerGsap } from '@/lib/gsap';

import { NavList } from './NavList';

/**
 * Port of `global/Menu.js` + `Menu.astro`.
 *
 * The panel keeps its own Lenis instance for the list scroller; both lists and
 * the content height are animated exactly as in the reference implementation.
 */
export function Menu() {
    const rootRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const wrapRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const toggleRef = useRef<HTMLButtonElement>(null);
    const openRef = useRef(false);
    const activeListRef = useRef<Element | null>(null);
    const listsRef = useRef(new Map<Element, { tween: gsap.core.Tween | null }>());
    const menuLenisRef = useRef<Lenis | null>(null);

    const smoothScroll = useSmoothScroll();
    const pathname = usePathname();

    useEffect(() => {
        registerGsap();

        const root = rootRef.current;
        const bg = bgRef.current;
        const wrap = wrapRef.current;
        const content = contentRef.current;

        if (!root || !bg || !wrap || !content) {
            return;
        }

        // The toggle lives in the header, outside this component.
        toggleRef.current = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
        toggleRef.current?.setAttribute('aria-expanded', 'false');
        root.inert = true;
        root.setAttribute('aria-hidden', 'true');

        const rootList = root.querySelector('[data-menu-list]');

        if (!rootList) {
            return;
        }

        const lists = listsRef.current;
        lists.clear();
        activeListRef.current = rootList;

        root.querySelectorAll('[data-menu-list], [data-submenu-list]').forEach((list) => {
            lists.set(list, { tween: null });
        });

        const menuLenis = new Lenis({
            wrapper: wrap,
            content,
            smoothWheel: true,
        });
        menuLenisRef.current = menuLenis;
        smoothScroll.add(menuLenis);

        const getListItems = (list: Element) =>
            list.querySelectorAll(':scope > li > a, :scope > li > button');

        const updateScrollHeight = (list: Element | null = activeListRef.current) => {
            if (!list) return;

            gsap.set(content, { height: (list as HTMLElement).clientHeight });
            menuLenis.resize();
        };

        const freezeList = (list: Element, top?: number) => {
            const rect = content.getBoundingClientRect();
            const listTop = top ?? rect.top;
            const height = Math.abs(listTop) + wrap.clientHeight;

            gsap.set(list, {
                position: 'fixed',
                top: listTop,
                left: rect.left,
                width: rect.width,
                height,
            });
        };

        const unfreezeList = (list: Element) => {
            gsap.set(list, { clearProps: 'position,top,left,width,height' });
        };

        const setListsInteractive = (interactive: boolean) => {
            lists.forEach((_, list) => {
                const isActive = interactive && list === activeListRef.current;
                list.classList.toggle('pointer-events-auto', isActive);
                list.classList.toggle('pointer-events-none', !isActive);
            });
        };

        const resetLists = () => {
            lists.forEach(({ tween }, list) => {
                tween?.kill();
                unfreezeList(list);
                gsap.set(list.querySelectorAll(':scope > li > *:first-child'), {
                    clearProps: 'transform',
                });

                list.classList.toggle('is-active', list === rootList);
            });

            activeListRef.current = rootList;
            updateScrollHeight();
        };

        const switchList = (hideList: Element | null, showList: Element | null, direction: 'forward' | 'backward') => {
            if (!hideList || !showList || hideList === showList) return;

            const hideData = lists.get(hideList);
            const showData = lists.get(showList);

            if (!hideData || !showData) return;

            activeListRef.current = showList;

            hideData.tween?.kill();
            showData.tween?.kill();

            const hideItems = getListItems(hideList);
            const showItems = getListItems(showList);
            const yOffset = direction === 'forward' ? -100 : 100;

            hideList.classList.add('pointer-events-none');
            hideList.classList.remove('pointer-events-auto');
            showList.classList.remove('pointer-events-none');
            showList.classList.add('pointer-events-auto');
            hideList.classList.add('is-active');
            showList.classList.add('is-active');

            unfreezeList(hideList);
            unfreezeList(showList);
            freezeList(hideList);
            freezeList(showList, 0);

            hideData.tween = gsap.to(hideItems, {
                y: `${yOffset}%`,
                duration: 0.45,
                stagger: 0.02,
                ease: 'expo.in',
                onComplete: () => {
                    hideData.tween = null;
                    hideList.classList.remove('is-active');
                    unfreezeList(hideList);
                },
            });

            showData.tween = gsap.fromTo(
                showItems,
                { y: `${-yOffset}%` },
                {
                    y: '0%',
                    duration: 0.8,
                    stagger: 0.04,
                    delay: 0.4,
                    ease: 'expo.out',
                    onComplete: () => {
                        showData.tween = null;
                        unfreezeList(showList);
                        wrap.scrollTop = 0;
                        updateScrollHeight(showList);
                    },
                },
            );

            gsap.to(content, {
                height: (showList as HTMLElement).clientHeight,
                duration: 0.4,
                ease: 'power2.inOut',
                overwrite: true,
            });
        };

        const openMenu = () => {
            const header = document.querySelector('[data-header]');
            const activeList = activeListRef.current;

            if (!activeList) return;

            toggleRef.current?.classList.add('pointer-events-none');
            openRef.current = true;

            root.inert = false;
            root.removeAttribute('aria-hidden');
            toggleRef.current?.setAttribute('aria-expanded', 'true');

            smoothScroll.stop();

            header?.classList.add('is-menuOpened');
            root.classList.remove('pointer-events-none');
            root.classList.add('pointer-events-auto');

            if (activeList !== rootList) {
                resetLists();
            }

            setListsInteractive(true);

            gsap.set(bg, { transformOrigin: 'bottom' });

            const activeData = lists.get(activeList);
            const links = getListItems(activeList);

            if (!activeData) return;

            gsap.timeline()
                .to(bg, {
                    scaleY: 1,
                    duration: 0.8,
                    ease: 'expo.inOut',
                })
                .fromTo(
                    root.querySelectorAll('[data-menu-element]'),
                    { opacity: 0, y: '34px' },
                    {
                        opacity: 1,
                        y: '0px',
                        stagger: 0.1,
                        duration: 0.8,
                        ease: 'power4.out',
                    },
                    '<+=0.4',
                )
                .add(() => {
                    updateScrollHeight();
                    toggleRef.current?.classList.remove('pointer-events-none');
                });

            activeData.tween?.kill();

            activeData.tween = gsap.fromTo(
                links,
                { y: '100%' },
                {
                    y: '0%',
                    stagger: 0.06,
                    duration: 1.2,
                    delay: 0.4,
                    ease: 'expo.out',
                    onComplete: () => {
                        activeData.tween = null;
                    },
                },
            );
        };

        const closeMenu = () => {
            const header = document.querySelector('[data-header]');
            const activeList = activeListRef.current;

            if (!activeList) return;

            toggleRef.current?.classList.add('pointer-events-none');
            openRef.current = false;
            toggleRef.current?.setAttribute('aria-expanded', 'false');
            root.inert = true;
            root.setAttribute('aria-hidden', 'true');
            setListsInteractive(false);
            smoothScroll.start();

            header?.classList.remove('is-menuOpened');
            root.classList.remove('pointer-events-auto');
            root.classList.add('pointer-events-none');

            gsap.set(bg, { transformOrigin: 'top' });

            const activeData = lists.get(activeList);
            const links = getListItems(activeList);

            if (!activeData) return;

            activeData.tween?.kill();

            activeData.tween = gsap.to(links, {
                y: '-100%',
                stagger: 0.01,
                duration: 0.6,
                ease: 'expo.in',
                onComplete: () => {
                    activeData.tween = null;
                },
            });

            gsap.timeline()
                .to(
                    root.querySelectorAll('[data-menu-element]'),
                    {
                        opacity: 0,
                        y: '-34px',
                        duration: 0.4,
                        ease: 'expo.in',
                    },
                    0.2,
                )
                .to(
                    bg,
                    {
                        scaleY: 0,
                        duration: 0.8,
                        ease: 'expo.inOut',
                    },
                    0.4,
                )
                .add(() => {
                    resetLists();
                    setListsInteractive(false);
                    toggleRef.current?.classList.remove('pointer-events-none');
                });
        };

        const onToggleClick = () => {
            if (openRef.current) {
                closeMenu();
            } else {
                openMenu();
            }
        };

        const onContentClick = (event: MouseEvent) => {
            const target = event.target as Element | null;
            const trigger = target?.closest('[data-submenu-trigger]');
            const backButton = target?.closest('[data-submenu-back]');

            if (trigger) {
                switchList(
                    activeListRef.current,
                    trigger.nextElementSibling,
                    'forward',
                );

                return;
            }

            if (backButton) {
                const currentList = backButton.closest('[data-submenu-list]');
                const parentList = currentList?.parentElement?.closest(
                    '[data-menu-list], [data-submenu-list]',
                );

                switchList(currentList ?? null, parentList ?? null, 'backward');
            }
        };

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && openRef.current) {
                closeMenu();
            }
        };

        const toggleButton = toggleRef.current;

        toggleButton?.addEventListener('click', onToggleClick);
        content.addEventListener('click', onContentClick);
        document.addEventListener('keydown', onKeyDown);

        const originalHeight = content.style.height;
        setListsInteractive(false);

        return () => {
            toggleButton?.removeEventListener('click', onToggleClick);
            content.removeEventListener('click', onContentClick);
            document.removeEventListener('keydown', onKeyDown);

            lists.forEach(({ tween }) => tween?.kill());

            if (openRef.current) {
                // Route change while the panel is open: close it instantly instead
                // of leaving the header/panel classes behind for the next page.
                resetLists();
                setListsInteractive(false);
                gsap.killTweensOf([
                    bg,
                    ...Array.from(root.querySelectorAll('[data-menu-element]')),
                ]);
                gsap.set(bg, { scaleY: 0 });
                smoothScroll.start();
            }

            lists.clear();

            menuLenis.destroy();
            smoothScroll.remove(menuLenis);
            menuLenisRef.current = null;

            content.style.height = originalHeight;
            openRef.current = false;
            activeListRef.current = null;

            root.inert = true;
            root.setAttribute('aria-hidden', 'true');
            root.classList.remove('pointer-events-auto');
            root.classList.add('pointer-events-none');
            toggleButton?.setAttribute('aria-expanded', 'false');
            toggleButton?.classList.remove('pointer-events-none');
            document.querySelector('[data-header]')?.classList.remove('is-menuOpened');
        };
        // The menu markup is static; re-init only when the router or the Lenis
        // instance changes (the first render has no instance yet).
    }, [pathname, smoothScroll]);

    return (
        <nav
            ref={rootRef}
            id="site-menu"
            className="menu pointer-events-none dark"
            aria-label={siteCopy.a11y.mainMenu}
            aria-hidden="true"
            inert
            data-menu
        >
            <div ref={bgRef} className="menu__bg" data-menu-bg />

            <div className="overflow-y-scroll no-scrollbar relative z-1 h-screen px-(--header-x) max-sm:pb-(--header-x)">
                <div
                    ref={wrapRef}
                    className="menu__wrap overflow-y-scroll relative no-scrollbar h-[70vh] md:h-full"
                    data-menu-wrap
                >
                    <div ref={contentRef} className="menu__content" data-menu-content>
                        <NavList />
                    </div>
                </div>

                <div className="md:absolute top-1/2 left-(--header-x) md:-translate-y-1/2 mt-8 sm:mt-0">
                    <div className="opacity-0" data-menu-element>
                        <div className="text-14 font-medium text-content-1">{siteCopy.menu.details}</div>

                        <div className="flex flex-col text-16 leading-100 font-medium mt-3 lg:mt-8">
                            {socialLinks.map((link) => (
                                <a key={link.href} className="py-2 sm:py-2.5" href={link.href}>
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="md:absolute bottom-(--header-x) left-(--header-x)">
                    <a
                        href={`mailto:${general.email}`}
                        className="block text-15 md:text-18 font-medium opacity-0 max-md:mt-5"
                        data-menu-element
                    >
                        {general.email}
                    </a>
                </div>

                <div className="md:absolute bottom-(--header-x) right-(--header-x)">
                    <div className="max-w-[16ch] md:text-right text-15 leading-140 font-medium text-content-1 opacity-0 max-md:mt-5" data-menu-element>
                        {siteCopy.menu.studio}
                        <br />
                        {general.address}
                    </div>
                </div>
            </div>
        </nav>
    );
}
