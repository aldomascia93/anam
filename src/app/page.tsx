import { redirect } from 'next/navigation';

import { routes } from '@/lib/routes';

/**
 * Envato package root.
 *
 * The demo showcase is not shipped with the template, so `/` opens the first
 * demo instead. `redirect()` prepends `NEXT_PUBLIC_BASE_PATH` on the server.
 */
export default function HomePage() {
    redirect(routes.home1);
}
