import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import { useCart } from "./CartContext";

export default function App() {
  const { cart } = useCart();

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        
        <div className="nav-left">
          <span className="logo">🛒 TIMENEST</span>
        </div>

        <div className="nav-right">
          <Link className="nav-btn" to="/">Home</Link>

          <Link className="nav-btn cart-btn" to="/cart">
            Cart
            <span className="cart-count">{cart.length}</span>
          </Link>
        </div>
      </nav>

      {/* PAGES */}
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
    </>
  );
}


