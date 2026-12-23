import styles from "./ProductCard.module.css";
import { useCart } from "../context/CartContext";

const THEMES = {
  electronics: styles.electronics,
  jewelery: styles.jewelry,
  "men's clothing": styles.men,
  "women's clothing": styles.women,
};

const LABELS = {
  electronics: "Electronics",
  jewelery: "Jewelry",
  "men's clothing": "Men's Clothing",
  "women's clothing": "Women's Clothing",
};

function getBadge({ rate, count }) {
  if (rate >= 4.5) return "Top rated";
  if (count >= 400) return "Popular";
  return null;
}

export default function ProductCard({ product }) {
  const { title, price, image, category, rating, description } = product;
  const { items, addToCart, updateQuantity } = useCart();
  const quantity = items.find((item) => item.id === product.id)?.quantity ?? 0;
  const badge = getBadge(rating);

  return (
    <article className={`${styles.card} ${THEMES[category]}`}>
      <div className={styles.top}>
        <p className={styles.category}>{LABELS[category]}</p>
        <h3 className={styles.title}>{title}</h3>
        <div>{badge && <span className={styles.badge}>{badge}</span>}</div>
      </div>

      <div className={styles.media}>
        <img className={styles.image} src={image} alt={title} loading="lazy" />
      </div>

      {/* <div className={styles.dashes} aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={n <= Math.round(rating.rate) ? styles.on : ""}
          />
        ))}
      </div> */}

      <div className={styles.panel}>
        <div className={styles.priceRow}>
          <strong className={styles.price}>${price.toFixed(2)}</strong>
          <span className={styles.rating}>
            ★ {rating.rate} ({rating.count})
          </span>
        </div>
        <p className={styles.desc}>{description}</p>

        <div className={styles.action}>
          <span className={styles.actionLabel}>
            {quantity > 0 ? "In your cart" : "Not in your cart yet"}
          </span>
          {quantity === 0 ? (
            <button className={styles.add} onClick={() => addToCart(product)}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8zM7 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"
                />
              </svg>
              Add to cart
            </button>
          ) : (
            <div className={styles.stepper}>
              <button
                aria-label={`Remove one ${title}`}
                onClick={() => updateQuantity(product.id, quantity - 1)}
              >
                −
              </button>
              <span className={styles.count} aria-live="polite">
                {quantity}
              </span>
              <button
                aria-label={`Add one ${title}`}
                onClick={() => updateQuantity(product.id, quantity + 1)}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
