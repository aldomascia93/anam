import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type StepProps = DataAttributes & {
    number: string;
    title: string;
    text: string;
    className?: string;
};

/** One process step; the animations are wired by the shared `[data-anim]` pass. */
export function Step({ number, title, text, className = 'max-w-[320px] max-xl:pr-10', ...props }: StepProps) {
    return (
        <div data-anim-container className={cn('', className)} {...props}>
            <div
                data-anim="slide-up delay-1"
                className="text-60 sm:text-80 lg:text-100 leading-100 font-medium -tracking-4"
            >
                {number}
            </div>

            <h3
                data-anim="split-text delay-2"
                className="text-18 sm:text-20 font-medium leading-120 xl:mt-10 mt-6"
            >
                {title}
            </h3>

            <p data-anim="split-text delay-3" className="mt-3">
                {text}
            </p>
        </div>
    );
}
