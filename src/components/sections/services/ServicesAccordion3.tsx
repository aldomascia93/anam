import { Accordion } from '@/components/blocks/Accordion';
import { Image } from '@/components/ui/Image';
import { Plus } from '@/components/ui/Plus';
import { Tag } from '@/components/ui/Tag';
import type { ServiceAccordion } from '@/data/services';
import { cn } from '@/lib/cn';

export type ServicesAccordion3Props = {
    data: readonly ServiceAccordion[];
    className?: string;
};

/** Accordion list of services with the image on the left. Port of `sections/ServicesAccordion3.astro`. */
export function ServicesAccordion3({ data, className }: ServicesAccordion3Props) {
    return (
        <Accordion
            className={cn('*:first:border-t', className)}
            itemClassName="border-b border-line-1 py-6 md:py-5"
            variant="list"
            data-accordion-switch
            data-module="accordion-list-1"
            data-accordion-list-1=""
            items={data.map((item, index) => {
                const number = `${String(index + 1).padStart(2, '0')}.`;

                return {
                    trigger: (
                        <div className="hover-list-1">
                            <div className="grid-main items-center">
                                <div className="col-span-1 md:col-span-6">
                                    <div className="flex items-center gap-3 md:gap-4 lg:gap-6">
                                        <Image
                                            src={item.img}
                                            alt={item.alt}
                                            width={60}
                                            height={60}
                                            sizes="(min-width: 768px) 60px, 32px"
                                            className="hover-list-image size-8 md:size-15 rounded-16 object-cover"
                                        />

                                        <div className="hidden sm:flex items-center gap-2 text-12 md:text-14 leading-100 font-medium text-content-1">
                                            <span>Service</span>
                                            <span>{number}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-9 md:col-span-5">
                                    <div className="hover-textSlide hover-list-title text-20 md:text-24 max-md:leading-120 font-medium max-sm:ml-4 -tracking-2 text-title-1">
                                        <span className="hover-textSlide__wrap">
                                            <span className="hover-textSlide__text">
                                                {item.title}
                                            </span>
                                        </span>
                                    </div>
                                </div>

                                <div className="col-span-2 md:col-[-2/-1] place-items-end">
                                    <Plus size="sm" line="sm" />
                                </div>
                            </div>
                        </div>
                    ),
                    content: (
                        <div className="py-0 md:py-10">
                            <div className="grid-main gap-y-8">
                                <div className="col-span-full md:col-span-4 lg:col-span-3">
                                    <div className="w-full max-sm:mt-6">
                                        <div
                                            className="overflow-clip relative w-full aspect-2/1 md:aspect-2/3 rounded-20 lg:rounded-24"
                                            data-image-wrap
                                        >
                                            <Image
                                                src={item.img}
                                                alt={item.alt}
                                                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw"
                                                className="size-full object-cover"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-full md:col-[7/-2]">
                                    <button
                                        type="button"
                                        className="flex items-center gap-2 w-full mb-4 md:mb-6 lg:mb-15"
                                        data-close
                                    >
                                        <span className="size-1.5 rounded-full bg-surface-3" />

                                        <span className="text-12 font-semibold uppercase tracking-2">
                                            Close
                                        </span>
                                    </button>

                                    <h3
                                        className="max-w-[16ch] text-28 md:text-32 lg:text-48 leading-100 font-medium"
                                        data-title
                                    >
                                        {item.title}
                                    </h3>

                                    <p
                                        className="max-w-[32ch] mt-4 md:mt-6 lg:mt-10"
                                        data-text
                                    >
                                        {item.text}
                                    </p>

                                    <div
                                        className="text-12 leading-100 tracking-2 uppercase text-content-1 mt-6 md:mt-8 lg:mt-12 mb-4 md:mb-5"
                                        data-caption
                                    >
                                        Subservices
                                    </div>

                                    <div
                                        className="max-w-[320px] flex gap-x-1.5 gap-y-2.5 flex-wrap"
                                        data-el
                                        data-tags
                                    >
                                        {item.tags.slice(0, 4).map((tag) => (
                                            <Tag key={tag} text={tag} />
                                        ))}
                                    </div>
                                </div>

                                <div className="col-span-full md:col-[-2/-1] justify-self-end hidden md:block">
                                    <Plus size="sm" line="sm" />
                                </div>
                            </div>
                        </div>
                    ),
                };
            })}
        />
    );
}
