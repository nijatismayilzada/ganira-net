import Container from '../components/container'
import Header from '../components/header'
import Seo from '../components/seo'
import ArticlePreview from '../components/article-preview'
import {compressImage, generateRss, generateSitemap, getAllArticles} from '../lib/build-lib'
import {getLocalSeo} from '../lib/seo-config'
import Hero from '../components/hero'

export default function Index({articles, categories, localSeo}) {
    const canonicalPath = localSeo.locale === 'en' ? '/' : `/${localSeo.locale}`
    const seo = {
        ...localSeo,
        ogType: 'website',
        canonicalPath,
    }

    return (
        <>
            <Seo seo={seo}/>

            <Header categories={categories} localSeo={localSeo}/>
            <Hero title={localSeo.metaTitle} image="/assets/background.jpeg"/>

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

export async function getStaticProps({locale}) {
    const allArticles = getAllArticles([
        'title',
        'description',
        'category',
        'locale',
        'image',
        'date',
        'slug',
        'content',
    ])

    const articles = allArticles.filter((article) => article.locale === locale)
    const categories = [...new Set(articles.map((article) => article.category).filter(Boolean))]
    const localSeo = getLocalSeo(locale)

    for (const article of articles) {
        const images = article.content.match(/\]\(\/article\/([^)]+)\)/g)
        if (images) {
            for (const image of images) {
                await compressImage(image.slice(2, -1), article.slug)
            }
        }
        await compressImage(article.image, article.slug)
    }

    generateRss(articles, localSeo)
    generateSitemap(allArticles)

    const previewArticles = articles.map(({content: _content, ...rest}) => rest)

    return {
        props: {articles: previewArticles, categories, localSeo},
    }
}
