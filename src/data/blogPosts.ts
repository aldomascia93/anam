/** Port of `plinth-html/src/data/blogPosts.js` (home-1 layout). */

import { routes } from '@/lib/routes';
import type { RoutePath } from '@/lib/routes';

export type BlogPost = {
    url: RoutePath;
    date: string;
    timeToRead: string;
    img: string;
    alt: string;
    tags: string[];
    title: string;
    text: string;
};

const posts: BlogPost[] = [
    {
        url: routes.blogSingle,
        date: 'February 20, 2026',
        timeToRead: '8 min read',
        img: 'blogPosts/1.webp',
        alt: 'Blog post image',
        tags: ['UX/UI', 'Product Design'],
        title: 'The Details That Shape Great Digital Products',
        text: "Great digital products are rarely defined by a single breakthrough. They're built through hundreds of thoughtful decisions that quietly improve every interaction.",
    },
    {
        url: routes.blogSingle,
        date: 'March 31, 2026',
        timeToRead: '4 min read',
        img: 'blogPosts/2.webp',
        alt: 'Blog post image',
        tags: ['Branding', 'User Experience'],
        title: 'Why Simplicity Is the Hardest Design Decision',
        text: 'Creating something simple takes far more intention than adding complexity. The best experiences come from knowing what to leave behind.',
    },
    {
        url: routes.blogSingle,
        date: 'May 04, 2026',
        timeToRead: '7 min read',
        img: 'blogPosts/4.webp',
        alt: 'Blog post image',
        tags: ['Process', 'Strategy'],
        title: 'From Concept to Launch: Our Creative Process',
        text: "Every successful project follows a different path, but the principles stay the same. Here's how we turn ideas into polished digital experiences from day one.",
    },
    {
        url: routes.blogSingle,
        date: 'May 18, 2026',
        timeToRead: '6 min read',
        img: 'blogPosts/3.webp',
        alt: 'Blog post image',
        tags: ['Process', 'Design'],
        title: 'Making Ideas Work: A Look Behind the Process',
        text: 'Good work rarely comes from a single idea. We look at how research, iteration, and a clear direction come together to shape a project from the first sketch to the final detail.',
    },
];

export const blogPosts1 = posts;

export type BlogCardData = BlogPost & {
    gridClass?: string;
    imgClass?: string;
};

export const blogPosts2: BlogCardData[] = posts.slice(0, 3).map((post, index) => {
    const layouts = [
        { gridClass: 'col-span-6 lg:col-span-3', imgClass: 'aspect-2/3 lg:aspect-square' },
        { gridClass: 'col-span-6 lg:col-span-3', imgClass: 'aspect-2/3 lg:aspect-3/5' },
        { gridClass: 'col-span-6 lg:col-span-6', imgClass: 'aspect-2/3 lg:aspect-5/3' },
    ];

    return { ...post, ...layouts[index] };
});

export type BlogPost3Data = BlogPost & {
    className: string;
};

/** Port of `blogPosts3` — the portrait grid on `/home-3/`. */
export const blogPosts3: BlogPost3Data[] = posts.map((post) => ({
    ...post,
    className: 'aspect-2/3',
}));

/** Port of `blogPosts4` — the latest-news grid on `/home-8/`. */
export const blogPosts4: BlogCardData[] = posts.map((post, index) => ({
    ...post,
    imgClass: ['aspect-3/4 lg:aspect-3/5', 'aspect-3/4 lg:aspect-1/1', 'aspect-3/4', 'aspect-3/4 lg:aspect-3/5'][
        index
    ],
}));
