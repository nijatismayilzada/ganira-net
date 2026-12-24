import Head from 'next/head'
import {SITE_URL} from '../lib/seo-config'

function toAbsoluteUrl(url) {
    if (!url) return ''
    if (url.startsWith('http://') || url.startsWith('https://')) {
        return url
    }
    return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`
}

const Seo = ({seo}) => {
    const shareImage = toAbsoluteUrl(seo.shareImage)
    const canonicalUrl = seo.canonicalPath ? toAbsoluteUrl(seo.canonicalPath) : ''
    const ogType = seo.ogType || 'website'
    const locale = seo.locale || 'en'

    return (
        <Head>
            <title key="title">{seo.metaTitle}</title>
            <meta key="og:title" property="og:title" content={seo.metaTitle}/>
            <meta key="twitter:title" name="twitter:title" content={seo.metaTitle}/>
            <meta key="description" name="description" content={seo.metaDescription}/>
            <meta key="og:description" property="og:description" content={seo.metaDescription}/>
            <meta key="twitter:description" name="twitter:description" content={seo.metaDescription}/>
            <meta key="og:site_name" property="og:site_name" content="ganira.net"/>
            <meta key="og:type" property="og:type" content={ogType}/>
            {canonicalUrl && <link key="canonical" rel="canonical" href={canonicalUrl}/>}
            {canonicalUrl && <meta key="og:url" property="og:url" content={canonicalUrl}/>}
            {shareImage && <meta key="og:image" property="og:image" content={shareImage}/>}
            {shareImage && <meta key="twitter:image" name="twitter:image" content={shareImage}/>}
            {shareImage && <meta key="image" name="image" content={shareImage}/>}
            <meta
                key="twitter:card"
                name="twitter:card"
                content={shareImage ? 'summary_large_image' : 'summary'}
            />
            <link key="icon" rel="icon" href="/assets/glogo.png" type="image/png"/>
            <link
                key="rss"
                rel="alternate"
                type="application/rss+xml"
                title={`ganira.net RSS Feed (${locale})`}
                href={`/feed/rss-${locale}.xml`}
            />
        </Head>
    )
}

export default Seo
