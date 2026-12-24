/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    poweredByHeader: false,
    staticPageGenerationTimeout: 180,
    outputFileTracingExcludes: {
        '*': [
            './_articles/**/*',
            './public/**/*',
            './node_modules/sharp/**/*',
            './node_modules/@img/**/*',
        ],
    },
    i18n: {
        locales: ['en', 'az'],
        defaultLocale: 'en',
    },
    sassOptions: {
        quietDeps: true,
        silenceDeprecations: [
            'color-functions',
            'global-builtin',
            'if-function',
            'import',
            'legacy-js-api',
        ],
    },
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    {key: 'X-Content-Type-Options', value: 'nosniff'},
                    {key: 'X-Frame-Options', value: 'DENY'},
                    {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
                    {
                        key: 'Permissions-Policy',
                        value: 'camera=(), microphone=(), geolocation=()',
                    },
                    {
                        key: 'Strict-Transport-Security',
                        value: 'max-age=63072000; includeSubDomains; preload',
                    },
                ],
            },
        ]
    },
}

export default nextConfig
