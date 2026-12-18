/** Port of `plinth-html/src/data/stats.js` (shared counters). */

export type Stat = {
    number: string;
    title: string;
    text?: string;
};

export const stats: Stat[] = [
    {
        number: '7',
        title: 'Design & research',
        text: 'We build long-term partnerships through proven results.',
    },
    {
        number: '120',
        title: 'Development',
        text: 'We build long-term partnerships through proven results.',
    },
    {
        number: '48',
        title: 'Positional branding',
        text: 'We build long-term partnerships through proven results.',
    },
    {
        number: '4.9',
        title: 'Positional branding',
        text: 'We build long-term partnerships through proven results.',
    },
];

export const statsPersonal: Stat[] = [
    { number: '8+', title: 'Years creating digital experiences' },
    { number: '60+', title: 'Projects delivered worldwide' },
    { number: '32', title: 'Creative partnerships' },
    { number: '100%', title: 'Attention to detail' },
];
