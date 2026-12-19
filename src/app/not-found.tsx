import { PageLayout } from '@/components/layouts/PageLayout';
import { Button } from '@/components/ui/Button';
import { siteCopy } from '@/data/site';
import { routes } from '@/lib/routes';

/** 404 globale, per le rotte inesistenti e le chiamate a `notFound()`. */
export default function NotFound() {
    const copy = siteCopy.notFound;

    return (
        <PageLayout footer={null}>
            <section
                data-anim-container
                className="overflow-hidden relative z-0 h-screen flex items-center"
            >
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 size-[1840px] -z-1 bg-[radial-gradient(circle,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0)_65%)]" />

                <div className="container md:pt-15 xl:pt-25">
                    <h1
                        data-anim="slide-up"
                        className="text-60 md:text-80 lg:text-120 xl:text-180 leading-100 font-medium -tracking-5"
                    >
                        {copy.title}
                    </h1>

                    <div data-anim="line" className="h-px w-full bg-line-1 my-6 md:my-10 lg:my-15" />

                    <div className="grid-main">
                        <div className="col-span-full md:col-span-6">
                            <div
                                data-anim="slide-up delay-1"
                                className="text-12 lg:text-14 leading-100 tracking-2 uppercase font-medium text-content-1"
                            >
                                {copy.label}
                            </div>
                        </div>

                        <div className="col-span-full md:col-span-6 lg:col-span-5 xl:col-span-4">
                            <p
                                data-anim="split-text delay-1"
                                className="max-w-[32ch] md:text-18 lg:text-20 text-title-1 mt-5 md:mt-0"
                            >
                                <span className="hidden md:inline-block w-[6ch]" /> {copy.text}
                            </p>

                            <div data-anim="slide-up delay-3" className="mt-8 md:mt-12">
                                <Button href={routes.home} className="-md -solid -button-type-1">
                                    {copy.button}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
