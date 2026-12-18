import { defineConfig } from 'eslint/config';
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

export default defineConfig([
    ...nextCoreWebVitals,
    ...nextTypescript,
    {
        ignores: [
        'node_modules/**',
        '.next/**',
        'out/**',
        'public/assets/**',
        'scripts/parity/report/**',
        'scripts/parity/baseline/**',
        'scripts/parity/current/**',
    ],
    },
    {
        // Images render through the `next/image` wrapper in components/ui/Image.
        files: ['src/components/ui/Image.tsx'],
        rules: { '@next/next/no-img-element': 'off' },
    },
]);
