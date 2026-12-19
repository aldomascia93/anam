import { Button } from '@/components/ui/Button';
import { Plus } from '@/components/ui/Plus';
import { Subtitle } from '@/components/ui/Subtitle';
import { general } from '@/data/general';
import { siteCopy } from '@/data/site';
import { routes } from '@/lib/routes';

/** CTA con invito a scriverci. */
export function CTA() {
    return (
        <div className="grid-main" data-anim-container>
            <div className="col-span-full lg:col-span-3 mb-6 md:mb-8 lg:mb-0">
                <Subtitle>{siteCopy.cta.subtitle}</Subtitle>
            </div>

            <div className="col-span-full lg:col-span-9 max-lg:-order-1 mb-15 lg:mb-20 xl:mb-25">
                <div className="flex justify-between">
                    <span className="text-12 sm:text-16 font-medium leading-120 uppercase -tracking-3">
                        {general.nameFancy}
                    </span>

                    <Plus size="sm" line="md" />
                </div>
            </div>

            <div className="col-span-full lg:col-[4/span_9]">
                <h2
                    data-anim="split-text delay-2"
                    className="max-w-[15ch] text-40 sm:text-60 lg:text-80 leading-100 font-medium"
                >
                    {siteCopy.cta.title}
                </h2>

                <div className="mt-10 lg:mt-12" data-anim="slide-up delay-3">
                    <Button href={routes.contact} className="-md -outline -button-type-1">
                        {siteCopy.cta.button}
                    </Button>
                </div>

                <div data-anim="line delay-4" className="max-w-[540px] h-px mt-10 lg:mt-18" />

                <p className="max-w-98 mt-8 lg:mt-12" data-anim="split-text delay-5">
                    {siteCopy.cta.text}
                </p>
            </div>
        </div>
    );
}
