import { Step } from '@/components/blocks/Step';
import { Subtitle } from '@/components/ui/Subtitle';
import { siteCopy } from '@/data/site';
import { steps } from '@/data/steps';

/** Percorso dell'allievo in quattro passi. */
export function StepsSection() {
    return (
        <>
            <div data-anim-container className="grid-main">
                <div className="col-span-full lg:col-span-3">
                    <Subtitle data-anim="slide-up delay-1">{siteCopy.process.subtitle}</Subtitle>
                </div>

                <div className="col-span-full sm:col-span-9">
                    <div data-anim="slide-up delay-2" className="max-w-[38ch] mt-6 lg:mt-0">
                        <h2 className="text-28 md:text-24 leading-110 md:leading-120">
                            {siteCopy.process.title}
                        </h2>
                    </div>
                </div>
            </div>

            <div className="max-sm:snapSlider grid-main gap-y-12 pt-section-inner-lg">
                {steps.map((step) => (
                    <div key={step.number} className="col-span-full sm:col-span-6 lg:col-span-3">
                        <Step {...step} />
                    </div>
                ))}
            </div>
        </>
    );
}
