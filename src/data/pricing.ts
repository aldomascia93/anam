/** Pricing plans used by `PricingSection` (ported from `sections/PricingSection.astro`). */

export type PricingPlan = {
    title: string;
    text: string;
    textSmall: string;
    price: string;
    toggleAddedPrice: string;
    toggleChecked: string;
    toggleName: string;
    priceDescription: string;
    addonTitle: string;
    addonText: string;
    included: string[];
    buttonTitle: string;
};

/** Port of `pricing1` — the switchable cards on `/home-4/`. */
export type PricingSwitchPlan = {
    title: string;
    text: string;
    price: string;
    priceMonthly?: string;
    priceProject?: string;
    priceDescription: string;
    descriptionMonthly?: string;
    descriptionProject?: string;
    included: string[];
    buttonTitle: string;
};

export const pricingSwitch1: PricingSwitchPlan[] = [
    {
        title: 'Standard.PKG',
        text: 'A flexible creative partnership for brands that need consistent design support.',
        price: '$3,500',
        priceMonthly: '$3,500',
        priceProject: '$2,400',
        priceDescription: '/month',
        descriptionMonthly: '/month',
        descriptionProject: '/project',
        included: [
            'One active project at a time',
            '72-hour average turnaround',
            'UI/UX design & creative direction',
            'Unlimited design iterations',
            'Team collaboration',
        ],
        buttonTitle: 'Get started with Standard',
    },
    {
        title: 'Growth.PKG',
        text: 'A dedicated creative partner for brands building and scaling digital experiences.',
        price: '$6,500',
        priceMonthly: '$6,500',
        priceProject: '$3,200',
        priceDescription: '/month',
        descriptionMonthly: '/month',
        descriptionProject: '/project',
        included: [
            'Two active projects at a time',
            'Priority project delivery',
            'Website design & development',
            'Framer & Webflow builds',
            'Custom motion & interactions',
            'Team collaboration',
        ],
        buttonTitle: 'Get started with Growth',
    },
    {
        title: 'Brand Sprint',
        text: 'A complete identity system built to help your brand launch with confidence.',
        price: '$12,000',
        priceDescription: '/project',
        included: [
            'Strategy & positioning',
            'Logo identity',
            'Color & typography system',
            'Graphic language',
            'Motion direction',
            'Landing page design',
            'Complete brand guidelines',
        ],
        buttonTitle: 'Get started with Brand',
    },
];

export const homePricing: PricingPlan[] = [
    {
        title: 'Studio.PKG',
        text: 'A complete digital package for brands looking to build a distinctive online presence.',
        textSmall: 'A complete solution for launching your next website',
        price: '$3,550',
        toggleAddedPrice: '$1,260',
        toggleChecked: '$4,810',
        toggleName: 'pricing',
        priceDescription: '/project',
        addonTitle: 'SEO Growth Package',
        addonText: 'Improve your online presence with technical SEO, content optimization, and performance improvements.',
        included: [
            'Custom website design',
            'Framer & Webflow development',
            'Advanced animations & interactions',
            'Responsive optimization',
            'SEO-ready structure',
            'Performance optimization',
            'Post-launch support',
        ],
        buttonTitle: 'Get started with Studio',
    },
    {
        title: 'Partner.PKG',
        text: 'A dedicated creative partnership for brands that need continuous design, development, and digital growth.',
        textSmall: 'Ongoing support for brands ready to grow and evolve',
        price: '$5,200',
        toggleAddedPrice: '$1,260',
        toggleChecked: '$6,460',
        toggleName: 'pricing2',
        priceDescription: '/month',
        addonTitle: 'SEO Growth Package',
        addonText: 'Improve your online presence with technical SEO, content optimization, and performance improvements.',
        included: [
            'Ongoing design & development',
            'Unlimited creative requests',
            'Website updates & improvements',
            'New pages and features',
            'Custom animations & interactions',
            'Performance optimization',
            'Priority support',
        ],
        buttonTitle: 'Get started with Partner',
    },
];
