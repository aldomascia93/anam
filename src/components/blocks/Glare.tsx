import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type GlareProps = DataAttributes & {
    className?: string;
};

/** Soft radial highlight used behind dark sections. */
export function Glare({ className, ...props }: GlareProps) {
    return (
        <div className={cn('absolute -z-1 pointer-events-none', className)} {...props}>
            <div className="size-[600px] md:size-[1000px] xl:size-[1940px] bg-[radial-gradient(circle,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0)_65%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0)_65%)]" />
        </div>
    );
}
