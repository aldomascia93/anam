/** Port of `plinth-html/src/data/steps.js` (home-1 list). */

export type Step = {
    number: string;
    title: string;
    text: string;
};

export const steps: Step[] = [
    {
        number: '01.',
        title: 'Raw Discovery',
        text: 'We start by understanding your brand, goals, audience, and challenges to uncover opportunities for meaningful growth.',
    },
    {
        number: '02.',
        title: 'Concept & Vector',
        text: 'Together, we shape a clear strategy and creative direction that guides every decision moving forward.',
    },
    {
        number: '03.',
        title: 'Form & Function',
        text: 'From visual identities to digital experiences, we craft thoughtful solutions that balance creativity and purpose.',
    },
    {
        number: '04.',
        title: 'Polish & Launch',
        text: 'We refine, launch, and support the final product, ensuring every detail performs as intended across every touchpoint.',
    },
];

export type ProcessStep = {
    img: string;
    alt: string;
    title: string;
    text: string;
};

export type ScrollStep = {
    title: string;
};

export type Step4 =
    | { empty: true }
    | {
          empty?: false;
          number: string;
          title: string;
          text: string;
      };
