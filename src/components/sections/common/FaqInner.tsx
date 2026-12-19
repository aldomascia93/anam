import { Faq } from '@/components/blocks/Faq';
import { Button } from '@/components/ui/Button';
import { Video } from '@/components/ui/Video';
import { faqQuestions } from '@/data/faq';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import { routes } from '@/lib/routes';

export type FaqInnerProps = {
    className?: string;
    /** Sovrascrive titolo, testo ed etichetta/link del pulsante della card (default: `siteCopy.faqInner`). */
    title?: string;
    text?: string;
    buttonLabel?: string;
    buttonHref?: string;
};

/** Sezione FAQ con card di contatto su sfondo video. */
export function FaqInner({ className, title, text, buttonLabel, buttonHref }: FaqInnerProps) {
    const copy = siteCopy.faqInner;

    return (
        <section className={cn(className)}>
            <div data-anim-container className="container">
                <div className="grid-main gap-y-12">
                    <div className="col-span-full lg:col-span-6 max-lg:order-2">
                        <div className="md:max-w-[340px]">
                            <div className="dark overflow-clip relative z-0 w-full aspect-3/4 sm:aspect-4/3 md:aspect-2/3 rounded-24 p-7">
                                <div data-anim="img-center delay-1" className="absolute inset-0 -z-1">
                                    <Video
                                        src="videos/bg.mp4"
                                        autoPlay
                                        muted
                                        playsInline
                                        loop
                                        className="scale-110 contrast-200 brightness-80 grayscale-100 blur-[20px] size-full object-cover"
                                    />
                                </div>

                                <div className="flex flex-col justify-between size-full">
                                    <div>
                                        <div data-anim="fade delay-3" className="flex justify-between">
                                            <div className="text-12 md:text-12 font-semibold uppercase text-body-1">
                                                {copy.label}
                                            </div>

                                            <div className="shrink-0 size-1.5 rounded-full bg-surface-3" />
                                        </div>

                                        <div
                                            data-anim="split-text delay-5"
                                            className="max-w-[16ch] text-24 md:text-20 leading-120 md:leading-130 font-medium mt-10 md:mt-15"
                                        >
                                            {title ?? copy.title}
                                        </div>

                                        <div
                                            data-anim="split-text delay-6"
                                            className="max-w-[24ch] text-14 leading-120 font-medium text-body-1 mt-6"
                                        >
                                            {text ?? copy.text}
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-y-4">
                                        <div data-anim="fade delay-7" className="inline-flex">
                                            <Button
                                                href={buttonHref ?? routes.contact}
                                                {...(buttonHref?.startsWith('http')
                                                    ? { target: '_blank', rel: 'noopener noreferrer' }
                                                    : {})}
                                                className="-sm -solid -button-type-1"
                                            >
                                                {buttonLabel ?? copy.button}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-full lg:col-span-6 max-lg:order-1">
                        <h2
                            data-anim="slide-up delay-1"
                            className="max-w-[14ch] text-40 md:text-60 xl:text-80 mb-6 md:mb-15"
                        >
                            {copy.heading}
                        </h2>

                        <Faq faq={faqQuestions} />
                    </div>
                </div>
            </div>
        </section>
    );
}
