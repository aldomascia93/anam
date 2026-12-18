import { Button } from '@/components/ui/Button';
import { Subtitle } from '@/components/ui/Subtitle';
import { Tag } from '@/components/ui/Tag';
import { home4 } from '@/data/home4';
import { services1 } from '@/data/services';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type ServicesListProps = DataAttributes & {
    className?: string;
};

/** Port of `sections/ServicesList.astro`. */
export function ServicesList({ className, ...props }: ServicesListProps) {
    return (
        <section className={cn('', className)} {...props}>
            <div className="container">
                <div data-anim="slide-up delay-1" className="grid-main">
                    <div className="col-span-full lg:col-span-3">
                        <Subtitle className="lg:pt-4">{home4.services.subtitle}</Subtitle>
                    </div>

                    <div className="col-span-full lg:col-span-7">
                        <div className="mt-6 lg:mt-0">
                            <h2 className="text-60 sm:text-72 md:text-80 lg:text-100 xl:text-120 leading-95 -tracking-3">
                                {home4.services.title}
                            </h2>

                            <p className="max-w-[40ch] mt-6 md:mt-8 lg:mt-12">
                                <span className="font-medium text-title-1">
                                    {home4.services.textLead}
                                </span>{' '}
                                {home4.services.text}
                            </p>
                        </div>
                    </div>

                    <div className="col-span-full lg:col-[-3/-1] lg:justify-items-end">
                        <div className="mt-6 md:mt-10 lg:mt-4">
                            <Button
                                href={home4.services.button.href}
                                className="-md -solid -button-type-1"
                            >
                                {home4.services.button.label}
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-12 lg:gap-20 pt-section-inner-lg">
                    {services1.map((service, index) => (
                        <div key={service.title} data-anim="slide-up" className="space-y-12">
                            <div className="hidden lg:grid grid-main pt-0">
                                <div className="col-start-4">
                                    <div className="size-1.5 rounded-full bg-surface-3" />
                                </div>
                            </div>

                            <div className="grid-main">
                                <div className="col-span-full lg:col-span-3">
                                    <div className="text-14 sm:text-16 -tracking-1 text-content-1">
                                        {String(index).padStart(2, '0')}
                                    </div>
                                </div>

                                <div className="col-span-full lg:col-span-5">
                                    <div className="mt-5 lg:mt-0">
                                        <h3 className="max-w-[280px] text-28 md:text-32 leading-120 font-medium">
                                            {service.title}
                                        </h3>

                                        <p className="max-w-[340px] mt-5 lg:mt-6">
                                            {service.text}
                                        </p>
                                    </div>
                                </div>

                                <div className="col-span-full lg:col-span-4 xl:col-span-3">
                                    <div className="mt-7 lg:mt-0">
                                        <div className="text-10 md:text-12 leading-120 tracking-2 font-medium uppercase text-content-1">
                                            Subservices
                                        </div>

                                        <div className="flex gap-x-1 gap-y-1.5 flex-wrap mt-5">
                                            {service.tags.slice(0).map((tag) => (
                                                <Tag key={tag} text={tag} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
