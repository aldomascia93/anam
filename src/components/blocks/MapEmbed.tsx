'use client';

import { useState } from 'react';

import { cn } from '@/lib/cn';

export type MapEmbedProps = {
    /** URL dell'embed (OpenStreetMap). Viene caricato solo dopo il clic. */
    src: string;
    iframeTitle: string;
    placeholderText: string;
    buttonLabel: string;
    className?: string;
};

/**
 * Mappa a caricamento su richiesta: finché non si preme il pulsante non parte nessuna richiesta
 * verso il fornitore esterno (privacy). Il riquadro prende la dimensione dal `className`.
 */
export function MapEmbed({ src, iframeTitle, placeholderText, buttonLabel, className }: MapEmbedProps) {
    const [loaded, setLoaded] = useState(false);

    return (
        <div className={cn('overflow-clip relative border border-line-1', className)} data-map-embed>
            {loaded ? (
                <iframe
                    title={iframeTitle}
                    src={src}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 size-full border-0"
                />
            ) : (
                <div
                    data-map-placeholder
                    className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center text-body-1"
                >
                    <p className="max-w-[36ch] text-14 md:text-16 leading-130 text-content-1">{placeholderText}</p>
                    <button
                        type="button"
                        data-map-button
                        onClick={() => setLoaded(true)}
                        className="button -sm -outline -button-type-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-button-bg)"
                    >
                        {buttonLabel}
                    </button>
                </div>
            )}
        </div>
    );
}
