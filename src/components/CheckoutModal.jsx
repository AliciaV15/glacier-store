import { useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import { calculateTotal, formatMoney } from '../utils/cart';

export default function CheckoutModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const { items, count, clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const { total } = calculateTotal(items);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setOrder({
      id: `GL-${Math.floor(1000 + Math.random() * 9000)}`,
      name: data.get('name'),
      email: data.get('email'),
      items: count,
      total,
    });
    clearCart();
  }

  function handleClose() {
    setOrder(null);
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      onClose={handleClose}
      onClick={(event) => event.target === event.currentTarget && handleClose()}
    >
      {order ? (
        <div className="modal__body modal__done">
          <div className="check" aria-hidden="true">✓</div>
          <h2>Order confirmed</h2>
          <p>
            Thanks, {order.name}! Order #{order.id} · {order.items}{' '}
            {order.items === 1 ? 'item' : 'items'} · {formatMoney(order.total)}
          </p>
          <p>A confirmation would be sent to {order.email}. This is a simulated purchase, no payment was made.</p>
          <button className="checkout" onClick={handleClose}>Continue shopping</button>
        </div>
      ) : (
        <form className="modal__body" onSubmit={handleSubmit}>
          <h2>Checkout</h2>
          <label>Full name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Shipping address<input name="address" required autoComplete="street-address" /></label>
          <p className="modal__total"><span>Total</span><span>{formatMoney(total)}</span></p>
          <button type="submit" className="checkout">Place order</button>
          <button type="button" className="link-button" onClick={handleClose}>Cancel</button>
        </form>
      )}
    </dialog>
  );
}