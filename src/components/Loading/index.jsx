import { useLoading } from "../../store/ui/hooks";
import styles from "./Loading.module.scss";

function Loading({ children = null }) {
    const isLoading = useLoading();

    if (!isLoading) return null;
    return (
        <div
            className={styles.overlay}
            role="status"
            aria-live="polite"
            aria-busy="true"
            aria-label="Loading"
        >
            <div className={styles.indicator}>
                <span className={styles.spinner} aria-hidden="true" />
                {children && <p className={styles.content}>{children}</p>}
            </div>
        </div>
    );
}

export default Loading;
