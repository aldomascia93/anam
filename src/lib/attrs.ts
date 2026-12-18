import type { DataAttributes } from './types';

/**
 * Keeps only `data-*` props.
 *
 * Data objects are often spread into a component (`<BlogCard {...post} />`).
 * Fields that are not part of the component API (`tags`, `text`, `project`,
 * `grid`, …) must never reach the DOM as attributes.
 */
export function dataAttributes<T extends object>(props: T): DataAttributes {
    return Object.fromEntries(
        Object.entries(props).filter(
            ([key, value]) => key.startsWith('data-') && value !== undefined,
        ),
    ) as DataAttributes;
}
