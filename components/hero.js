export default function Hero({title, image}) {
    return (
        <section className="hero is-large">
            <div className="hero-body box" style={image ? {backgroundImage: `url("${image}")`} : undefined}>
                <div className="container has-text-centered">
                    <h1>{title}</h1>
                </div>
            </div>
        </section>
    )
}
