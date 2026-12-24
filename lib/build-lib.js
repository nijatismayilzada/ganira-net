import fs from 'fs'
import {dirname, join, resolve, sep} from 'path'
import {parse as parseYaml} from 'yaml'
import sharp from 'sharp'
import {SITE_URL} from './seo-config'

const articlesDirectory = resolve(process.cwd(), '_articles')
const publicDirectory = resolve(process.cwd(), 'public')
const FRONT_MATTER_REGEX = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/

function parseFrontMatter(fileContents) {
    const match = fileContents.match(FRONT_MATTER_REGEX)
    if (!match) {
        return {data: {}, content: fileContents}
    }

    const parsed = parseYaml(match[1])
    const data = parsed && typeof parsed === 'object' ? parsed : {}
    const content = fileContents.slice(match[0].length)
    return {data, content}
}

function escapeXml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;')
}

export function getArticleSlugs() {
    return fs
        .readdirSync(articlesDirectory, {withFileTypes: true})
        .filter((entry) => entry.isDirectory() && fs.existsSync(join(articlesDirectory, entry.name, 'article.md')))
        .map((entry) => entry.name)
}

export function getArticleBySlug(slug, fields = []) {
    const fullPath = resolve(articlesDirectory, String(slug), 'article.md')
    if (!fullPath.startsWith(`${articlesDirectory}${sep}`)) {
        throw new Error(`Invalid article slug: ${slug}`)
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const {data, content} = parseFrontMatter(fileContents)

    const items = {}

    // Ensure only the minimal needed data is exposed
    fields.forEach((field) => {
        if (field === 'slug') {
            items[field] = slug
        }
        if (field === 'content') {
            items[field] = content.replace(/\]\(\/?article\//g, '](/article/')
        }
        if (typeof data[field] !== 'undefined') {
            if (field === 'image') {
                items[field] = String(data[field]).replace(/^\/?article\//, '/article/')
            } else {
                items[field] = data[field]
            }
        }
    })

    return items
}

export function getAllArticles(fields = []) {
    const needsDate = fields.includes('date')
    const queryFields = needsDate ? fields : [...fields, 'date']

    const articles = getArticleSlugs()
        .map((slug) => getArticleBySlug(slug, queryFields))
        // sort articles by date in descending order
        .sort((article1, article2) => {
            if (article1.date === article2.date) return 0
            return article1.date > article2.date ? -1 : 1
        })

    if (needsDate) {
        return articles
    }

    return articles.map(({date: _date, ...rest}) => rest)
}

export async function compressImage(src, slug) {
    if (!src || !slug) return

    const relativeSrc = String(src).replace(/^\/+/, '')
    const destPath = resolve(publicDirectory, relativeSrc)
    const srcPath = resolve(articlesDirectory, String(slug), relativeSrc)

    if (!destPath.startsWith(`${publicDirectory}${sep}`) || !srcPath.startsWith(`${articlesDirectory}${sep}`)) {
        throw new Error(`Invalid image path: ${src}`)
    }

    if (fs.existsSync(destPath)) {
        return
    }

    if (!fs.existsSync(srcPath)) {
        console.warn(`Source image not found: ${srcPath}`)
        return
    }

    fs.mkdirSync(dirname(destPath), {recursive: true})

    try {
        await sharp(srcPath)
            .rotate()
            .resize(1920, 1920, {
                fit: sharp.fit.inside,
                withoutEnlargement: true,
            })
            .jpeg({quality: 82})
            .toFile(destPath)
        console.log(`Compressed ${destPath}`)
    } catch (err) {
        fs.copyFileSync(srcPath, destPath)
        console.warn(`Failed to compress ${destPath}; copied original instead: ${err.message}`)
    }
}

function localePrefix(locale) {
    return locale === 'en' ? '' : `/${locale}`
}

function generateRssItem(article, localSeo) {
    const articleUrl = `${SITE_URL}${localePrefix(localSeo.locale)}/articles/${encodeURIComponent(article.slug)}`
    return `
<item>
  <guid>${escapeXml(articleUrl)}</guid>
  <title>${escapeXml(article.title)}</title>
  <link>${escapeXml(articleUrl)}</link>
  <description>${escapeXml(article.description)}</description>
  <pubDate>${new Date(article.date).toUTCString()}</pubDate>
</item>`
}

export function generateRss(articles, localSeo) {
    const lastBuildDate = articles.length > 0
        ? new Date(articles[0].date).toUTCString()
        : new Date().toUTCString()

    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escapeXml(localSeo.metaTitle)}</title>
  <link>${SITE_URL}</link>
  <description>${escapeXml(localSeo.metaDescription)}</description>
  <language>${escapeXml(localSeo.locale)}</language>
  <lastBuildDate>${lastBuildDate}</lastBuildDate>
  <atom:link href="${SITE_URL}/feed/rss-${encodeURIComponent(localSeo.locale)}.xml" rel="self" type="application/rss+xml"/>${articles.map((article) => generateRssItem(article, localSeo)).join('')}
</channel>
</rss>
`
    const feedDir = join(publicDirectory, 'feed')
    fs.mkdirSync(feedDir, {recursive: true})
    const feedPath = join(feedDir, `rss-${localSeo.locale}.xml`)
    fs.writeFileSync(feedPath, rss)
    console.log(`Generated RSS ${feedPath}`)
}

export function generateSitemap(allArticles) {
    const latestDate = allArticles.length > 0 ? allArticles[0].date : new Date().toISOString().slice(0, 10)
    const locales = ['en', 'az']
    const urlEntries = []
    const seen = new Set()

    const addUrl = (loc, lastmod) => {
        if (seen.has(loc)) return
        seen.add(loc)
        urlEntries.push(`  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
  </url>`)
    }

    for (const locale of locales) {
        const prefix = localePrefix(locale)
        addUrl(`${SITE_URL}${prefix || '/'}`, latestDate)
        addUrl(`${SITE_URL}${prefix}/aboutme`, latestDate)
    }

    for (const article of allArticles) {
        const prefix = localePrefix(article.locale || 'en')
        if (article.category) {
            addUrl(`${SITE_URL}${prefix}/categories/${encodeURIComponent(article.category)}`, article.date || latestDate)
        }
        addUrl(`${SITE_URL}${prefix}/articles/${encodeURIComponent(article.slug)}`, article.date || latestDate)
    }

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join('\n')}
</urlset>
`
    const sitemapPath = join(publicDirectory, 'sitemap.xml')
    fs.writeFileSync(sitemapPath, sitemap)
    console.log(`Generated sitemap ${sitemapPath}`)
}
