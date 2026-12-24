export default function Container({children, as: Tag = 'main'}) {
    return (
        <section className="section">
            <div className="container is-max-desktop">
                <Tag>{children}</Tag>
            </div>
        </section>
    )
}
