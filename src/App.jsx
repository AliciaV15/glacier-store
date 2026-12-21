import { useEffect, useState } from "react";
import { getProducts } from "./services/api";
import ProductCard from "./components/ProductCard";
import Filters from "./components/Filters";
import { CATEGORIES } from "./utils/categories";

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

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
    <main className="shell">
      <h1>The catalog</h1>
      <Filters search={search} onSearch={setSearch} category={category} onCategory={setCategory} />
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
  );
}
