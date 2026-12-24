import Link from 'next/link'

export default function Header({categories = [], localSeo}) {
    const locale = localSeo?.locale || 'en'

    return (
        <header className="section has-background-white pb-5 pt-6">
            <div className="container is-max-desktop">
                <nav aria-label="Primary navigation">
                    <div className="columns">
                        <div className="column is-4 has-text-centered great-vibes">
                            <Link href="/">
                                <div className="is-size-3 has-text-weight-medium">G a n i r a . n e t</div>
                            </Link>
                        </div>

                        <div className="column is-4">
                            <div className="columns is-mobile is-gapless has-text-centered">
                                <div className="column">
                                    <Link href="/aboutme" aria-label="About me" title="About me">
                                        <figure className="image is-32x32 is-inline-block">
                                            <img src="/assets/aboutme.png" alt="About me" width={32} height={32}/>
                                        </figure>
                                    </Link>
                                </div>
                                <div className="column">
                                    <a
                                        href="https://instagram.com/gani.raa"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Instagram"
                                        title="Instagram"
                                    >
                                        <figure className="image is-32x32 is-inline-block">
                                            <img src="/assets/instagram.svg" alt="Instagram" width={32} height={32}/>
                                        </figure>
                                    </a>
                                </div>
                                <div className="column">
                                    <a
                                        href="https://youtube.com/@ganiraahmadova"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="YouTube"
                                        title="YouTube"
                                    >
                                        <figure className="image is-32x32 is-inline-block">
                                            <img src="/assets/youtube.svg" alt="YouTube" width={32} height={32}/>
                                        </figure>
                                    </a>
                                </div>
                                <div className="column">
                                    <a
                                        href="https://linkedin.com/in/ganira"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn"
                                        title="LinkedIn"
                                    >
                                        <figure className="image is-32x32 is-inline-block">
                                            <img src="/assets/linkedin.svg" alt="LinkedIn" width={32} height={32}/>
                                        </figure>
                                    </a>
                                </div>
                                <div className="column">
                                    <a
                                        href="mailto:contact@ganira.net"
                                        aria-label="Email"
                                        title="Email"
                                    >
                                        <figure className="image is-32x32 is-inline-block">
                                            <img src="/assets/email.svg" alt="Email" width={32} height={32}/>
                                        </figure>
                                    </a>
                                </div>
                                <div className="column">
                                    <a
                                        href={`/feed/rss-${locale}.xml`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="RSS feed"
                                        title="RSS feed"
                                    >
                                        <figure className="image is-32x32 is-inline-block">
                                            <img src="/assets/rss.svg" alt="RSS feed" width={32} height={32}/>
                                        </figure>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="column is-4">
                            <div className="columns is-mobile is-gapless">
                                <div className="column has-text-right">
                                    <Link href="/" locale="en" aria-label="English" title="English">
                                        <figure className="image is-32x32 is-inline-block">
                                            <img src="/assets/gb.svg" alt="English" width={32} height={32}/>
                                        </figure>
                                    </Link>
                                </div>
                                <div className="column has-text-left">
                                    <Link href="/" locale="az" aria-label="Azərbaycanca" title="Azərbaycanca">
                                        <figure className="image is-32x32 is-inline-block">
                                            <img src="/assets/az.svg" alt="Azərbaycanca" width={32} height={32}/>
                                        </figure>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {categories.length > 0 && (
                        <div className="columns has-text-centered">
                            {categories.map((category) => (
                                <div className="column" key={category}>
                                    <Link href={`/categories/${encodeURIComponent(category)}`}>
                                        <div className="is-size-5 has-text-weight-medium">{category}</div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </nav>
            </div>
        </header>
    )
}
