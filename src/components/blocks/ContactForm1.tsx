import { Button } from '@/components/ui/Button';
import { Form } from '@/components/ui/forms/Form';
import { FormField } from '@/components/ui/forms/FormField';
import { RadioGroup } from '@/components/ui/forms/RadioGroup';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type ContactForm1Props = DataAttributes & {
    className?: string;
};

/**
 * Contact form with service pills. Port of `blocks/ContactForm1.astro`.
 *
 * P9 owns the submit contract; until then this renders markup and styles only.
 */
export function ContactForm1({ className, ...props }: ContactForm1Props) {
    const copy = siteCopy.contactForm;

    return (
        <Form
            action="#"
            className={cn('grid-main gap-6 md:gap-12', className)}
            data-module="ajax-form"
            data-ajax-form=""
            {...props}
        >
            <RadioGroup
                className="col-span-full max-w-[700px]"
                label={copy.servicesLabel}
                name="services"
                options={copy.services.map((service) => ({
                    label: service,
                    value: service,
                }))}
            />

            <FormField
                className="col-span-full md:col-span-6"
                control="input"
                label={copy.name}
                name="name"
                placeholder={copy.namePlaceholder}
                required
            />

            <FormField
                className="col-span-full md:col-span-6"
                control="input"
                type="email"
                label={copy.email}
                name="email"
                placeholder={copy.emailPlaceholder}
                required
            />

            <FormField
                className="col-span-full"
                control="textarea"
                label={copy.details}
                name="project-details"
                rows={4}
                placeholder={copy.detailsPlaceholder}
            />

            <div className="col-span-full">
                <div className="flex flex-wrap items-center gap-5">
                    <Button type="submit" className="-lg -outline -button-type-1 max-sm:w-full">
                        {copy.submit}
                    </Button>

                    <div className="text-14 leading-150 text-content-1">
                        {copy.privacy.lead}
                        <br className="block" /> to our{' '}
                        <a href={copy.privacy.href} className="text-white font-medium">
                            {copy.privacy.linkLabel}
                        </a>
                        {copy.privacy.tail}
                    </div>
                </div>
            </div>
        </Form>
    );
}
