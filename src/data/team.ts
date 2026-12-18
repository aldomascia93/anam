/** Port of `plinth-html/src/data/team.json`. */

export type TeamMember = {
    grid: string;
    img: { avatar: string; portrait: string };
    alt: string;
    text: string;
    name: string;
    position: string;
};

export const team: TeamMember[] = [
    {
        "grid": "col-span-6 sm:col-span-6 lg:col-[4/span_3]",
        "img": {
            "avatar": "team/avatars/1.webp",
            "portrait": "team/portraits/1.webp"
        },
        "alt": "Portrait of Adrian Keller",
        "text": "Likes simple ideas and good execution.",
        "name": "Adrian Keller",
        "position": "Founder & Creative Director"
    },
    {
        "grid": "col-span-6 sm:col-span-6 lg:col-span-3",
        "img": {
            "avatar": "team/avatars/2.webp",
            "portrait": "team/portraits/2.webp"
        },
        "alt": "Portrait of Matteo Ricci",
        "text": "Pays attention to the little things.",
        "name": "Matteo Ricci",
        "position": "Visual Designer"
    },
    {
        "grid": "col-span-6 sm:col-span-6 lg:col-span-3",
        "img": {
            "avatar": "team/avatars/3.webp",
            "portrait": "team/portraits/3.webp"
        },
        "alt": "Portrait of Elena Moreau",
        "text": "Always looking for the right visual direction.",
        "name": "Elena Moreau",
        "position": "Art Director"
    },
    {
        "grid": "col-span-6 sm:col-span-6 lg:col-span-3",
        "img": {
            "avatar": "team/avatars/4.webp",
            "portrait": "team/portraits/4.webp"
        },
        "alt": "Portrait of Nora Stein",
        "text": "Makes things easier to understand.",
        "name": "Nora Stein",
        "position": "UX Designer"
    },
    {
        "grid": "col-span-6 sm:col-span-6 lg:col-span-3",
        "img": {
            "avatar": "team/avatars/5.webp",
            "portrait": "team/portraits/5.webp"
        },
        "alt": "Portrait of Lucas Meyer",
        "text": "Enjoys turning designs into real things.",
        "name": "Lucas Meyer",
        "position": "Creative Developer"
    },
    {
        "grid": "col-span-6 sm:col-span-6 lg:col-span-3",
        "img": {
            "avatar": "team/avatars/6.webp",
            "portrait": "team/portraits/6.webp"
        },
        "alt": "Portrait of Amelia Roth",
        "text": "Keeps projects moving and people on track.",
        "name": "Amelia Roth",
        "position": "Client Manager"
    }
];
