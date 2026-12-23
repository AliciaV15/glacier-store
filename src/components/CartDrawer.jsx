import { useEffect } from "react";
import { useCart } from "../context/CartContext";
import { TAX_RATE, calculateTotal, formatMoney, toCents } from "../utils/cart";

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { items, removeFromCart, updateQuantity } = useCart();
  const { subtotal, tax, shipping, total } = calculateTotal(items);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        className={`overlay ${open ? "overlay--open" : ""}`}
        onClick={onClose}
      />
      <aside
        className={`drawer ${open ? "drawer--open" : ""}`}
        aria-label="Shopping cart"
        inert={!open}
      >
        <div className="drawer__head">
          <h2>Your cart</h2>
          <button onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p className="drawer__empty">Your cart is empty.</p>
        ) : (
          <>
            <ul className="drawer__items">
              {items.map((item) => (
                <li key={item.id} className="line">
                  <img src={item.image} alt="" />
                  <div className="line__body">
                    <strong>{item.title}</strong>
                    <span>
                      {formatMoney(toCents(item.price) * item.quantity)}
                    </span>
                    <div className="qty">
                      <button
                        aria-label={`Decrease quantity of ${item.title}`}
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        aria-label={`Increase quantity of ${item.title}`}
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                      <button
                        className="remove"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="summary">
              <p>
                <span>Subtotal</span>
                <span>{formatMoney(subtotal)}</span>
              </p>
              <p>
                <span>Tax ({TAX_RATE * 100}%)</span>
                <span>{formatMoney(tax)}</span>
              </p>
              <p>
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatMoney(shipping)}</span>
              </p>
              <p className="summary__total">
                <span>Total</span>
                <span>{formatMoney(total)}</span>
              </p>
              <button className="checkout" onClick={onCheckout}>
                Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
