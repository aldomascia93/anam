/**
 * `data-*` hooks used by CSS and the animation layer (`data-anim`, `data-parallax`, ...).
 *
 * React components do not inherit DOM attributes from their prop types, so any
 * component that can receive a data hook opts in with `& DataAttributes`.
 */
export type DataAttributes = {
    [key: `data-${string}`]: string | number | boolean | undefined;
};
