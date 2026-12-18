import { Image } from '@/components/ui/Image';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type ClientCardProps = DataAttributes & {
    size?: 'loose' | 'sm' | 'md' | 'lg';
    className?: string;
    noCaptions?: boolean;
    index?: number;
    img: string;
    imgLight: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
};

const variants = {
    loose: {
        logoSize: 'max-sm:h-5',
        contentWrap: 'text-10 sm:text-14',
    },
    sm: {
        logoSize: 'max-sm:h-6 h-8',
        contentWrap: 'text-10 md:text-12 p-3 md:p-5 lg:p-6',
    },
    md: {
        logoSize: 'max-sm:h-5 h-8',
        contentWrap: 'text-12 sm:text-14 p-5 sm:p-8',
    },
    lg: {
        logoSize: 'max-sm:h-5',
        contentWrap: 'text-12 sm:text-14 p-5 sm:p-8',
    },
} as const;

/** Logo tile on the clients grid. */
export function ClientCard({
    size = 'lg',
    className = 'bg-card-1 aspect-square',
    noCaptions = false,
    index,
    img,
    imgLight,
    alt,
    caption,
    width,
    height,
    ...props
}: ClientCardProps) {
    const variant = variants[size];

    return (
        <div className={cn('relative flex justify-center items-center rounded-16 sm:rounded-24', className)} {...props}>
            <div className={cn('relative flex justify-center items-center', variant.logoSize)}>
                <Image
                    src={img}
                    alt={alt}
                    width={width}
                    height={height}
                    className="size-full dark:invisible"
                />
                <Image
                    src={imgLight}
                    alt={alt}
                    width={width}
                    height={height}
                    className="size-full absolute invisible dark:visible"
                />
            </div>

            {!noCaptions ? (
                <div
                    className={cn(
                        'absolute inset-0 flex justify-between text-content-1',
                        variant.contentWrap,
                    )}
                >
                    <div>{index ? String(index).padStart(2, '0') : null}</div>
                    <div className="self-end">{caption}</div>
                </div>
            ) : null}
        </div>
    );
}
