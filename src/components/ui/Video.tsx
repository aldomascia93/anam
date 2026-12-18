import type { VideoHTMLAttributes } from 'react';

import { assetUrl } from '@/lib/getImage';
import type { DataAttributes } from '@/lib/types';

export type VideoProps = DataAttributes &
    Omit<VideoHTMLAttributes<HTMLVideoElement>, 'src'> & {
        src: string;
    };

/** Template video: resolves `src` through `assetUrl()` and renders an mp4 source. */
export function Video({ src, ...props }: VideoProps) {
    return (
        <video {...props}>
            <source src={assetUrl(src)} type="video/mp4" />
        </video>
    );
}
