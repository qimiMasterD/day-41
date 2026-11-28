import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { getDetail } from "../../store/product/actions";
import { useProductDetail } from "../../store/product/hooks";
import { useLoading } from "../../store/ui/hooks";
import styles from "./ProductDetail.module.scss";

const priceFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
});

function formatDate(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

function ProductDetail() {
    const product = useProductDetail();
    const isLoading = useLoading();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { slug } = useParams();

    useEffect(() => {
        dispatch(getDetail(slug));
    }, [dispatch, slug]);

    const {
        title = "",
        description = "",
        category = "",
        price,
        discountPercentage,
        rating,
        stock,
        tags = [],
        brand = "",
        sku = "",
        weight,
        minimumOrderQuantity,
        thumbnail = "",
        createdAt,
        updatedAt,
    } = product || {};

    const hasPrice = typeof price === "number" && !Number.isNaN(price);
    const hasDiscount =
        typeof discountPercentage === "number" &&
        !Number.isNaN(discountPercentage) &&
        discountPercentage > 0;
    const hasRating = typeof rating === "number" && !Number.isNaN(rating);

    const specs = [
        brand ? { label: "Brand", value: brand } : null,
        sku ? { label: "SKU", value: sku } : null,
        typeof stock === "number"
            ? {
                  label: "Stock",
                  value: stock > 0 ? `${stock} in stock` : "Out of stock",
              }
            : null,
        typeof minimumOrderQuantity === "number"
            ? { label: "Min. Order", value: `${minimumOrderQuantity} units` }
            : null,
        typeof weight === "number" ? { label: "Weight", value: weight } : null,
        formatDate(createdAt)
            ? { label: "Created", value: formatDate(createdAt) }
            : null,
        formatDate(updatedAt)
            ? { label: "Updated", value: formatDate(updatedAt) }
            : null,
    ].filter(Boolean);

    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <div className={styles.topBar}>
                    <button
                        type="button"
                        className={styles.backButton}
                        onClick={() => navigate("/products")}
                    >
                        <span aria-hidden="true">←</span>
                        Back to Products
                    </button>
                </div>

                {product ? (
                    <article className={styles.layout}>
                        <div className={styles.media}>
                            {thumbnail ? (
                                <img
                                    className={styles.image}
                                    src={thumbnail}
                                    alt={title || "Product thumbnail"}
                                />
                            ) : (
                                <div
                                    className={styles.placeholder}
                                    aria-hidden="true"
                                />
                            )}
                        </div>

                        <div className={styles.info}>
                            {(category || brand) && (
                                <div className={styles.eyebrow}>
                                    {category && <span>{category}</span>}
                                    {category && brand && (
                                        <span
                                            className={styles.dot}
                                            aria-hidden="true"
                                        >
                                            ·
                                        </span>
                                    )}
                                    {brand && <span>{brand}</span>}
                                </div>
                            )}

                            <h1 className={styles.title}>{title}</h1>

                            {(hasPrice || hasDiscount || hasRating) && (
                                <div className={styles.priceRow}>
                                    {hasPrice && (
                                        <span className={styles.price}>
                                            {priceFormatter.format(price)}
                                        </span>
                                    )}
                                    {hasDiscount && (
                                        <span className={styles.discount}>
                                            -{discountPercentage}%
                                        </span>
                                    )}
                                    {hasRating && (
                                        <span
                                            className={styles.rating}
                                            aria-label={`Rating ${rating}`}
                                        >
                                            ★ {rating.toFixed(2)}
                                        </span>
                                    )}
                                </div>
                            )}

                            {description && (
                                <p className={styles.description}>
                                    {description}
                                </p>
                            )}

                            {Array.isArray(tags) && tags.length > 0 && (
                                <ul
                                    className={styles.tags}
                                    aria-label="Product tags"
                                >
                                    {tags.map((tag) => (
                                        <li key={tag} className={styles.tag}>
                                            {tag}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {specs.length > 0 && (
                                <dl className={styles.specs}>
                                    {specs.map((item) => (
                                        <div
                                            key={item.label}
                                            className={styles.specItem}
                                        >
                                            <dt className={styles.specLabel}>
                                                {item.label}
                                            </dt>
                                            <dd className={styles.specValue}>
                                                {item.value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            )}
                        </div>
                    </article>
                ) : (
                    !isLoading && (
                        <p className={styles.empty}>Product not found.</p>
                    )
                )}
            </div>
        </main>
    );
}

export default ProductDetail;
