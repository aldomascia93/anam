import { Accordion } from '@/components/blocks/Accordion';
import { Image } from '@/components/ui/Image';
import { Plus } from '@/components/ui/Plus';
import { Tag } from '@/components/ui/Tag';
import type { ServiceAccordion } from '@/data/services';
import { cn } from '@/lib/cn';

export type ServicesAccordion2Props = {
    data: readonly ServiceAccordion[];
    className?: string;
};

/** Accordion list of services. Port of `sections/ServicesAccordion2.astro`. */
export function ServicesAccordion2({ data, className }: ServicesAccordion2Props) {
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
                                <div className="col-span-7 max-md:row-1 md:col-span-3 hidden md:block">
                                    <div className="flex items-center gap-2 text-13 md:text-14 leading-100 text-content-1">
                                        <span>Service</span>
                                        <span>{number}</span>
                                    </div>
                                </div>

                                <div className="col-span-7 max-md:row-2 md:col-span-7">
                                    <div className="hover-textSlide hover-list-title text-20 md:text-24 max-md:leading-120 font-medium -tracking-2 text-title-1">
                                        <span className="hover-textSlide__wrap">
                                            <span className="hover-textSlide__text">
                                                {item.title}
                                            </span>
                                        </span>
                                    </div>
                                </div>

                                <div className="col-span-5 max-md:row-[1/span_2] md:col-[11/-1] place-items-end">
                                    <div className="flex items-center gap-3 md:gap-6">
                                        <Plus size="sm" line="sm" />
                                        <Image
                                            src={item.img}
                                            alt={item.alt}
                                            width={60}
                                            height={60}
                                            sizes="(min-width: 768px) 60px, 32px"
                                            className="hover-list-image size-8 md:size-15 rounded-16 object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ),
                    content: (
                        <div className="py-0 md:py-10">
                            <div className="grid-main">
                                <div className="col-span-full md:col-span-3 hidden md:block">
                                    <div className="md:flex items-center gap-2 text-13 md:text-14 leading-100 text-content-1">
                                        <span>Service</span>
                                        <span>{number}</span>
                                    </div>
                                </div>

                                <div className="col-span-full md:col-span-5">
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
                                        className="max-w-[16ch] text-28 sm:text-40 lg:text-48 leading-120 font-medium"
                                        data-title
                                    >
                                        {item.title}
                                    </h3>

                                    <p className="max-w-[34ch] mt-4 md:mt-8" data-text>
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
                                        data-tags
                                    >
                                        {item.tags.slice(0, 4).map((tag) => (
                                            <Tag key={tag} text={tag} />
                                        ))}
                                    </div>
                                </div>

                                <div className="col-span-full md:col-[9/-1]">
                                    <div className="w-full md:pl-22 max-sm:mt-6">
                                        <div
                                            className="overflow-clip relative w-full aspect-2/1 md:aspect-2/3 rounded-20 lg:rounded-24"
                                            data-image-wrap
                                        >
                                            <Image
                                                src={item.img}
                                                alt={item.alt}
                                                sizes="(min-width: 768px) 26vw, 100vw"
                                                className="size-full object-cover"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ),
                };
            })}
        />
    );
}
