import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = [
    {
        ignores: [
            '.next/**',
            'out/**',
            'build/**',
            'node_modules/**',
            'public/**',
        ],
    },
    ...nextCoreWebVitals,
    {
        rules: {
            // Static icons and compressed article images use native <img>
            '@next/next/no-img-element': 'off',
        },
    },
]

export default eslintConfig
