/** Port of `plinth-html/src/data/clients.js` (home-1 list). */

export type Client = {
    img: string;
    imgLight: string;
    alt: string;
    caption: string;
    /** Intrinsic size of the logo SVG, used by `next/image`. */
    width: number;
    height: number;
};

const names = ['1.svg', '2.svg', '3.svg', '4.svg', '5.svg', '6.svg'];

const sizes = [
    { width: 202, height: 48 },
    { width: 158, height: 47 },
    { width: 159, height: 45 },
    { width: 172, height: 43 },
    { width: 183, height: 43 },
    { width: 145, height: 47 },
];

export const clients: Client[] = names.map((name, index) => ({
    img: `clients/dark/${name}`,
    imgLight: `clients/light/${name}`,
    alt: 'client logo',
    caption: '2026',
    ...sizes[index],
}));

/** Port of `clientsPersonal` — the eight-tile personal grid on `/home-5/`. */
export const clientsPersonal: Client[] = [...clients, clients[0], clients[1]];
