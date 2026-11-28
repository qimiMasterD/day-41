import { Link, useInRouterContext } from "react-router";
import styles from "./ProductCard.module.scss";

const priceFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
});

function ProductCard({ product, ...rest }) {
    const inRouter = useInRouterContext();
    const item = product ?? rest;

    const {
        title = "",
        slug = "",
        category = "",
        price,
        rating,
        tags = [],
        thumbnail = "",
    } = item || {};

    const hasPrice = typeof price === "number" && !Number.isNaN(price);
    const hasRating = typeof rating === "number" && !Number.isNaN(rating);

    const cardContent = (
        <>
            <div className={styles.media}>
                {thumbnail ? (
                    <img
                        className={styles.image}
                        src={thumbnail}
                        alt={title || "Product thumbnail"}
                        loading="lazy"
                    />
                ) : (
                    <div className={styles.placeholder} aria-hidden="true" />
                )}
            </div>

            <div className={styles.body}>
                {category && (
                    <span className={styles.category}>{category}</span>
                )}

                <h2 className={styles.title}>{title}</h2>

                {Array.isArray(tags) && tags.length > 0 && (
                    <ul className={styles.tags} aria-label="Product tags">
                        {tags.map((tag) => (
                            <li key={tag} className={styles.tag}>
                                {tag}
                            </li>
                        ))}
                    </ul>
                )}

                {(hasPrice || hasRating) && (
                    <div className={styles.meta}>
                        {hasPrice && (
                            <span className={styles.price}>
                                {priceFormatter.format(price)}
                            </span>
                        )}
                        {hasRating && (
                            <span
                                className={styles.rating}
                                aria-label={`Rating ${rating}`}
                            >
                                ★ {rating.toFixed(1)}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </>
    );

    if (inRouter && slug) {
        return (
            <article className={styles.card}>
                <Link to={`/products/${slug}`} className={styles.link}>
                    {cardContent}
                </Link>
            </article>
        );
    }

    return <article className={styles.card}>{cardContent}</article>;
}

export default ProductCard;
