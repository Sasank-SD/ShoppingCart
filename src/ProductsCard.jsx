import { useCart } from "./CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product">
      <img src={product.image} alt="" />
      <h3>{product.name}</h3>
      <p>Quantity Available: {product.qa}</p>
      <h3 className="price">Price: ₹{product.price}</h3>

      <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
  Add to Cart
</button>

    </div>
  );
}
