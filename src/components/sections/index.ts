/**
 * Root sections barrel — **server pages only**.
 *
 * Client components must import leaf modules directly
 * (`@/components/sections/hero/Hero`), never this barrel: a barrel pulls every
 * domain into the client graph.
 */
export * from './common';
export * from './cta';
export * from './hero';
export * from './partners';
export * from './portfolio';
export * from './pricing';
export * from './scroll';
export * from './services';
export * from './schedule';
