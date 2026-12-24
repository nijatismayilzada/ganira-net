import Link from 'next/link'
import Container from '../components/container'
import Header from '../components/header'
import Seo from '../components/seo'
import {getLocalSeo} from '../lib/seo-config'

export default function Custom404() {
    const localSeo = getLocalSeo('en')
    const seo = {
        metaTitle: '404 - Page Not Found | ganira.net',
        metaDescription: 'The requested page could not be found.',
        locale: 'en',
        shareImage: '',
        ogType: 'website',
    }

    return (
        <>
            <Seo seo={seo}/>
            <Header categories={[]} localSeo={localSeo}/>
            <Container>
                <div className="box">
                    <div className="content">
                        <h1 className="title is-3">404 - Page Not Found</h1>
                        <p>The page you are looking for does not exist.</p>
                        <p>
                            <Link href="/">Back to home</Link>
                        </p>
                    </div>
                </div>
            </Container>
        </>
    )
}
