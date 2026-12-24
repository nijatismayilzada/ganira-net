import Header from '../components/header'
import Hero from '../components/hero'
import Seo from '../components/seo'
import {getAllArticles} from '../lib/build-lib'
import {getLocalSeo} from '../lib/seo-config'

export default function AboutMe({categories, localSeo}) {
    const prefix = localSeo.locale === 'en' ? '' : `/${localSeo.locale}`
    const seo = {
        ...localSeo,
        shareImage: '/assets/aboutme-cover.jpg',
        ogType: 'profile',
        canonicalPath: `${prefix}/aboutme`,
    }

    return (
        <>
            <Seo seo={seo}/>
            <Header categories={categories} localSeo={localSeo}/>
            <main>
                <Hero title={localSeo.metaTitle} image="/assets/aboutme-cover.jpg"/>
            </main>
        </>
    )
}

export async function getStaticProps({locale}) {
    const articles = getAllArticles(['category', 'locale', 'date'])
        .filter((article) => article.locale === locale)

    const categories = [...new Set(articles.map((article) => article.category).filter(Boolean))]
    const localSeo = getLocalSeo(locale)

    return {
        props: {categories, localSeo},
    }
}
