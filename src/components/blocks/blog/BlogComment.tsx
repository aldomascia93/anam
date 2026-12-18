import { Image } from '@/components/ui/Image';
import { Button } from '@/components/ui/Button';
import type { BlogCommentData } from '@/data/blogSingle';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type BlogCommentProps = DataAttributes & {
    data: BlogCommentData;
    /** Localized "Reply" label (copy lives in `data/blogSingle.ts`). */
    reply: string;
    className?: string;
};

/** Single article comment. Port of `blogPage/BlogComment.astro`. */
export function BlogComment({ data, reply, className, ...props }: BlogCommentProps) {
    return (
        <div className={cn('flex max-sm:flex-col gap-4 sm:gap-6', className)} {...props}>
            <Image
                src={data.img}
                alt={data.alt}
                width={72}
                height={72}
                sizes="(min-width: 768px) 72px, 64px"
                className="size-16 md:size-18 rounded-full object-cover"
            />

            <div>
                <h3 className="text-20 sm:text-24 leading-120 font-medium">{data.name}</h3>

                <div className="text-14 leading-100 font-medium text-content-1 mt-2">
                    {data.date}
                </div>

                <p className="text-16 sm:text-18 leading-160 mt-5">{data.text}</p>

                <Button className="mt-6">{reply}</Button>
            </div>
        </div>
    );
}
