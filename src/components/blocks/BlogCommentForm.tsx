import { Button } from '@/components/ui/Button';
import { Form } from '@/components/ui/forms/Form';
import { FormField } from '@/components/ui/forms/FormField';
import { blogSingle } from '@/data/blogSingle';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type BlogCommentFormCopy = typeof blogSingle.form;

export type BlogCommentFormProps = DataAttributes & {
    /** Form labels/placeholders from `data/blogSingle.ts`. */
    copy: BlogCommentFormCopy;
    className?: string;
};

/**
 * Article comment form. Port of `blocks/BlogCommentForm.astro`.
 *
 * P9 owns the submit contract; until then this renders markup and styles only.
 */
export function BlogCommentForm({ copy, className, ...props }: BlogCommentFormProps) {
    return (
        <Form action="#" className={cn('grid-main gap-6 md:gap-12', className)} {...props}>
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
                label={copy.message}
                name="message"
                rows={4}
                placeholder={copy.messagePlaceholder}
            />

            <div className="col-span-full">
                <div className="flex flex-wrap items-center gap-5">
                    <Button type="submit" className="-lg -outline -button-type-1 max-sm:w-full">
                        {copy.submit}
                    </Button>

                    <div className="text-14 leading-150 text-content-1">
                        {copy.privacy.lead}
                        <br className="block" /> to our{' '}
                        <a href="#" className="text-white font-medium">
                            {copy.privacy.linkLabel}
                        </a>
                        {copy.privacy.tail}
                    </div>
                </div>
            </div>
        </Form>
    );
}
