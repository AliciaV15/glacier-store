export const TAX_RATE = 0.08;
const FREE_SHIPPING_OVER = 10000; // en centavos ($100)
const SHIPPING_FEE = 999; // $9.99

export const toCents = (amount) => Math.round(amount * 100);
export const formatMoney = (cents) => `$${(cents / 100).toFixed(2)}`;

export function calculateTotal(items) {
  const subtotal = items.reduce(
    (sum, item) => sum + toCents(item.price) * item.quantity,
    0
  );
  const tax = Math.round(subtotal * TAX_RATE);
  const shipping = subtotal === 0 || subtotal > FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;

  return { subtotal, tax, shipping, total: subtotal + tax + shipping };
}