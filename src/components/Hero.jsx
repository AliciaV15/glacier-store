import { useEffect, useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../utils/categories';
import { formatMoney, toCents } from '../utils/cart';

export default function Hero({ products, onShop }) {
  const { addToCart } = useCart();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const featured = useMemo(
    () => [...products].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 4),
    [products]
  );
  const product = featured[index];

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduced || featured.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % featured.length), 4000);
    return () => clearInterval(timer);
  }, [paused, featured.length]);

  function handleMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  }

  function handleLeave() {
    setTilt({ x: 0, y: 0 });
    setPaused(false);
  }

  return (
    <section className="hero">
      <div>
        <h1>Gear with a <span className="gradient-text">clear view</span></h1>
        <p>Electronics, jewelry and clothing in one place, picked for everyday use.</p>
        <div className="hero__actions">
          <a className="btn-dark" href="#catalog">Explore products</a>
          {Object.keys(CATEGORIES).filter((name) => name !== 'All').map((name) => (
            <button key={name} className="btn-glass" onClick={() => onShop(name)}>{name}</button>
          ))}
        </div>
      </div>

      <div
        className="showcase"
        style={{ '--tx': tilt.x, '--ty': tilt.y }}
        onPointerMove={handleMove}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={handleLeave}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <span className="glass glass--a" style={{ '--d': 1 }} aria-hidden="true"></span>
        <span className="glass glass--b" style={{ '--d': -1.5 }} aria-hidden="true"></span>
        <span className="glass glass--c" style={{ '--d': 2 }} aria-hidden="true"></span>

        {product && (
          <>
            <div className="spot">
              <img key={product.id} src={product.image} alt={product.title} />
              <div className="spot__info">
                <small>Top rated · ★ {product.rating.rate}</small>
                <strong>{product.title}</strong>
                <span>{formatMoney(toCents(product.price))}</span>
                <button className="btn-dark" onClick={() => addToCart(product)}>Add to cart</button>
              </div>
            </div>
            <div className="dots">
              {featured.map((item, i) => (
                <button key={item.id} aria-label={`Show ${item.title}`} aria-current={i === index} onClick={() => setIndex(i)} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}