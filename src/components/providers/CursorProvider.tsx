'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    type ReactNode,
} from 'react';

import { gsap, registerGsap } from '@/lib/gsap';

export type CursorState = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    speed: number;
};

type CursorApi = {
    subscribe: (callback: (state: CursorState) => void) => () => void;
    reset: () => void;
};

const CursorContext = createContext<CursorApi | null>(null);

const INTERACTIVE_SELECTOR = 'a, button, input, textarea, select, [data-cursor]';

/**
 * Port of `global/Cursor.js`. The DOM root matches the Astro layout; the
 * singleton becomes a provider so trails/previews can subscribe to the pointer
 * physics.
 */
export function CursorProvider({ children }: { children: ReactNode }) {
    const rootRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const stateRef = useRef<CursorState>({ x: 0, y: 0, vx: 0, vy: 0, speed: 0 });
    const subscribers = useRef(new Set<(state: CursorState) => void>());
    const activeTarget = useRef<Element | null>(null);

    useEffect(() => {
        registerGsap();

        const element = rootRef.current;
        const inner = innerRef.current;

        if (!element || !inner) {
            return;
        }

        const xTo = gsap.quickTo(element, 'x', { duration: 0.15, ease: 'power3.out' });
        const yTo = gsap.quickTo(element, 'y', { duration: 0.15, ease: 'power3.out' });

        const onMouseMove = (event: MouseEvent) => {
            const state = stateRef.current;
            const dx = event.clientX - state.x;
            const dy = event.clientY - state.y;

            state.vx = dx;
            state.vy = dy;
            state.speed = Math.sqrt(dx * dx + dy * dy);
            state.x = event.clientX;
            state.y = event.clientY;

            subscribers.current.forEach((callback) => callback(state));

            xTo(event.clientX);
            yTo(event.clientY);
        };

        const onMouseOver = (event: MouseEvent) => {
            const target = (event.target as Element | null)?.closest(INTERACTIVE_SELECTOR);

            if (!target) return;

            if (
                activeTarget.current === target ||
                (event.relatedTarget instanceof Node && target.contains(event.relatedTarget))
            ) {
                return;
            }

            activeTarget.current = target;

            const cursorData = target.getAttribute('data-cursor');

            element.classList.remove('is-icon', 'is-text');

            if (cursorData) {
                inner.innerHTML = cursorData;
                element.classList.add('is-text');
            } else {
                inner.innerHTML = '';
            }

            element.classList.add('is-hover');
        };

        const onMouseOut = (event: MouseEvent) => {
            const target = (event.target as Element | null)?.closest(INTERACTIVE_SELECTOR);

            if (!target) return;

            if (event.relatedTarget instanceof Node && target.contains(event.relatedTarget)) {
                return;
            }

            if (target !== activeTarget.current) return;

            activeTarget.current = null;
            element.classList.remove('is-icon', 'is-hover', 'is-text');
            inner.innerHTML = '';
        };

        window.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseover', onMouseOver);
        document.addEventListener('mouseout', onMouseOut);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseover', onMouseOver);
            document.removeEventListener('mouseout', onMouseOut);

            gsap.killTweensOf(element);
            element.classList.remove('is-icon', 'is-hover', 'is-text');
            inner.innerHTML = '';
            activeTarget.current = null;
        };
    }, []);

    const reset = useCallback(() => {
        const element = rootRef.current;
        const inner = innerRef.current;

        activeTarget.current = null;

        if (!element || !inner) return;

        element.classList.remove('is-icon', 'is-hover', 'is-text');
        inner.innerHTML = '';
        document.body.style.cursor = '';
    }, []);

    const api = useMemo<CursorApi>(
        () => ({
            subscribe: (callback) => {
                subscribers.current.add(callback);

                return () => {
                    subscribers.current.delete(callback);
                };
            },
            reset,
        }),
        [reset],
    );

    return (
        <CursorContext.Provider value={api}>
            <div ref={rootRef} className="cursor hidden lg:block" data-cursor-root aria-hidden="true">
                <div ref={innerRef} className="cursor__inner" data-cursor-inner />
            </div>
            {children}
        </CursorContext.Provider>
    );
}

export function useCursor(): CursorApi {
    const context = useContext(CursorContext);

    if (!context) {
        throw new Error('useCursor must be used inside <CursorProvider>');
    }

    return context;
}
