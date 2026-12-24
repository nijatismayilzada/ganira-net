export const SITE_URL = 'https://ganira.net'

export const defaultSeo = [
    {
        metaTitle: 'Living the life of miracles...',
        metaDescription: 'ganira.net - a personal lifestyle blog',
        locale: 'en',
        shareImage: '/assets/background.jpeg',
    },
    {
        metaTitle: 'Living the life of miracles...',
        metaDescription: 'ganira.net - Şəxsi blog',
        locale: 'az',
        shareImage: '/assets/background.jpeg',
    },
]

export function getLocalSeo(locale) {
    return defaultSeo.find((seo) => seo.locale === locale) || defaultSeo[0]
}
