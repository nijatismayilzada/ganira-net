import Container from '../../components/container'
import Header from '../../components/header'
import Seo from '../../components/seo'
import ArticlePreview from '../../components/article-preview'
import {getAllArticles} from '../../lib/build-lib'
import {getLocalSeo} from '../../lib/seo-config'
import Hero from '../../components/hero'

export default function Category({articles, categories, localSeo, currentCategory}) {
    const prefix = localSeo.locale === 'en' ? '' : `/${localSeo.locale}`
    const seo = {
        ...localSeo,
        metaTitle: `${currentCategory} - ganira.net`,
        ogType: 'website',
        canonicalPath: `${prefix}/categories/${encodeURIComponent(currentCategory)}`,
    }

    return (
        <>
            <Seo seo={seo}/>

            <Header categories={categories} localSeo={localSeo}/>
            <Hero title={currentCategory} image="/assets/background.jpeg"/>

            <Container>
                <div className="columns is-multiline">
                    {articles.map((article) => (
                        <ArticlePreview
                            key={article.slug}
                            title={article.title}
                            date={article.date}
                            slug={article.slug}
                            description={article.description}
                            image={article.image}
                        />
                    ))}
                </div>
            </Container>
        </>
    )
}

export async function getStaticProps({params, locale}) {
    const articles = getAllArticles([
        'title',
        'description',
        'category',
        'locale',
        'image',
        'date',
        'slug',
    ]).filter((article) => article.locale === locale)

    const currentCategory = params.slug
    const articlesOfCategory = articles.filter((article) => article.category === currentCategory)
    const categories = [...new Set(articles.map((article) => article.category).filter(Boolean))]
    const localSeo = getLocalSeo(locale)

    return {
        props: {articles: articlesOfCategory, categories, localSeo, currentCategory},
    }
}

export async function getStaticPaths() {
    const articles = getAllArticles(['category', 'locale'])
    const seen = new Set()
    const paths = []

    for (const article of articles) {
        if (!article.category || !article.locale) continue
        const key = `${article.locale}:${article.category}`
        if (seen.has(key)) continue
        seen.add(key)
        paths.push({
            params: {
                slug: article.category,
            },
            locale: article.locale,
        })
    }

    return {
        paths,
        fallback: false,
    }
}
