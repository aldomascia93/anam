import { notFound } from 'next/navigation';

/** Rotta `/404/`: mostra la pagina not-found con status 404. */
export default function NotFoundRoute(): never {
    notFound();
}
