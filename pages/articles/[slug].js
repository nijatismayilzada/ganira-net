import {useRouter} from 'next/router'
import ErrorPage from 'next/error'
import Container from '../../components/container'
import Seo from '../../components/seo'
import Header from '../../components/header'
import {getAllArticles} from '../../lib/build-lib'
import {getLocalSeo} from '../../lib/seo-config'
import DateFormatter from '../../components/date-formatter'
import Hero from '../../components/hero'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import DisqusComments from '../../components/disqus'
import Markdown from 'react-markdown'

export default function Article({article, categories, localSeo}) {
    const router = useRouter()
    if (!router.isFallback && !article?.slug) {
        return <ErrorPage statusCode={404}/>
    }

    const prefix = localSeo.locale === 'en' ? '' : `/${localSeo.locale}`
    const seo = {
        metaTitle: article.title,
        metaDescription: article.description,
        locale: localSeo.locale,
        shareImage: article.image || '',
        ogType: 'article',
        canonicalPath: `${prefix}/articles/${encodeURIComponent(article.slug)}`,
    }

    return (
        <>
            <Seo seo={seo}/>

            <Header categories={categories} localSeo={localSeo}/>
            <Hero title={article.title} image={article.image}/>

            <Container>
                <div className="box">
                    <article className="media">
                        <div className="media-content">
                            <div className="content">
                                <h2 className="title is-3">{article.title}</h2>
                                <h3 className="subtitle is-5">{article.category}</h3>

                                <small>
                                    <DateFormatter dateString={article.date}/>
                                </small>
                                <br/>
                                <br/>

                                <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                                    {article.content}
                                </Markdown>

                                <br/>
                                <br/>
                                <br/>

                                <DisqusComments article={article}/>
                            </div>
                        </div>
                    </article>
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
        'content',
    ]).filter((article) => article.locale === locale)

    const categories = [...new Set(articles.map((article) => article.category).filter(Boolean))]
    const localSeo = getLocalSeo(locale)
    const article = articles.find((item) => item.slug === params.slug)

    if (!article) {
        return {notFound: true}
    }

    return {
        props: {
            article,
            categories,
            localSeo,
        },
    }
}

export async function getStaticPaths() {
    const articles = getAllArticles(['slug', 'locale'])

    return {
        paths: articles.map((article) => ({
            params: {
                slug: article.slug,
            },
            locale: article.locale,
        })),
        fallback: false,
    }
}
