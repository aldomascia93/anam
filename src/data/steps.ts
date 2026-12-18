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

/** Port of `steps2` — the process list on `/home-4/`. */
export const steps2: ProcessStep[] = [
    {
        img: 'misc/3.webp',
        alt: 'alt',
        title: 'We find your direction',
        text: 'We get to the heart of your brand, define what sets you apart, and turn those insights into a clear creative direction for everything that follows.',
    },
    {
        img: 'misc/4.webp',
        alt: 'alt',
        title: 'We shape your identity',
        text: 'We turn your direction into a distinctive visual identity and digital experience that feels considered, builds trust, and gives your brand a presence.',
    },
    {
        img: 'misc/5.webp',
        alt: 'alt',
        title: 'We bring it to life',
        text: 'We design and build every detail with purpose, creating a polished website that feels effortless to use and gives your audience somewhere to engage.',
    },
    {
        img: 'misc/6.webp',
        alt: 'alt',
        title: 'We help you move forward',
        text: 'Once everything is live, your new digital presence becomes a foundation for growth, helping you attract better opportunities and evolve with confidence.',
    },
];

export type ScrollStep = {
    title: string;
};

/** Port of `steps3` — the scroll list on `/home-3/`. */
export const steps3: ScrollStep[] = [
    {
        title: 'We shape raw ideas into clear direction, finding the concept that gives every project its purpose.',
    },
    {
        title: 'We build with intention, turning thoughtful concepts into bold visuals, interactions, and digital experiences.',
    },
    {
        title: 'We refine every detail, balancing design, motion, and technology until everything feels just right.',
    },
    {
        title: 'We bring it all together, delivering a polished final product built to perform, connect, and last.',
    },
];

export type Step4 =
    | { empty: true }
    | {
          empty?: false;
          number: string;
          title: string;
          text: string;
      };

/** Port of `steps4` — the values grid on `/home-8/` (keeps the empty spacer slots). */
export const steps4: Step4[] = [
    {
        number: '01.',
        title: 'Raw Discovery',
        text: 'We start by understanding your brand, goals, audience, and challenges to uncover opportunities for meaningful growth.',
    },
    { empty: true },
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
    { empty: true },
    {
        number: '04.',
        title: 'Polish & Launch',
        text: 'We refine, launch, and support the final product, ensuring every detail performs as intended across every touchpoint.',
    },
    {
        number: '05.',
        title: 'Polish & Launch',
        text: 'We refine, launch, and support the final product, ensuring every detail performs as intended across every touchpoint.',
    },
];
