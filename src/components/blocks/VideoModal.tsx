'use client';

import { useEffect, useRef } from 'react';

import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';
import { siteCopy } from '@/data/site';
import type { DataAttributes } from '@/lib/types';

export type VideoModalProps = DataAttributes & {
    type: 'youtube' | 'vimeo' | string;
    src: string;
};

/**
 * Native `<dialog>` video lightbox, ported from `VideoModal.astro` + module.
 *
 * Open/close hooks are scoped to the nearest `[data-video-section]` so a page
 * can contain more than one modal (hero + video section).
 */
export function VideoModal({ type, src, ...props }: VideoModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const smoothScroll = useSmoothScroll();

    useEffect(() => {
        const dialog = dialogRef.current;
        const container = containerRef.current;

        if (!dialog || !container) return;

        const scope = dialog.closest('[data-video-section]') ?? document;
        const openButtons = scope.querySelectorAll('[data-video-open]');
        const closeButtons = dialog.querySelectorAll('[data-video-close]');

        let locked = false;

        const unmount = () => {
            container.innerHTML = '';
        };

        const lockScroll = () => {
            if (locked) return;

            locked = true;
            smoothScroll.stop();
        };

        const unlockScroll = () => {
            if (!locked) return;

            locked = false;
            smoothScroll.start();
        };

        const mount = () => {
            if (type === 'youtube') {
                container.innerHTML = `
                    <iframe
                        class="size-full"
                        src="https://www.youtube.com/embed/${src}?autoplay=0&rel=0"
                        allow="autoplay; fullscreen"
                        allowfullscreen
                        ></iframe>
                `;
                return;
            }

            if (type === 'vimeo') {
                container.innerHTML = `
                    <iframe
                        src="https://player.vimeo.com/video/${src}?autoplay=1"
                        allow="autoplay; fullscreen"
                        allowfullscreen
                    ></iframe>
                `;
                return;
            }

            container.innerHTML = `
                <video autoplay controls playsinline>
                    <source src="${src}">
                </video>
            `;
        };

        const open = () => {
            if (!dialog.open) {
                dialog.showModal();
            }

            mount();
            lockScroll();
        };

        const close = () => {
            unmount();

            if (dialog.open) {
                dialog.close();
            }

            unlockScroll();
        };

        // `Escape` closes a native dialog without calling `close`, so the player
        // and the scroll lock have to be released from the dialog event too.
        const handleClose = () => {
            unmount();
            unlockScroll();
        };

        const openHandlers = Array.from(openButtons).map((button) => {
            button.addEventListener('click', open);
            return () => button.removeEventListener('click', open);
        });

        const closeHandlers = Array.from(closeButtons).map((button) => {
            button.addEventListener('click', close);
            return () => button.removeEventListener('click', close);
        });

        dialog.addEventListener('close', handleClose);

        return () => {
            dialog.removeEventListener('close', handleClose);
            openHandlers.forEach((dispose) => dispose());
            closeHandlers.forEach((dispose) => dispose());
            unlockScroll();
            unmount();
        };
    }, [smoothScroll, src, type]);

    return (
        <dialog
            ref={dialogRef}
            className="w-screen h-screen m-0 max-w-none max-h-none p-0 border-0 bg-transparent"
            aria-label={siteCopy.video.playerLabel}
            data-video-modal
            {...props}
        >
            <button
                type="button"
                className="absolute top-12 right-12 size-15 bg-white text-dark-2 flex justify-center items-center rounded-full"
                data-video-close
            >
                {siteCopy.video.close}
            </button>

            <div className="absolute-center aspect-video w-[min(90vw,1200px)]">
                <div
                    ref={containerRef}
                    className="size-full"
                    data-video-container
                    data-type={type}
                    data-src={src}
                />
            </div>
        </dialog>
    );
}
