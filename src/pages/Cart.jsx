import { useCart } from "../CartContext";
import CartItem from "../CartItem";

export default function Cart() {
  const { cart, total, clearCart } = useCart();
  const handlePayment = () => {
  const options = {
    key: "rzp_test_RuEY0FDI6wF8A2", // 🔴 YOUR TEST KEY HERE
    amount: total * 100, // Razorpay works in paise
    currency: "INR",
    name: "TimeNest",
    description: "Watch Purchase",
    handler: function (response) {
      alert("Payment Successful!");
      clearCart(); // clear cart after success
    },
    prefill: {
      name: "Test User",
      email: "test@example.com",
      contact: "9999999999"
    },
    theme: {
      color: "#22c55e"
    }
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};

  return (
    <>
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <h3>Total: ₹{total}</h3>
      <button className="checkout-btn" onClick={handlePayment}>
  Proceed to Pay
</button>

    </>
  );
}
