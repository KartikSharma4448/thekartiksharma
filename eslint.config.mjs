import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
    ...nextVitals,
    {
        rules: {
            'react/no-unescaped-entities': 'off',
            // React 19 Compiler rules conflict with existing Three.js/R3F ref mutations,
            // procedural randomness in memoized visuals, and SSR hydration guards.
            // Core rules-of-hooks remains enabled as an error.
            'react-hooks/purity': 'off',
            'react-hooks/set-state-in-effect': 'off',
            'react-hooks/immutability': 'off',
            'react-hooks/static-components': 'off',
            'react-hooks/refs': 'off',
        },
    },
    globalIgnores([
        '.next/**',
        'out/**',
        'build/**',
        'next-env.d.ts',
    ]),
]);
