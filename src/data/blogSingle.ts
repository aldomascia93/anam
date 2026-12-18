/** Port of the inline copy in `plinth-html/src/pages/blog-single.astro`. */

export type BlogCommentData = {
    img: string;
    alt: string;
    name: string;
    date: string;
    text: string;
};

export const blogComments: BlogCommentData[] = [
    {
        img: 'testimonials/avatars/1.webp',
        alt: 'Portrait of Daniel Carter',
        name: 'Daniel Carter',
        date: 'February 21, 2026',
        text: "This is so true. It's usually the small things that make a product feel really polished, even if you can't immediately point out what changed.",
    },
    {
        img: 'testimonials/avatars/3.webp',
        alt: 'Portrait of Sophie Martin',
        name: 'Sophie Martin',
        date: 'May 04, 2026',
        text: 'I think consistency is a huge part of this too. One good interaction is nice, but having that same level of care across the whole product makes a much bigger difference.',
    },
    {
        img: 'testimonials/avatars/2.webp',
        alt: 'Portrait of James Wilson',
        name: 'James Wilson',
        date: 'August 24, 2026',
        text: "The point about small decisions really resonated with me. Most of the work that makes a product better isn't necessarily the work users ever notice.",
    },
];

export const blogSingle = {
    readTime: '8 min read',
    excerpt:
        "Minimal interfaces aren't created by removing features—they're built by making better decisions. Here's what separates clean design from empty space.",
    article: {
        intro: [
            'People often associate memorable products with innovation. We celebrate bold ideas, unexpected interactions, and entirely new ways of solving familiar problems. Yet the products that become part of our everyday lives rarely succeed because they surprise us. More often, they succeed because they become predictable.',
            "Predictability is what allows us to stop thinking about an interface and start thinking about our task. The first time someone opens an application, they're learning its rules. Every interaction after that reinforces—or weakens—that understanding. A button that behaves consistently, a familiar navigation pattern, or an animation that explains where content came from all contribute to a growing sense of confidence. Over time, that confidence becomes trust.",
        ],
        title: ["Consistency Isn't", 'Repetition'],
        paragraphs: [
            'Consistency is frequently misunderstood as visual repetition. Teams create identical cards, identical spacing, and identical layouts, believing that uniformity alone will make a product feel cohesive. It rarely does.',
            "Real consistency lives beneath the surface. It's the logic that connects hundreds of independent decisions into one coherent experience. Apple has redesigned its operating systems countless times over the past two decades, yet each version still feels unmistakably familiar. Typography has evolved, icons have changed, and visual styles have shifted from skeuomorphism to flat design and beyond. What remained constant was the behavior of the interface. Users weren't asked to relearn the product because its underlying principles stayed the same.",
            "A design system isn't valuable because every button looks identical. It's valuable because every interaction follows the same reasoning.",
        ],
    },
    author: {
        bio: 'With years of experience blending creativity and strategy, she helps businesses stand out and connect with their audiences on a deeper level. When not designing, Johanna explores emerging trends in branding and shares her insights with the creative community.',
        socials: [
            { label: 'Linkedin', href: 'https://www.linkedin.com/' },
            { label: 'Behance', href: 'https://www.behance.net/' },
        ],
    },
    nav: {
        prev: 'Prev',
        next: 'Next',
    },
    comments: {
        title: '3 Comments',
        reply: 'Reply',
    },
    form: {
        title: 'What do you think?',
        name: 'Name',
        namePlaceholder: 'Gvendoline Pensilvania',
        email: 'Email',
        emailPlaceholder: 'gwenPens@gmail.com',
        message: 'Message',
        messagePlaceholder: 'Sup my man...',
        submit: 'Submit',
        privacy: {
            lead: 'By sending a message you agree',
            linkLabel: 'Privacy terms',
            tail: '.',
        },
    },
} as const;
