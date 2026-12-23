import styles from "./ProductCard.module.css";
import { useCart } from '../context/CartContext';

const THEMES = {
  electronics: styles.electronics,
  jewelery: styles.jewelry,
  "men's clothing": styles.men,
  "women's clothing": styles.women,
};

function getBadge({ rate, count }) {
  if (rate >= 4.5) return "Top rated";
  if (count >= 400) return "Popular";
  return null;
}

export default function ProductCard({ product }) {
  const { title, price, image, category, rating } = product;
  const badge = getBadge(rating);
  const { addToCart } = useCart();

  return (
    <article className={`${styles.card} ${THEMES[category]}`}>
      <div className={styles.media}>
        {badge && <span className={styles.badge}>{badge}</span>}
        <img className={styles.image} src={image} alt={title} loading="lazy" />
      </div>
      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.rating}>
          ★ {rating.rate} ({rating.count})
        </p>
        <div className={styles.row}>
          <strong>${price.toFixed(2)}</strong>
          <button className={styles.add} onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </article>
  );
}
