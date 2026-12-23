import { useEffect, useState } from "react";
import { getProducts } from "./services/api";
import ProductCard from "./components/ProductCard";
import Filters from "./components/Filters";
import { CATEGORIES } from "./utils/categories";
import { useCart } from "./context/CartContext";
import CartDrawer from "./components/CartDrawer";

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const { count } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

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
          <button className="cart-button" onClick={() => setCartOpen(true)}>
            Cart <span className="count">{count}</span>
          </button>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <h1>Gear with a clear view</h1>
            <p>
              Electronics, jewelry and clothing in one place, picked for
              everyday use.
            </p>
            <a className="btn-dark" href="#catalog">
              Explore products
            </a>
          </div>
          <div className="stage" aria-hidden="true">
            <span className="glass glass--a"></span>
            <span className="glass glass--b"></span>
            <span className="glass glass--c"></span>
          </div>
        </section>

        <div className="band">
          <div>
            <strong>Free shipping on orders over $100</strong>
            <span>Prices in USD. Taxes are calculated at checkout.</span>
          </div>
          <a className="btn-glass" href="#catalog">
            Start shopping
          </a>
        </div>

        <h2 className="section-title" id="catalog">
          The catalog
        </h2>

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
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
