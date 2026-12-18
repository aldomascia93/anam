import { Image } from '@/components/ui/Image';
import { team } from '@/data/team';
import type { DataAttributes } from '@/lib/types';

export type SingleQuoteProps = {
    className?: string;
    attrs?: {
        text?: DataAttributes;
        profile?: DataAttributes;
    };
};

/** Team quote with profile, used on home-1 and about pages. */
export function SingleQuote({ className, attrs = {} }: SingleQuoteProps) {
    const member = team[0];

    return (
        <div className={className}>
            <div
                className="max-w-[32ch] text-24 md:text-32 lg:text-40 leading-110 md:leading-120 -tracking-2 font-medium"
                {...attrs.text}
            >
                <span className="inline-block w-[3.5ch]" />
                “The strongest work comes from clear thinking. Our role is shaping complex ideas into
                experiences that connect, inspire, and endure.”
            </div>

            <div className="flex items-center gap-3 sm:gap-5 mt-6 lg:mt-10" {...attrs.profile}>
                <Image
                    src={member.img.avatar}
                    alt={member.alt}
                    width={80}
                    height={80}
                    sizes="56px"
                    className="size-14 rounded-full object-cover"
                />

                <div>
                    <div className="text-16 sm:text-18 leading-100 font-medium">{member.name}</div>

                    <div className="text-12 sm:text-14 leading-100 font-medium uppercase text-content-1 mt-1 md:mt-2">
                        {member.position}
                    </div>
                </div>
            </div>
        </div>
    );
}
