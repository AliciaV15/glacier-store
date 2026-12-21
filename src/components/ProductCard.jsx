function getBadge({ rate, count }) {
  if (rate >= 4.5) return 'Top rated';
  if (count >= 400) return 'Popular';
  return null;
}

export default function ProductCard({ product }) {
  const { title, price, image, rating } = product;
  const badge = getBadge(rating);

  return (
    <article>
      {badge && <strong>{badge}</strong>}
      <img src={image} alt={title} width="150" height="150" style={{ objectFit: 'contain' }} />
      <h3>{title}</h3>
      <p>★ {rating.rate} ({rating.count}) · ${price.toFixed(2)}</p>
    </article>
  );
}