/** Port of `plinth-html/src/data/faqQuestions.json`. */

export type FaqQuestion = {
    title: string;
    text: string;
};

export const faqQuestions: FaqQuestion[] = [
    {
        title: 'How do we get started?',
        text: "We begin with a discovery call to understand your goals, timeline, and requirements. After that, we'll outline the project scope and next steps.",
    },
    {
        title: 'How long does a typical project take?',
        text: "Timelines depend on the project's complexity, but most projects are completed within a few weeks. You'll receive a clear schedule before work begins.",
    },
    {
        title: 'Can the project scope change later?',
        text: "Yes. If your needs evolve during the project, we'll discuss the changes, update the scope, and adjust the timeline if necessary.",
    },
    {
        title: 'Do you work with international clients?',
        text: 'Absolutely. We collaborate with clients worldwide using online meetings, email, and project management tools.',
    },
    {
        title: 'How do you handle revisions?',
        text: 'Revisions are included according to the agreed project scope. Our goal is to refine the work until it aligns with your expectations.',
    },
    {
        title: 'What happens after the project is finished?',
        text: "You'll receive all agreed deliverables, and we're available for future updates, maintenance, or additional work if needed.",
    },
];
