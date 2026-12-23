import { useEffect, useState } from "react";
import { getProducts } from "./services/api";
import ProductCard from "./components/ProductCard";
import Filters from "./components/Filters";
import { CATEGORIES } from "./utils/categories";
import { useCart } from './context/CartContext';

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const { count } = useCart();

  useEffect(() => {
    const controller = new AbortController();

    getProducts(controller.signal)
      .then((data) => {
        setProducts(data);
        setStatus("ready");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, []);

  const visible = products.filter((product) => {
    const allowed = CATEGORIES[category];
    const inCategory = !allowed || allowed.includes(product.category);
    const matches = product.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    return inCategory && matches;
  });

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">
          <strong className="logo">glacier</strong>
          <button className="cart-button">
            Cart <span className="count">{count}</span>
          </button>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <h1>Gear with a clear view</h1>
          <p>Electronics, jewelry and clothing in one place.</p>
        </section>

        <Filters
          search={search}
          onSearch={setSearch}
          category={category}
          onCategory={setCategory}
        />

        {status === "loading" && <p>Loading products…</p>}
        {status === "error" && (
          <p>We couldn't load the products. Reload the page.</p>
        )}

        <section className="grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </main>
    </>
  );
}
