import { useEffect, useState } from 'react';
import { getProducts } from './services/api';

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();

    getProducts(controller.signal)
      .then((data) => {
        setProducts(data);
        setStatus('ready');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, []);

  return (
    <main className="shell">
      <h1>The catalog</h1>
      {status === 'loading' && <p>Loading products…</p>}
      {status === 'error' && <p>We couldn't load the products. Reload the page.</p>}

      <section className="grid">
        {products.map((product) => (
          <p key={product.id}>{product.title}</p>
        ))}
      </section>
    </main>
  );
}