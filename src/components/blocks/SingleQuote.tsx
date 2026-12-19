import { singleQuote } from '@/data/singleQuote';
import type { DataAttributes } from '@/lib/types';

export type SingleQuoteProps = {
    className?: string;
    attrs?: {
        text?: DataAttributes;
        profile?: DataAttributes;
    };
};

/** Manifesto della compagnia (home e formazione), firmato con il nome di ANAM. */
export function SingleQuote({ className, attrs = {} }: SingleQuoteProps) {
    return (
        <div className={className}>
            <div
                className="max-w-[32ch] text-24 md:text-32 lg:text-40 leading-110 md:leading-120 -tracking-2 font-medium"
                {...attrs.text}
            >
                <span className="inline-block w-[3.5ch]" />
                {singleQuote.text}
            </div>

            <div className="mt-6 lg:mt-10" {...attrs.profile}>
                <div className="text-16 sm:text-18 leading-100 font-medium">{singleQuote.author}</div>

                <div className="text-12 sm:text-14 leading-100 font-medium uppercase text-content-1 mt-1 md:mt-2">
                    {singleQuote.role}
                </div>
            </div>
        </div>
    );
}
