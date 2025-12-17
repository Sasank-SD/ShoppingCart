import { useCart } from "../CartContext";
import CartItem from "../CartItem";

export default function Cart() {
  const { cart, total } = useCart();

  return (
    <>
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <h3>Total: ₹{total}</h3>
      <button className="checkout-btn">Proceed to Checkout</button>

    </>
  );
}
