import { useEffect } from "react";
import { useDispatch } from "react-redux";
import ProductCard from "../../components/ProductCard";
import { getList } from "../../store/product/actions";
import { useProducts } from "../../store/product/hooks";
import { useLoading } from "../../store/ui/hooks";
import styles from "./ProductList.module.scss";

function ProductList() {
    const dispatch = useDispatch();
    const products = useProducts();
    const isLoading = useLoading();

    useEffect(() => {
        dispatch(getList());
    }, [dispatch]);

    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <h1 className={styles.title}>Products we have today</h1>
                    {Array.isArray(products) && products.length > 0 && (
                        <span className={styles.count}>
                            {products.length}{" "}
                            {products.length === 1 ? "item" : "items"}
                        </span>
                    )}
                </header>

                {Array.isArray(products) && products.length > 0 ? (
                    <section className={styles.grid} aria-label="Product list">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </section>
                ) : (
                    !isLoading && (
                        <p className={styles.empty}>No products available.</p>
                    )
                )}
            </div>
        </main>
    );
}

export default ProductList;
