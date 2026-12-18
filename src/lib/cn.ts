import { clsx, type ClassValue } from 'clsx';

/**
 * Joins class names and drops falsy values.
 * Replacement for Astro's `class:list={[...]}`.
 */
export function cn(...inputs: ClassValue[]): string {
    return clsx(inputs);
}
