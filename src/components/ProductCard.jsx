import styles from './ProductCard.module.css';

const THEMES = {
  electronics: styles.electronics,
  jewelery: styles.jewelry,
  "men's clothing": styles.men,
  "women's clothing": styles.women,
};

function getBadge({ rate, count }) {
  if (rate >= 4.5) return 'Top rated';
  if (count >= 400) return 'Popular';
  return null;
}

export default function ProductCard({ product }) {
  const { title, price, image, category, rating } = product;
  const badge = getBadge(rating);

  return (
    <article className={`${styles.card} ${THEMES[category]}`}>
      {badge && <span className={styles.badge}>{badge}</span>}
      <img className={styles.image} src={image} alt={title} />
      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.rating}>★ {rating.rate} ({rating.count})</p>
        <div className={styles.row}>
          <strong>${price.toFixed(2)}</strong>
          <button aria-label={`Add ${title} to cart`}>+</button>
        </div>
      </div>
    </article>
  );
}