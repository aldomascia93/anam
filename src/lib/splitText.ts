'use client';

import { SplitText } from './gsap';

/**
 * Helper per dividere il testo in righe, parole o caratteri (GSAP SplitText).
 * `aria: 'none'` evita che GSAP aggiunga `aria-label` a elementi senza ruolo
 * (vietato da WAI-ARIA): il testo originale resta nel DOM e leggibile.
 */

export function splitTextInit(scope: ParentNode = document): void {
    const targets = scope.querySelectorAll('[data-split]');

    targets.forEach((element) => splitTextIntoLines(element));
}

export function splitTextIntoLines(element: Element): SplitText {
    const lines = new SplitText(element, {
        type: 'lines',
        aria: 'none',
        linesClass: 'line-wrapper overflow-hidden',
    });

    return new SplitText(lines.lines, {
        type: 'lines',
        aria: 'none',
        linesClass: 'line-inner',
    });
}

export function splitTextIntoChars(element: Element): SplitText {
    const charsWrapper = new SplitText(element, {
        type: 'words, chars',
        aria: 'none',
        charsClass: 'char-wrapper',
    });

    return new SplitText(charsWrapper.chars, {
        type: 'chars',
        aria: 'none',
        charsClass: 'char-inner',
    });
}

export function splitTextIntoWords(element: Element): SplitText {
    const wordsWrapper = new SplitText(element, {
        type: 'words',
        aria: 'none',
        wordsClass: 'word-wrapper',
    });

    return new SplitText(wordsWrapper.words, {
        type: 'words',
        aria: 'none',
        wordsClass: 'word-inner',
    });
}
