'use client';

import { SplitText } from './gsap';

/** Port of `plinth-html/src/js/global/splitText.js`. */

export function splitTextInit(scope: ParentNode = document): void {
    const targets = scope.querySelectorAll('[data-split]');

    targets.forEach((element) => splitTextIntoLines(element));
}

export function splitTextIntoLines(element: Element): SplitText {
    const lines = new SplitText(element, {
        type: 'lines',
        linesClass: 'line-wrapper overflow-hidden',
    });

    return new SplitText(lines.lines, {
        type: 'lines',
        linesClass: 'line-inner',
    });
}

export function splitTextIntoChars(element: Element): SplitText {
    const charsWrapper = new SplitText(element, {
        type: 'words, chars',
        charsClass: 'char-wrapper',
    });

    return new SplitText(charsWrapper.chars, {
        type: 'chars',
        charsClass: 'char-inner',
    });
}

export function splitTextIntoWords(element: Element): SplitText {
    const wordsWrapper = new SplitText(element, {
        type: 'words',
        wordsClass: 'word-wrapper',
    });

    return new SplitText(wordsWrapper.words, {
        type: 'words',
        wordsClass: 'word-inner',
    });
}
