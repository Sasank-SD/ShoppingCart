import { useCart } from "./CartContext";

export default function CartItem({ item }) {
  const { removeFromCart, updateQty } = useCart();

  return (
<div className="cart-item">
  <img src={item.image} alt={item.name} className="cart-img" />

  <p className="cart-name">{item.name}</p>

  <div className="qty-controls">
    <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
    <span>{item.qty}</span>
    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
  </div>

  <p className="cart-price">₹{item.price * item.qty}</p>

  <button
    className="remove-btn"
    onClick={() => removeFromCart(item.id)}
  >
    Remove
  </button>
</div>


  );
}
