import { notFound } from 'next/navigation';

/** The menu links to `/404/`; render the global not-found page with a 404 status. */
export default function NotFoundRoute(): never {
    notFound();
}
